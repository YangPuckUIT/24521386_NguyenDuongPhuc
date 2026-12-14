import { useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ImagePlus, Send, X } from "lucide-react";

interface Props {
  onSubmit: (data: FormData) => Promise<void>;
  disabled: boolean;
  uploading: boolean;
  progress: number;
}

export default function EvidenceUploadForm({
  onSubmit,
  disabled,
  uploading,
  progress,
}: Props) {
  const captionId = useId();
  const mediaId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const caption = String(data.get("caption") ?? "").trim();
    const media = data.get("media");

    if (!caption || caption.length > 1000) {
      setError("Caption must contain 1–1000 characters.");
      return;
    }

    if (!(media instanceof File) || media.size === 0) {
      setError("Please select an image.");
      return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(media.type)) {
      setError("Only JPEG, PNG and WebP are supported.");
      return;
    }

    if (media.size > 5 * 1024 * 1024) {
      setError("Maximum file size is 5 MB.");
      return;
    }

    data.set("caption", caption);

    try {
      await onSubmit(data);

      form.reset();
      setFileName("");
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unable to publish evidence",
      );
    }
  }

  return (
    <section className="panel composer">
      <div className="section-heading">
        <h2>Submit evidence</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <fieldset disabled={disabled || uploading}>
          <label className="sr-only" htmlFor={captionId}>
            Evidence description
          </label>

          <textarea
            id={captionId}
            name="caption"
            placeholder="Describe your evidence..."
            maxLength={1000}
            rows={3}
            required
          />

          <input
            ref={inputRef}
            id={mediaId}
            name="media"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            tabIndex={-1}
            aria-label="Evidence image"
            onChange={(event) =>
              setFileName(event.target.files?.[0]?.name ?? "")
            }
          />

          {fileName && (
            <div className="file-preview">
              <span>{fileName}</span>

              <button
                type="button"
                aria-label="Remove selected image"
                onClick={() => {
                  if (inputRef.current) inputRef.current.value = "";
                  setFileName("");
                }}
              >
                <X size={16} />
              </button>
            </div>
          )}

          {error && <p role="alert">{error}</p>}

          <div className="composer-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => inputRef.current?.click()}
            >
              <ImagePlus size={18} />
              Attach image
            </button>

            <button type="submit" className="primary-button">
              <Send size={16} />
              Publish
            </button>
          </div>
        </fieldset>

        {uploading && (
          <div className="upload-progress" role="status">
            <div className="progress-label">
              <span>
                {progress === 100
                  ? "Publishing evidence..."
                  : "Uploading image..."}
              </span>
              <span>{progress}%</span>
            </div>

            <progress value={progress} max={100} aria-label="Upload progress" />
          </div>
        )}

        {disabled && <p className="muted">Sign in to submit evidence.</p>}
      </form>
    </section>
  );
}
