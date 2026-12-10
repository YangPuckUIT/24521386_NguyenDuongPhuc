import { useState } from "react";
import { ShieldCheck } from "lucide-react";

import { useEvidence } from "./hooks/useEvidence.js";
import { useWebMCP } from "./hooks/useWebMCP.js";

import { queryEvidenceTelemetryTool } from "./agent/tools/queryEvidenceTelemetry.js";

import { compareBanTimelineTool } from "./agent/tools/compareBanTimeline.js";

import { draftCommunityAppealTool } from "./agent/tools/draftCommunityAppeal.js";

import WebMCPStatus from "./components/WebMCPStatus.jsx";
import EvidenceLibrary from "./components/EvidenceLibrary.jsx";
import TelemetryPanel from "./components/TelemetryPanel.jsx";
import TimelinePanel from "./components/TimelinePanel.jsx";
import ChatCopilot from "./components/ChatCopilot.jsx";
import AppealDrafts from "./components/AppealDrafts.jsx";

import "./App.css";

const humanClient = {
  requestUserInteraction: async (callback) => {
    await callback();
  },
};

function App() {
  const webmcpStatus = useWebMCP();

  const {
    reels,
    loading: evidenceLoading,
    error: evidenceError,
  } = useEvidence();

  const [selectedId, setSelectedId] = useState("");
  const [telemetry, setTelemetry] = useState(null);
  const [timeline, setTimeline] = useState(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "copilot",
      text: "Select an evidence record to begin. Use /telemetry, /timeline or /appeal.",
    },
  ]);

  const activeId = selectedId || reels[0]?._id || "";

  function addMessage(role, text) {
    setMessages((previous) => [
      ...previous,
      {
        id: crypto.randomUUID(),
        role,
        text,
      },
    ]);
  }

  function selectEvidence(id) {
    if (busy) return;

    setSelectedId(id);
    setTelemetry(null);
    setTimeline(null);
    setError("");
  }

  async function runTool(name, action) {
    if (!activeId || busy) return;

    setBusy(name);
    setError("");

    try {
      await action();
    } catch (err) {
      setError(err.message);
      addMessage("copilot", `Error: ${err.message}`);
    } finally {
      setBusy("");
    }
  }

  async function handleQuery(mode, rawMessage) {
    if (mode === "unsupported") {
      addMessage("user", rawMessage);

      addMessage(
        "copilot",
        "Unsupported command. Use /telemetry, /timeline or /appeal.",
      );

      return;
    }

    await runTool("telemetry", async () => {
      addMessage("user", "Query evidence telemetry.");

      const result = await queryEvidenceTelemetryTool.execute({
        reelId: activeId,
      });

      const data = result.structuredContent;

      setTelemetry(data);

      addMessage(
        "copilot",
        `FPS: ${data.fps}. Recoil: ${data.verticalRecoilDeg}°. Sync offset: ${data.syncOffsetMs} ms. Verification: ${data.verificationStatus}.`,
      );
    });
  }

  async function handleCompare() {
    await runTool("timeline", async () => {
      addMessage("user", "Compare ban timeline.");

      const result = await compareBanTimelineTool.execute({
        reelId: activeId,
      });

      const data = result.structuredContent;

      setTimeline(data);

      addMessage("copilot", data.conclusion);
    });
  }

  async function handleDraft() {
    await runTool("appeal", async () => {
      addMessage("user", "Prepare a community appeal.");

      const evidenceResult = await queryEvidenceTelemetryTool.execute({
        reelId: activeId,
      });

      const data = evidenceResult.structuredContent;

      setTelemetry(data);

      const result = await draftCommunityAppealTool.execute(
        {
          reelId: activeId,
          verifiedData: {
            fps: data.fps,
            verticalRecoilDeg: data.verticalRecoilDeg,
            syncOffsetMs: data.syncOffsetMs,
            summary: "Request an independent review.",
          },
        },
        humanClient,
      );

      addMessage("copilot", result.structuredContent.message);
    });
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div className="brand">
          <ShieldCheck size={34} aria-hidden="true" />

          <div>
            <span className="eyebrow">UIT / S3T LAB 5</span>

            <h1>Evidence & Chat Copilot</h1>

            <p>Homework 2 · Agentic WebMCP</p>
          </div>
        </div>

        <span className="header-tag">Dual-interface system</span>
      </header>

      {error && (
        <div className="error-banner" role="alert">
          {error}
        </div>
      )}

      <div className="dashboard-grid">
        <aside className="sidebar">
          <EvidenceLibrary
            reels={reels}
            loading={evidenceLoading}
            error={evidenceError}
            selectedId={activeId}
            onSelect={selectEvidence}
          />

          <WebMCPStatus status={webmcpStatus} />
        </aside>

        <div className="workspace">
          <TelemetryPanel
            telemetry={telemetry}
            loading={busy === "telemetry"}
            onQuery={() => handleQuery()}
            disabled={!activeId || Boolean(busy)}
          />

          <TimelinePanel
            timeline={timeline}
            loading={busy === "timeline"}
            onCompare={handleCompare}
            disabled={!activeId || Boolean(busy)}
          />

          <AppealDrafts />
        </div>

        <aside className="copilot-sidebar">
          <ChatCopilot
            onQuery={handleQuery}
            onCompare={handleCompare}
            onDraft={handleDraft}
            messages={messages}
            disabled={!activeId || Boolean(busy)}
          />
        </aside>
      </div>

      <footer>
        Evidence review only. Demo records are not proof of misconduct or
        innocence.
      </footer>
    </main>
  );
}

export default App;
