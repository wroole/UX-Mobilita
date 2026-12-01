export type UploadError = "format" | "size" | "empty";

export type UploadedFile = { name: string; size: number };

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB, same limit as in Document guidelines

/** Returns why the file can't be used as a passport upload, or null when it is a valid PDF. */
export function validatePassportFile(file: File): UploadError | null {
  const hasPdfExtension = /\.pdf$/i.test(file.name);
  const hasPdfType = file.type === "" || file.type === "application/pdf";
  if (!hasPdfExtension || !hasPdfType) return "format";
  if (file.size === 0) return "empty";
  if (file.size > MAX_FILE_SIZE) return "size";
  return null;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(/\.0$/, "")} MB`;
}

export function fileExtension(name: string): string | null {
  const match = /\.([^.]+)$/.exec(name);
  return match ? match[1].toUpperCase() : null;
}
