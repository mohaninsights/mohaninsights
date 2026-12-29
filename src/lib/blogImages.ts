import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore/lite";
import { doc as docAdmin, setDoc } from "firebase/firestore";
import { db, publicDb, sanitizeDocId } from "./firebase";

export const FSIMG_PREFIX = "fsimg:";
const MAX_DATA_URL_LENGTH = 340000;
const MAX_RAW_FILE_BYTES = 12 * 1024 * 1024;

const resolvedCache = new Map<string, string>();
const inFlightRequests = new Map<string, Promise<string | null>>();

export function isFirestoreImageRef(src?: string | null): boolean {
  return Boolean(src && src.trim().startsWith(FSIMG_PREFIX));
}

export function getFirestoreImageId(src: string): string {
  return sanitizeDocId(src.trim().slice(FSIMG_PREFIX.length));
}

export function isAllowedBlogImageSrc(src?: string | null): boolean {
  if (!src) return false;
  const trimmed = src.trim();
  if (!trimmed) return false;
  if (isFirestoreImageRef(trimmed)) return getFirestoreImageId(trimmed).length > 0;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function getCachedBlogImageUrl(src?: string | null): string | null {
  if (!src) return null;
  const trimmed = src.trim();
  if (!trimmed) return null;
  if (!isFirestoreImageRef(trimmed)) {
    return isAllowedBlogImageSrc(trimmed) ? trimmed : null;
  }
  const id = getFirestoreImageId(trimmed);
  return resolvedCache.get(id) ?? null;
}

export async function resolveBlogImageUrl(src?: string | null): Promise<string | null> {
  if (!src) return null;
  const trimmed = src.trim();
  if (!trimmed) return null;
  if (!isFirestoreImageRef(trimmed)) {
    return isAllowedBlogImageSrc(trimmed) ? trimmed : null;
  }

  const id = getFirestoreImageId(trimmed);
  if (!id) return null;

  const cached = resolvedCache.get(id);
  if (cached) return cached;

  const pending = inFlightRequests.get(id);
  if (pending) return pending;

  const task = (async () => {
    try {
      const snap = await getDoc(doc(publicDb, "blogImages", id));
      if (!snap.exists()) return null;
      const dataUrl = snap.data()?.dataUrl;
      if (typeof dataUrl === "string" && dataUrl.startsWith("data:image/")) {
        resolvedCache.set(id, dataUrl);
        return dataUrl;
      }
      return null;
    } catch {
      return null;
    } finally {
      inFlightRequests.delete(id);
    }
  })();

  inFlightRequests.set(id, task);
  return task;
}

export function useResolvedBlogImage(src?: string | null): {
  url: string | null;
  loading: boolean;
  failed: boolean;
} {
  const trimmed = src?.trim() ?? "";
  const isRef = isFirestoreImageRef(trimmed);
  const initialCached = getCachedBlogImageUrl(trimmed);

  const [url, setUrl] = useState<string | null>(initialCached);
  const [loading, setLoading] = useState<boolean>(Boolean(isRef && !initialCached));
  const [failed, setFailed] = useState<boolean>(Boolean(trimmed && !isAllowedBlogImageSrc(trimmed)));

  useEffect(() => {
    let active = true;
    if (!trimmed) {
      setUrl(null);
      setLoading(false);
      setFailed(false);
      return;
    }
    if (!isAllowedBlogImageSrc(trimmed)) {
      setUrl(null);
      setLoading(false);
      setFailed(true);
      return;
    }
    const cached = getCachedBlogImageUrl(trimmed);
    if (cached) {
      setUrl(cached);
      setLoading(false);
      setFailed(false);
      return;
    }
    setLoading(true);
    setFailed(false);
    void resolveBlogImageUrl(trimmed).then((resolved) => {
      if (!active) return;
      setUrl(resolved);
      setLoading(false);
      setFailed(!resolved);
    });
    return () => {
      active = false;
    };
  }, [trimmed]);

  return { url, loading, failed };
}

function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Could not read this image file."));
    };
    img.src = objectUrl;
  });
}

async function compressImageFile(file: File): Promise<{
  dataUrl: string;
  mimeType: "image/jpeg" | "image/webp" | "image/png";
  name: string;
  approxKb: number;
}> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please select an image file (JPG, PNG, or WebP).");
  }
  if (file.size > MAX_RAW_FILE_BYTES) {
    throw new Error("Please pick an image smaller than 12 MB.");
  }

  const img = await loadImageFromFile(file);
  const attempts: { maxWidth: number; quality: number; type: "image/webp" | "image/jpeg" }[] = [
    { maxWidth: 1100, quality: 0.82, type: "image/webp" },
    { maxWidth: 1000, quality: 0.74, type: "image/webp" },
    { maxWidth: 960, quality: 0.74, type: "image/jpeg" },
    { maxWidth: 820, quality: 0.64, type: "image/jpeg" },
    { maxWidth: 680, quality: 0.54, type: "image/jpeg" },
  ];

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Browser image processing is unavailable.");
  }

  for (const attempt of attempts) {
    const scale = Math.min(1, attempt.maxWidth / Math.max(1, img.naturalWidth || img.width));
    const targetW = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
    const targetH = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));
    canvas.width = targetW;
    canvas.height = targetH;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const dataUrl = canvas.toDataURL(attempt.type, attempt.quality);
    if (dataUrl.startsWith(`data:${attempt.type};base64,`) && dataUrl.length <= MAX_DATA_URL_LENGTH) {
      return {
        dataUrl,
        mimeType: attempt.type,
        name: (file.name || "blog-image").slice(0, 200),
        approxKb: Math.round((dataUrl.length * 0.75) / 1024),
      };
    }
  }

  throw new Error("This image is too detailed to compress safely. Please try a smaller JPG or WebP.");
}

export async function uploadBlogImageFile(file: File): Promise<{
  id: string;
  ref: string;
  dataUrl: string;
  name: string;
  approxKb: number;
}> {
  const compressed = await compressImageFile(file);
  const id = sanitizeDocId(`img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`);
  const record = {
    id,
    name: compressed.name,
    mimeType: compressed.mimeType,
    dataUrl: compressed.dataUrl,
    uploadedAt: new Date().toISOString(),
  };

  await setDoc(docAdmin(db, "blogImages", id), record);
  resolvedCache.set(id, compressed.dataUrl);

  return {
    id,
    ref: `${FSIMG_PREFIX}${id}`,
    dataUrl: compressed.dataUrl,
    name: compressed.name,
    approxKb: compressed.approxKb,
  };
}
