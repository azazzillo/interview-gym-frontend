import { useState } from "react";
import { Heart, MessageCircle, Share2, MoreHorizontal, Send, X } from "lucide-react";
import { Avatar, Badge } from "../ui/Card";
import { feedApi } from "../../api/feed";

export function PostCard({ post, onUpdate }) {
  const [liked, setLiked] = useState(post.liked_by_me);
  const [likesCount, setLikesCount] = useState(post.likes_count);
  const [liking, setLiking] = useState(false);

  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState(post.comments || []);
  const [newComment, setNewComment] = useState("");
  const [commenting, setCommenting] = useState(false);

  const handleLike = async () => {
    if (liking) return;
    setLiking(true);
    setLiked((prev) => !prev);
    setLikesCount((prev) => (liked ? prev - 1 : prev + 1));
    try {
      await feedApi.likePost(post.id);
    } catch {
      setLiked((prev) => !prev);
      setLikesCount((prev) => (liked ? prev + 1 : prev - 1));
    } finally {
      setLiking(false);
    }
  };

  const handleComment = async () => {
    if (!newComment.trim() || commenting) return;
    setCommenting(true);
    try {
      const comment = await feedApi.addComment(post.id, newComment.trim());
      setComments((prev) => [...prev, comment]);
      setNewComment("");
    } catch (e) {
      console.error(e);
    } finally {
      setCommenting(false);
    }
  };

  const timeAgo = (dateString) => {
    const date = new Date(dateString.endsWith("Z") ? dateString : dateString + "Z");
    const diff = Date.now() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return "только что";
    if (minutes < 60) return `${minutes}м назад`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}ч назад`;
    return `${Math.floor(hours / 24)}д назад`;
  };

  return (
    <article className="bg-[var(--color-surface)] border-b border-[var(--color-border)] fun-card">
      {/* Author */}
      <div className="flex items-center justify-between px-4 pt-4 pb-3">
        <div className="flex items-center gap-3">
          <Avatar src={post.author?.avatar_url} name={post.author?.full_name} size="md" />
          <div>
            <p className="font-semibold text-sm text-[var(--color-text)]">{post.author?.full_name}</p>
            <p className="text-xs text-[var(--color-text-muted)]">
              {post.author?.role && <span className="mr-1">{post.author.role} ·</span>}
              {timeAgo(post.created_at)}
            </p>
          </div>
        </div>
        <button className="p-1.5 rounded-lg hover:bg-[var(--color-surface-2)] text-[var(--color-text-muted)] transition-colors">
          <MoreHorizontal size={18} />
        </button>
      </div>

      {/* Image */}
      {post.image_url && (
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={`${import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:8080"}${post.image_url}`}
            alt="post"
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}

      {/* Actions */}
      <div className="px-4 py-2 flex items-center gap-4">
        <button
          onClick={handleLike}
          className={`flex items-center gap-1.5 text-sm transition-all active:scale-90 ${
            liked ? "text-red-500" : "text-[var(--color-text-muted)] hover:text-red-500"
          }`}
        >
          <Heart size={20} fill={liked ? "currentColor" : "none"} strokeWidth={liked ? 0 : 2} />
          <span className="font-medium">{likesCount}</span>
        </button>

        <button
          onClick={() => setShowComments((v) => !v)}
          className={`flex items-center gap-1.5 text-sm transition-colors ${
            showComments ? "text-[var(--color-accent)]" : "text-[var(--color-text-muted)] hover:text-[var(--color-accent)]"
          }`}
        >
          <MessageCircle size={20} fill={showComments ? "currentColor" : "none"} strokeWidth={showComments ? 0 : 2} />
          <span className="font-medium">{comments.length}</span>
        </button>

        <button className="ml-auto text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors">
          <Share2 size={18} />
        </button>
      </div>

      {/* Caption */}
      {post.caption && (
        <div className="px-4 pb-3">
          <p className="text-sm text-[var(--color-text)] leading-relaxed">
            <span className="font-semibold mr-1">{post.author?.full_name}</span>
            {post.caption}
          </p>
        </div>
      )}

      {/* Comments section */}
      {showComments && (
        <div className="border-t border-[var(--color-border)] px-4 py-3 space-y-3 animate-fade-in">
          {/* Comments list */}
          {comments.length === 0 && (
            <p className="text-xs text-[var(--color-text-muted)] text-center py-2">
              Будь первым, кто оставит комментарий
            </p>
          )}
          {comments.map((c) => (
            <div key={c.id} className="flex items-start gap-2.5">
              <Avatar src={c.user?.avatar_url} name={c.user?.full_name} size="sm" />
              <div className="flex-1 min-w-0">
                <div className="bg-[var(--color-surface-2)] rounded-xl px-3 py-2">
                  <p className="text-xs font-semibold text-[var(--color-text)] mb-0.5">
                    {c.user?.full_name}
                  </p>
                  <p className="text-sm text-[var(--color-text)] leading-snug">{c.content}</p>
                </div>
                <p className="text-[10px] text-[var(--color-text-muted)] mt-1 px-1">
                  {timeAgo(c.created_at)}
                </p>
              </div>
            </div>
          ))}

          {/* New comment input */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleComment()}
              placeholder="Написать комментарий..."
              className="flex-1 text-sm bg-[var(--color-surface-2)] border border-[var(--color-border)] rounded-xl px-3 py-2 text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] outline-none focus:border-[var(--color-accent)] transition-colors"
            />
            <button
              onClick={handleComment}
              disabled={!newComment.trim() || commenting}
              className="w-8 h-8 rounded-xl bg-[var(--color-accent)] text-white flex items-center justify-center disabled:opacity-40 hover:opacity-90 transition-opacity"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
