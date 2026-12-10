import imageCompression from "browser-image-compression";

export const MAX_DIMENSION = 1920;
export const TARGET_SIZE_KB = 350;

export type CompressedImage = {
  file: File;
  originalSize: number;
  compressedSize: number;
  width: number;
  height: number;
};

/**
 * Redimensiona (máx. 1920px por lado) y convierte una imagen a WebP
 * en el navegador, apuntando a un peso menor a 350 KB.
 */
export async function compressImage(input: File): Promise<CompressedImage> {
  if (!input.type.startsWith("image/")) {
    throw new Error(`"${input.name}" no es una imagen`);
  }

  const baseOptions = {
    maxWidthOrHeight: MAX_DIMENSION,
    fileType: "image/webp",
    useWebWorker: true,
    initialQuality: 0.82,
    alwaysKeepResolution: false,
  };

  let blob = await imageCompression(input, { ...baseOptions, maxSizeMB: TARGET_SIZE_KB / 1024 });

  // Segundo intento más agresivo si aún supera el objetivo
  if (blob.size > TARGET_SIZE_KB * 1024) {
    blob = await imageCompression(blob as File, {
      ...baseOptions,
      maxSizeMB: (TARGET_SIZE_KB * 0.9) / 1024,
      initialQuality: 0.7,
    });
  }

  const name = input.name.replace(/\.[^.]+$/, "").replace(/[^a-z0-9-_]+/gi, "-").toLowerCase() || "foto";
  const file = new File([blob], `${name}.webp`, { type: "image/webp" });
  const { width, height } = await readDimensions(file);

  return { file, originalSize: input.size, compressedSize: file.size, width, height };
}

function readDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      resolve({ width: 0, height: 0 });
      URL.revokeObjectURL(url);
    };
    img.src = url;
  });
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}
