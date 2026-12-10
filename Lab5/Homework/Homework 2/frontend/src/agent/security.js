const MAX_CHAT_LENGTH = 500;

const ALLOWED_COMMANDS = Object.freeze({
  "/telemetry": "queryEvidenceTelemetry",
  "/timeline": "compareBanTimeline",
  "/appeal": "draftCommunityAppeal",
});

export function sanitizeChatInput(input) {
  if (typeof input !== "string") {
    throw new Error("Chat input must be a string.");
  }

  if (input.length > MAX_CHAT_LENGTH) {
    throw new Error("Chat input exceeds 500 characters.");
  }

  return input
    .replace(/[\s\S]/g, (character) => {
      const code = character.charCodeAt(0);

      if (code <= 31 || (code >= 127 && code <= 159)) {
        return " ";
      }

      return character;
    })
    .replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, "")
    .trim();
}

export function parseChatCommand(input) {
  const sanitized = sanitizeChatInput(input);

  const command = sanitized.toLowerCase();

  const toolName = Object.hasOwn(ALLOWED_COMMANDS, command)
    ? ALLOWED_COMMANDS[command]
    : null;

  return {
    text: sanitized,
    allowed: toolName !== null,
    toolName,
  };
}
