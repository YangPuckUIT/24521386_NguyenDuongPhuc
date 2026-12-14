import { useEffect, useRef, useState } from "react";
import { ShieldCheck, House, Users, Info, LogOut } from "lucide-react";

import AuthDialog from "./components/AuthDialog";
import StoriesStrip from "./components/StoriesStrip";
import EvidenceUploadForm from "./components/EvidenceUploadForm";
import PostStream from "./components/PostStream";

import { useAuth } from "./hooks/useAuth";
import { useRealtimePosts } from "./hooks/useRealtimePosts";
import { mergePostDelta } from "./lib/postDelta";
import { initialPosts, stories } from "./lib/mockData";
import type { Post } from "./types/post";

import "./App.css";

export default function App() {
  const { user, loading, logout } = useAuth();
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const objectUrls = useRef<string[]>([]);
  const realtimeStatus = useRealtimePosts(setPosts);

  useEffect(() => {
    const urls = objectUrls.current;

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.length = 0;
    };
  }, []);

  function handlePublish(data: FormData) {
    if (!user) return;

    const media = data.get("media");
    const mediaUrl = media instanceof File ? URL.createObjectURL(media) : "";

    if (mediaUrl) objectUrls.current.push(mediaUrl);

    const post: Post = {
      _id: crypto.randomUUID(),
      authorUid: user.uid,
      username: user.displayName || user.email || "Member",
      caption: String(data.get("caption") ?? ""),
      mediaUrl,
      createdAt: new Date().toISOString(),
    };

    setPosts((previous) => mergePostDelta(previous, post));
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <a href="#feed" className="brand">
            <ShieldCheck size={26} strokeWidth={2} />
            <span>Evidence.</span>
          </a>

          <span
            className={`realtime-status ${
              realtimeStatus === "connected" ? "online" : ""
            }`}
            role="status"
          >
            <span className="status-dot" aria-hidden="true" />

            {realtimeStatus === "connected" ? "Live" : "Connecting"}
          </span>

          <div className="auth-actions">
            {loading ? (
              <span className="muted">Loading...</span>
            ) : user ? (
              <>
                <span className="account-name">
                  {user.displayName || user.email}
                </span>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => void logout()}
                >
                  <LogOut size={16} />
                  Sign out
                </button>
              </>
            ) : (
              <AuthDialog />
            )}
          </div>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <p className="sidebar-label">WORKSPACE</p>

          <nav aria-label="Main navigation">
            <a className="nav-active" href="#feed">
              <House size={19} /> Evidence feed
            </a>

            <a href="#community">
              <Users size={19} /> Community
            </a>

            <a href="#guidelines">
              <Info size={19} /> Guidelines
            </a>
          </nav>

          <div className="sidebar-footer">
            Lab 6 · Web Application Development
          </div>
        </aside>

        <main className="feed" id="feed">
          <div className="page-heading">
            <p className="eyebrow">COMMUNITY WORKSPACE</p>
            <h1>Evidence feed</h1>
            <p>Share information. Verify sources. Stay informed.</p>
          </div>

          <div id="community">
            <StoriesStrip stories={stories} />
          </div>

          <EvidenceUploadForm
            onSubmit={handlePublish}
            disabled={!user || loading}
          />

          <PostStream posts={posts} />
        </main>

        <aside className="right-sidebar">
          <section className="panel campaign">
            <p className="eyebrow">ACTIVE CAMPAIGN</p>
            <h2>#JusticeForHimassTanVuu</h2>
            <p>A community workspace for responsible evidence sharing.</p>

            <div className="campaign-stats">
              <div>
                <strong>{posts.length}</strong>
                <span>Posts</span>
              </div>

              <div>
                <strong>{stories.length}</strong>
                <span>Demo members</span>
              </div>
            </div>
          </section>

          <section className="panel guidelines" id="guidelines">
            <h2>Community guidelines</h2>

            <ol>
              <li>Share relevant evidence only.</li>
              <li>Verify information before sharing.</li>
              <li>Respect privacy and personal data.</li>
              <li>Avoid misleading information.</li>
            </ol>
          </section>

          <p className="footer-note">Educational project · Demo environment</p>
        </aside>
      </div>
    </>
  );
}
