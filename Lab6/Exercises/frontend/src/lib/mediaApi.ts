import { authenticatedFetch } from "./api";

interface SignedUpload {
  timestamp: number;
  folder: string;
  public_id: string;
  overwrite: boolean;
  allowed_formats: string;
  signature: string;
  apiKey: string;
  cloudName: string;
}

export async function uploadMedia(
  file: File,
  onProgress: (progress: number) => void,
): Promise<string> {
  const response = await authenticatedFetch("/api/v2/media/sign", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      mimeType: file.type,
      size: file.size,
    }),
  });

  if (!response.ok) {
    throw new Error("Unable to sign media upload");
  }

  const signed: SignedUpload = await response.json();

  const data = new FormData();

  data.append("file", file);
  data.append("api_key", signed.apiKey);
  data.append("timestamp", String(signed.timestamp));
  data.append("folder", signed.folder);
  data.append("public_id", signed.public_id);
  data.append("overwrite", String(signed.overwrite));
  data.append("allowed_formats", signed.allowed_formats);
  data.append("signature", signed.signature);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    xhr.open(
      "POST",
      `https://api.cloudinary.com/v1_1/${signed.cloudName}/image/upload`,
    );

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const result = JSON.parse(xhr.responseText);

          if (!result.secure_url) {
            throw new Error("Missing media URL");
          }

          resolve(result.secure_url);
        } catch {
          reject(new Error("Invalid upload response"));
        }
      } else {
        reject(new Error("Cloudinary upload failed"));
      }
    };

    xhr.onerror = () => {
      reject(new Error("Upload network error"));
    };

    xhr.timeout = 60000;

    xhr.ontimeout = () => {
      reject(new Error("Upload timed out"));
    };

    xhr.send(data);
  });
}
