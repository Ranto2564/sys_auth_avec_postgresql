export const MAX_PROFILE_PHOTO_BYTES = 1024 * 1024;

const ALLOWED_PROFILE_PHOTO_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export function readProfilePhoto(file: File): Promise<string> {
  if (!ALLOWED_PROFILE_PHOTO_TYPES.has(file.type)) {
    return Promise.reject(
      new Error("Choisissez une image JPEG, PNG ou WebP."),
    );
  }

  if (file.size > MAX_PROFILE_PHOTO_BYTES) {
    return Promise.reject(
      new Error("La photo de profil doit faire au maximum 1 Mo."),
    );
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
        return;
      }

      reject(new Error("Impossible de lire la photo sélectionnée."));
    };
    reader.onerror = () =>
      reject(new Error("Impossible de lire la photo sélectionnée."));
    reader.readAsDataURL(file);
  });
}
