import { useSyncExternalStore } from "react";
import { FileText } from "lucide-react";
import { appealStore } from "../agent/appealStore.js";

export default function AppealDrafts() {
  const drafts = useSyncExternalStore(
    appealStore.subscribe,
    appealStore.getSnapshot,
  );

  return (
    <section className="panel">
      <div className="panel-heading">
        <FileText size={20} aria-hidden="true" />
        <h2>Staged Appeals ({drafts.length})</h2>
      </div>

      <p className="muted">
        Drafts require human approval. Nothing is automatically published.
      </p>

      <div aria-live="polite">
        {drafts.length === 0 && <p>No approved appeal drafts.</p>}

        {drafts.map((draft) => (
          <article key={draft.id} className="draft-card">
            <h3>{draft.title}</h3>

            <small className="success">Human approved · {draft.status}</small>

            <pre>{draft.body}</pre>

            <small>{new Date(draft.createdAt).toLocaleString()}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
