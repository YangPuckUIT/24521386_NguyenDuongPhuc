export function createAppealStore() {
  let drafts = [];
  const listeners = new Set();

  function stage(draft) {
    const stagedDraft = Object.freeze({
      ...draft,
      id: crypto.randomUUID(),
      status: "staged",
      createdAt: new Date().toISOString(),
    });

    drafts = [...drafts, stagedDraft];

    listeners.forEach((listener) => listener());

    return stagedDraft;
  }

  function getSnapshot() {
    return drafts;
  }

  function subscribe(listener) {
    listeners.add(listener);

    return () => listeners.delete(listener);
  }

  return {
    stage,
    getSnapshot,
    subscribe,
  };
}

export const appealStore = createAppealStore();
