import { useState } from "react";
import { Heart, ShieldCheck, Share2 } from "lucide-react";
import type { Post, PostProps } from "../types/post";

function PostCard({ post }: PostProps) {
  const [liked, setLiked] = useState(false);
  const [verified, setVerified] = useState(false);
  const [message, setMessage] = useState("");

  async function sharePost() {
    const url = new URL(window.location.href);
    url.hash = `post-${post._id}`;

    try {
      await navigator.clipboard.writeText(url.toString());
      setMessage("Link copied.");
    } catch {
      setMessage("Unable to copy link.");
    }
  }

  return (
    <article className="panel post" id={`post-${post._id}`}>
      <header className="post-header">
        <div className="avatar">{post.username.slice(0, 2).toUpperCase()}</div>

        <div>
          <strong>{post.username}</strong>
          <time dateTime={post.createdAt}>
            {new Date(post.createdAt).toLocaleString()}
          </time>
        </div>
      </header>

      <p className="post-caption">{post.caption}</p>

      {post.mediaUrl && (
        <img
          className="post-image"
          src={post.mediaUrl}
          alt="Evidence submitted by community member"
          loading="lazy"
        />
      )}

      <div className="post-actions">
        <button
          type="button"
          aria-pressed={liked}
          onClick={() => setLiked(!liked)}
        >
          <Heart size={18} fill={liked ? "currentColor" : "none"} />
          Like {liked ? "1" : "0"}
        </button>

        <button
          type="button"
          aria-pressed={verified}
          onClick={() => setVerified(!verified)}
        >
          <ShieldCheck size={18} />
          {verified ? "Verified" : "Verify"}
        </button>

        <button type="button" onClick={() => void sharePost()}>
          <Share2 size={18} />
          Share
        </button>
      </div>

      <span className="sr-only" role="status">
        {message}
      </span>
    </article>
  );
}

export default function PostStream({ posts }: { posts: Post[] }) {
  return (
    <section className="post-stream" aria-label="Evidence feed">
      <div className="section-heading">
        <h2>Latest evidence</h2>
        <span>{posts.length} posts</span>
      </div>

      {posts.length === 0 && (
        <div className="panel empty-state">
          No evidence has been submitted yet.
        </div>
      )}

      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </section>
  );
}
