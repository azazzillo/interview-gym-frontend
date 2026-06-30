import { useState, useEffect, useCallback } from "react";
import { Plus } from "lucide-react";
import { PostCard } from "../components/feed/PostCard";
import { Button } from "../components/ui/Button";
import { Spinner, EmptyState } from "../components/ui/Card";
import { Modal } from "../components/ui/Modal";
import { Textarea } from "../components/ui/Input";
import { feedApi } from "../api/feed";

export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [newCaption, setNewCaption] = useState("");
  const [newImage, setNewImage] = useState(null);
  const [creating, setCreating] = useState(false);

  const fetchPosts = useCallback(async () => {
    try {
      const response = await feedApi.getPosts();
      setPosts(Array.isArray(response) ? response : []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  const handleCreate = async () => {
    if (!newCaption.trim() && !newImage) return;
    setCreating(true);
    try {
      const formData = new FormData();
      formData.append("caption", newCaption);
      if (newImage) formData.append("image", newImage);
      const response = await feedApi.createPost(formData);
      setPosts((prev) => [response, ...prev]);
      setCreateOpen(false);
      setNewCaption("");
      setNewImage(null);
    } catch (e) {
      console.error(e);
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">

      {/* ── Header ── */}
      <div className="sticky top-0 z-20 bg-[var(--color-bg)]/90 backdrop-blur-md border-b border-[var(--color-border)] px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-full bg-[var(--color-accent)] inline-block" />
          <h1 className="font-display text-base font-bold text-[var(--color-text)] tracking-tight">Лента</h1>
        </div>
        <Button size="sm" onClick={() => setCreateOpen(true)} icon={<Plus size={14} />}>
          Пост
        </Button>
      </div>

      {/* ── Feed ── */}
      <div className="flex-1 max-w-lg mx-auto w-full pb-20 md:pb-8">
        {error && (
          <div className="m-4 p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-sm">{error}</div>
        )}

        {posts.length === 0 && (
          <EmptyState
            icon="📝"
            title="Лента пуста"
            description="Будь первым, кто поделится опытом!"
            action={<Button onClick={() => setCreateOpen(true)}>Создать пост</Button>}
          />
        )}

        {posts.filter(Boolean).map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onUpdate={(updated) =>
              setPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
            }
          />
        ))}
      </div>

      {/* ── Modal ── */}
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Новый пост">
        <div className="space-y-4">
          <div
            className="aspect-video rounded-xl border-2 border-dashed border-[var(--color-border)] flex flex-col items-center justify-center cursor-pointer hover:border-[var(--color-accent)] transition-colors overflow-hidden"
            onClick={() => document.getElementById("post-image").click()}
          >
            {newImage ? (
              <img src={URL.createObjectURL(newImage)} alt="preview" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center text-[var(--color-text-muted)]">
                <p className="text-2xl mb-1">📸</p>
                <p className="text-sm">Нажми чтобы добавить фото</p>
              </div>
            )}
            <input id="post-image" type="file" accept="image/*" className="hidden"
              onChange={(e) => setNewImage(e.target.files[0])} />
          </div>
          <Textarea label="Подпись" placeholder="Расскажи что-нибудь..." value={newCaption}
            onChange={(e) => setNewCaption(e.target.value)} />
          <Button className="w-full" onClick={handleCreate} loading={creating}
            disabled={!newCaption.trim() && !newImage}>
            Опубликовать
          </Button>
        </div>
      </Modal>
    </div>
  );
}
