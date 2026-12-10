import { queryEvidenceTelemetryTool } from "./tools/queryEvidenceTelemetry.js";

import { compareBanTimelineTool } from "./tools/compareBanTimeline.js";

import { draftCommunityAppealTool } from "./tools/draftCommunityAppeal.js";

export const webmcpTools = Object.freeze([
  queryEvidenceTelemetryTool,
  compareBanTimelineTool,
  draftCommunityAppealTool,
]);

const activeRegistries = new WeakMap();

export function isWebMCPSupported(browser = globalThis.navigator) {
  return Boolean(
    browser &&
    "modelContext" in browser &&
    typeof browser.modelContext?.registerTool === "function" &&
    typeof browser.modelContext?.unregisterTool === "function",
  );
}

export function registerWebMCPTools(browser = globalThis.navigator) {
  if (!isWebMCPSupported(browser)) {
    return {
      supported: false,
      registered: [],
      cleanup: () => {},
    };
  }

  const context = browser.modelContext;

  if (activeRegistries.has(context)) {
    const existing = activeRegistries.get(context);

    existing.references++;

    return createHandle(context, existing);
  }

  const registered = [];

  try {
    for (const tool of webmcpTools) {
      context.registerTool(tool);
      registered.push(tool.name);
    }
  } catch (error) {
    for (const name of registered.reverse()) {
      context.unregisterTool(name);
    }

    throw error;
  }

  const registry = {
    registered,
    references: 1,
  };

  activeRegistries.set(context, registry);

  return createHandle(context, registry);
}

function createHandle(context, registry) {
  let cleaned = false;

  return {
    supported: true,
    registered: [...registry.registered],

    cleanup() {
      if (cleaned) return;

      cleaned = true;
      registry.references--;

      if (registry.references > 0) return;

      for (const name of registry.registered) {
        context.unregisterTool(name);
      }

      activeRegistries.delete(context);
    },
  };
}
