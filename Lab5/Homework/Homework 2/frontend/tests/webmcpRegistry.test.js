import test from "node:test";
import assert from "node:assert/strict";

import {
  isWebMCPSupported,
  registerWebMCPTools,
  webmcpTools,
} from "../src/agent/webmcpRegistry.js";

function createBrowser() {
  const tools = new Map();

  const browser = {
    modelContext: {
      registerTool(tool) {
        if (tools.has(tool.name)) {
          throw new Error("Duplicate tool");
        }

        tools.set(tool.name, tool);
      },

      unregisterTool(name) {
        tools.delete(name);
      },
    },
  };

  return { browser, tools };
}

test("Registry contains exactly three tools", () => {
  assert.equal(webmcpTools.length, 3);
});

test("Detect unsupported browser", () => {
  assert.equal(isWebMCPSupported({}), false);
});

test("Detect supported browser", () => {
  const { browser } = createBrowser();

  assert.equal(isWebMCPSupported(browser), true);
});

test("Unsupported browser returns safe fallback", () => {
  const registry = registerWebMCPTools({});

  assert.equal(registry.supported, false);
  assert.equal(registry.registered.length, 0);

  assert.doesNotThrow(() => registry.cleanup());
});

test("Register all three WebMCP tools", () => {
  const { browser, tools } = createBrowser();

  const registry = registerWebMCPTools(browser);

  assert.equal(registry.supported, true);
  assert.equal(tools.size, 3);

  assert.ok(tools.has("queryEvidenceTelemetry"));
  assert.ok(tools.has("compareBanTimeline"));
  assert.ok(tools.has("draftCommunityAppeal"));

  registry.cleanup();
});

test("Cleanup unregisters all tools", () => {
  const { browser, tools } = createBrowser();

  const registry = registerWebMCPTools(browser);

  registry.cleanup();

  assert.equal(tools.size, 0);
});

test("Duplicate registration is prevented", () => {
  const { browser, tools } = createBrowser();

  const first = registerWebMCPTools(browser);
  const second = registerWebMCPTools(browser);

  assert.equal(tools.size, 3);

  first.cleanup();

  assert.equal(tools.size, 3);

  second.cleanup();

  assert.equal(tools.size, 0);
});

test("Cleanup is idempotent", () => {
  const { browser, tools } = createBrowser();

  const registry = registerWebMCPTools(browser);

  registry.cleanup();
  registry.cleanup();

  assert.equal(tools.size, 0);
});

test("Tools can register again after cleanup", () => {
  const { browser, tools } = createBrowser();

  registerWebMCPTools(browser).cleanup();

  const registry = registerWebMCPTools(browser);

  assert.equal(tools.size, 3);

  registry.cleanup();
});

test("Failed registration rolls back previous tools", () => {
  const { browser, tools } = createBrowser();

  const originalRegister = browser.modelContext.registerTool;

  browser.modelContext.registerTool = (tool) => {
    if (tool.name === "compareBanTimeline") {
      throw new Error("Registration failed");
    }

    originalRegister(tool);
  };

  assert.throws(() => registerWebMCPTools(browser), /Registration failed/);

  assert.equal(tools.size, 0);
});
