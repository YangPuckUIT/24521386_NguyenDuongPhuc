import { toolInputSchemas, validateToolInput } from "../toolSchemas.js";

import { appealStore } from "../appealStore.js";
import { fetchTelemetry } from "../../services/telemetryService.js";

function createResult(data) {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(data, null, 2),
      },
    ],
    structuredContent: data,
  };
}

export function createDraftCommunityAppealTool({
  telemetryProvider = fetchTelemetry,
  store = appealStore,
} = {}) {
  return {
    name: "draftCommunityAppeal",

    description:
      "Prepare a neutral community appeal draft using backend evidence. Explicit human approval is required before staging the draft.",

    inputSchema: toolInputSchemas.draftCommunityAppeal,

    readOnlyHint: false,

    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      openWorldHint: false,
    },

    execute: async (input, client) => {
      const { reelId, verifiedData } = validateToolInput(
        "draftCommunityAppeal",
        input,
      );

      if (!client || typeof client.requestUserInteraction !== "function") {
        throw new Error("Human consent is unavailable.");
      }

      const telemetry = await telemetryProvider(reelId);

      const fields = ["fps", "verticalRecoilDeg", "syncOffsetMs"];

      const matchesBackend = fields.every(
        (field) => verifiedData[field] === telemetry[field],
      );

      if (!matchesBackend) {
        throw new Error("Submitted telemetry does not match backend evidence.");
      }

      const isVerified = telemetry.verificationStatus === "verified";

      const draft = {
        reelId,
        player: telemetry.player,
        verificationStatus: telemetry.verificationStatus,

        title: "Community Evidence Review Request",

        body: [
          `Evidence reference: ${reelId}`,
          `Player: ${telemetry.player}`,
          `Verification status: ${telemetry.verificationStatus}`,
          `Recorded FPS: ${telemetry.fps}`,
          `Vertical recoil: ${telemetry.verticalRecoilDeg} degrees`,
          `Synchronization offset: ${telemetry.syncOffsetMs} ms`,
          "",
          isVerified
            ? "Please independently review the referenced evidence."
            : "This record is not verified and must not be treated as proof of misconduct or innocence.",
          "",
          "We respectfully request an independent and transparent review.",
          "No definitive conclusion is asserted.",
        ].join("\n"),
      };

      let approved = false;

      await client.requestUserInteraction(async () => {
        approved = globalThis.confirm(
          `Approve staging this appeal draft?\n\n${draft.body}`,
        );
      });

      if (approved !== true) {
        return createResult({
          status: "rejected",
          message: "The user did not approve the draft.",
        });
      }

      const stagedDraft = store.stage(draft);

      return createResult({
        status: "staged",
        message: "Appeal draft staged with human approval.",
        draft: stagedDraft,
      });
    },
  };
}

export const draftCommunityAppealTool = createDraftCommunityAppealTool();
