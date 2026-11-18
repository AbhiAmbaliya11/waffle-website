"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { createClient } from "@/lib/db/client";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Link2,
  ExternalLink,
  Search,
  Film,
  Image as ImageIcon,
} from "lucide-react";
import { FaInstagram } from "react-icons/fa6";

interface InstagramPost {
  id: string;
  title: string;
  caption: string;
  media_type: "video" | "image";
  media_url: string;
  post_url: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

const BLANK = {
  title: "",
  caption: "",
  media_type: "video" as "video" | "image",
  media_url: "",
  post_url: "https://www.instagram.com/waffle_castle_official/",
  display_order: 1,
  is_active: true,
};

export default function InstagramFeedAdminPage() {
  const supabase = createClient();
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<InstagramPost | null>(null);
  const [form, setForm] = useState(BLANK);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState<string>("");
  const [search, setSearch] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = async (file: File) => {
    setUploading(true);
    setError(null);
    setSelectedFileName(file.name);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to upload file.");
      }

      const data = await res.json();
      const isVideo =
        file.type.startsWith("video/") ||
        [".mp4", ".mov", ".webm"].some((ext) =>
          file.name.toLowerCase().endsWith(ext)
        );
      setForm((prev) => ({
        ...prev,
        media_url: data.url,
        media_type: "video",
      }));
    } catch (e: any) {
      setError(e.message || "Failed to upload file.");
    } finally {
      setUploading(false);
    }
  };

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    const { data, error: err } = await supabase
      .from("instagram_posts")
      .select("*")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (err) {
      console.error("Error fetching Instagram posts:", err);
    } else {
      setPosts(data ?? []);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const openAdd = () => {
    setEditing(null);
    setForm({
      ...BLANK,
      display_order: posts.length + 1,
    });
    setSelectedFileName("");
    setError(null);
    setModalOpen(true);
  };

  const openEdit = (p: InstagramPost) => {
    setEditing(p);
    setForm({
      title: p.title || "",
      caption: p.caption || "",
      media_type: p.media_type || "video",
      media_url: p.media_url || "",
      post_url: p.post_url || "https://www.instagram.com/waffle_castle_official/",
      display_order: p.display_order ?? 1,
      is_active: p.is_active ?? true,
    });
    setSelectedFileName("");
    setError(null);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditing(null);
    setError(null);
    setSelectedFileName("");
  };

  const handleSave = async () => {
    if (!form.media_url.trim()) {
      setError("Please choose and upload a video reel file.");
      return;
    }
    setSaving(true);
    setError(null);

    try {
      const payload = {
        title: form.title.trim(),
        caption: form.caption.trim(),
        media_type: form.media_type,
        media_url: form.media_url.trim(),
        post_url: form.post_url.trim() || "https://www.instagram.com/waffle_castle_official/",
        display_order: Number(form.display_order) || 0,
        is_active: form.is_active,
      };

      if (editing) {
        const { error: err } = await supabase
          .from("instagram_posts")
          .update({
            ...payload,
            updated_at: new Date().toISOString(),
          })
          .eq("id", editing.id);

        if (err) throw err;
      } else {
        const { error: err } = await supabase
          .from("instagram_posts")
          .insert([payload]);

        if (err) throw err;
      }

      await fetchPosts();
      closeModal();
    } catch (e: any) {
      setError(e.message || "Failed to save reel.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const { error: err } = await supabase
      .from("instagram_posts")
      .delete()
      .eq("id", id);

    if (!err) {
      setPosts((prev) => prev.filter((p) => p.id !== id));
    }
    setDeleteId(null);
  };

  const handleToggleActive = async (p: InstagramPost) => {
    await supabase
      .from("instagram_posts")
      .update({ is_active: !p.is_active })
      .eq("id", p.id);

    setPosts((prev) =>
      prev.map((x) =>
        x.id === p.id ? { ...x, is_active: !x.is_active } : x
      )
    );
  };

  const filtered = posts.filter((p) => {
    if (!search.trim()) return true;
    const query = search.toLowerCase();
    return (
      (p.title && p.title.toLowerCase().includes(query)) ||
      (p.caption && p.caption.toLowerCase().includes(query)) ||
      (p.post_url && p.post_url.toLowerCase().includes(query))
    );
  });

  return (
    <>
      {/* Topbar */}
      <div className="admin-topbar">
        <FaInstagram size={22} color="#e1306c" />
        <div style={{ flex: 1, marginLeft: 10 }}>
          <div className="topbar-title">Instagram Reels & Feed</div>
          <div className="topbar-subtitle">
            Manage video reels and photo posts displayed on the homepage
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <a
            href="https://www.instagram.com/waffle_castle_official/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            style={{ textDecoration: "none" }}
          >
            <FaInstagram size={15} color="#e1306c" />
            <span className="btn-text">@waffle_castle_official</span>
            <ExternalLink size={13} />
          </a>
          <button className="btn btn-primary" onClick={openAdd}>
            <Plus size={16} />
            <span className="btn-text">Add New Reel</span>
          </button>
        </div>
      </div>

      <div className="admin-content">
        {/* Search Bar & Stats */}
        <div
          style={{
            display: "flex",
            gap: 12,
            marginBottom: 20,
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div className="search-input-wrapper">
            <Search size={14} className="search-icon" />
            <input
              type="text"
              className="form-input search-input"
              placeholder="Search reels by title, description or URL…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
            Showing <strong>{filtered.length}</strong> of{" "}
            <strong>{posts.length}</strong> items (
            <span style={{ color: "var(--success)", fontWeight: 600 }}>
              {posts.filter((p) => p.is_active).length} active
            </span>
            )
          </div>
        </div>

        {/* Reels Grid View */}
        {loading ? (
          <div className="empty-state">
            <div className="empty-state-icon">⏳</div>
            <div className="empty-state-title">Loading reels…</div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <FaInstagram size={40} color="#e1306c" />
            </div>
            <div className="empty-state-title">No Reels Found</div>
            <p className="empty-state-desc">
              {search
                ? "No items match your search query."
                : "Add your first reel to display it on the website feed."}
            </p>
            {!search && (
              <button className="btn btn-primary" onClick={openAdd}>
                <Plus size={16} />
                <span>Add New Reel</span>
              </button>
            )}
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {filtered.map((post) => {
              const isVideo =
                post.media_type === "video" ||
                post.media_url.endsWith(".mp4") ||
                post.media_url.endsWith(".webm") ||
                post.media_url.endsWith(".mov");

              return (
                <div
                  key={post.id}
                  className="admin-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    padding: 0,
                    overflow: "hidden",
                    opacity: post.is_active ? 1 : 0.65,
                    border: post.is_active
                      ? "1px solid var(--admin-border)"
                      : "1px dashed var(--admin-border)",
                  }}
                >
                  {/* Media preview (9:16 Vertical Reel) */}
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      paddingTop: "150%",
                      background: "#0d0401",
                      overflow: "hidden",
                    }}
                  >
                    <video
                      src={post.media_url}
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                      autoPlay
                      muted
                      loop
                      playsInline
                    />

                    {/* Top badges */}
                    <div
                      style={{
                        position: "absolute",
                        top: 10,
                        left: 10,
                        display: "flex",
                        gap: 6,
                        zIndex: 2,
                      }}
                    >
                      <span
                        style={{
                          background: "rgba(0, 0, 0, 0.75)",
                          backdropFilter: "blur(6px)",
                          color: "#fff",
                          fontSize: 11,
                          fontWeight: 700,
                          padding: "3px 8px",
                          borderRadius: 6,
                        }}
                      >
                        #{post.display_order}
                      </span>
                      <span
                        style={{
                          background: "rgba(225, 48, 108, 0.9)",
                          backdropFilter: "blur(6px)",
                          color: "#fff",
                          fontSize: 11,
                          fontWeight: 700,
                          padding: "3px 8px",
                          borderRadius: 6,
                          display: "flex",
                          alignItems: "center",
                          gap: 4,
                        }}
                      >
                        <Film size={11} />
                        VIDEO REEL
                      </span>
                    </div>

                    <a
                      href={post.post_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View on Instagram"
                      style={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        background: "rgba(225, 48, 108, 0.9)",
                        backdropFilter: "blur(6px)",
                        color: "#fff",
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                        zIndex: 2,
                      }}
                    >
                      <FaInstagram size={14} />
                    </a>
                  </div>

                  {/* Card Content */}
                  <div
                    style={{
                      padding: "14px 16px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                      flex: 1,
                    }}
                  >
                    {post.title ? (
                      <h4
                        style={{
                          fontSize: 14,
                          fontWeight: 700,
                          color: "var(--text-primary)",
                          margin: 0,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {post.title}
                      </h4>
                    ) : null}

                    {/* Actions footer */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: "auto",
                        paddingTop: 10,
                        borderTop: "1px solid var(--admin-border)",
                      }}
                    >
                      <button
                        className="btn btn-secondary"
                        style={{
                          padding: "5px 10px",
                          fontSize: 11,
                          background: post.is_active
                            ? "var(--admin-bg)"
                            : "rgba(21, 128, 61, 0.1)",
                          color: post.is_active
                            ? "var(--text-muted)"
                            : "var(--success)",
                          fontWeight: 600,
                          cursor: "pointer",
                          borderRadius: 6,
                        }}
                        onClick={() => handleToggleActive(post)}
                      >
                        {post.is_active ? "Deactivate" : "Activate"}
                      </button>

                      <div style={{ display: "flex", gap: 6 }}>
                        <button
                          type="button"
                          className="btn-icon"
                          onClick={() => openEdit(post)}
                          title="Edit reel"
                          style={{
                            width: 30,
                            height: 30,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            borderRadius: 6,
                            border: "1px solid var(--admin-border)",
                            background: "var(--admin-bg)",
                            color: "var(--text-primary)",
                          }}
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          className="btn-icon danger"
                          onClick={() => setDeleteId(post.id)}
                          title="Delete reel"
                          style={{
                            width: 30,
                            height: 30,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            borderRadius: 6,
                            border: "1px solid rgba(185, 28, 28, 0.2)",
                            background: "rgba(185, 28, 28, 0.08)",
                            color: "var(--danger)",
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ============================================================
          EXACT REQUESTED MODAL DESIGN ("Add New Reel")
          ============================================================ */}
      {modalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.55)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: 16,
          }}
          onClick={closeModal}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "14px",
              width: "100%",
              maxWidth: "520px",
              boxShadow: "0 25px 60px rgba(0, 0, 0, 0.25)",
              padding: "26px 28px 24px",
              boxSizing: "border-box",
              position: "relative",
              maxHeight: "92vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "20px",
              }}
            >
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: "800",
                  color: "#1e1e1e",
                  margin: 0,
                  letterSpacing: "-0.01em",
                }}
              >
                {editing ? "Edit Reel" : "Add New Reel"}
              </h3>
              <button
                type="button"
                onClick={closeModal}
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "#6b7280",
                  padding: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <X size={20} />
              </button>
            </div>

            {error && (
              <div
                style={{
                  background: "#fef2f2",
                  color: "#b91c1c",
                  padding: "10px 14px",
                  borderRadius: "8px",
                  fontSize: "13px",
                  marginBottom: "16px",
                  border: "1px solid #fecaca",
                }}
              >
                {error}
              </div>
            )}

            {/* 1. REEL TITLE */}
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: "800",
                  letterSpacing: "0.05em",
                  color: "#374151",
                  textTransform: "uppercase",
                  marginBottom: "6px",
                }}
              >
                REEL TITLE
              </label>
              <input
                type="text"
                placeholder="e.g. Traditional Art & Craft"
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, title: e.target.value }))
                }
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  backgroundColor: "#fbf8f3",
                  border: "1px solid #e5dec9",
                  borderRadius: "10px",
                  padding: "12px 14px",
                  fontSize: "14px",
                  color: "#2b1604",
                  outline: "none",
                }}
              />
            </div>

            {/* 2. UPLOAD VIDEO REEL */}
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: "800",
                  letterSpacing: "0.05em",
                  color: "#374151",
                  textTransform: "uppercase",
                  marginBottom: "6px",
                }}
              >
                UPLOAD VIDEO / REEL FILE (MP4, MOV, WEBM)
              </label>
              <div
                style={{
                  border: "1.5px dashed #cfc5b4",
                  borderRadius: "8px",
                  backgroundColor: "#fbf8f3",
                  padding: "12px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="video/mp4,video/webm,video/quicktime,video/*"
                  style={{ display: "none" }}
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (file) await handleFileUpload(file);
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  style={{
                    backgroundColor: "#f0ece1",
                    border: "1px solid #dcd3c1",
                    borderRadius: "5px",
                    padding: "7px 16px",
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#2b1604",
                    cursor: "pointer",
                  }}
                >
                  Choose File
                </button>
                <span
                  style={{
                    fontSize: "13px",
                    color: selectedFileName ? "#15803d" : "#6b7280",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {uploading
                    ? "Uploading video..."
                    : selectedFileName
                      ? selectedFileName
                      : "No file chosen"}
                </span>
              </div>

              {form.media_url && (
                <div
                  style={{
                    marginTop: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      width: "60px",
                      height: "90px",
                      borderRadius: "6px",
                      overflow: "hidden",
                      border: "1px solid #e5dec9",
                      background: "#000",
                    }}
                  >
                    <video
                      src={form.media_url}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  </div>
                  <div>
                    <span
                      style={{
                        fontSize: "12px",
                        color: "#15803d",
                        fontWeight: "700",
                        display: "block",
                      }}
                    >
                      ✓ Video reel uploaded successfully!
                    </span>
                    <span
                      style={{
                        fontSize: "11px",
                        color: "#6b7280",
                        display: "block",
                      }}
                    >
                      {form.media_url}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* 6. INSTAGRAM REEL / POST URL */}
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: "800",
                  letterSpacing: "0.05em",
                  color: "#374151",
                  textTransform: "uppercase",
                  marginBottom: "6px",
                }}
              >
                INSTAGRAM REEL / POST URL
              </label>
              <input
                type="url"
                placeholder="e.g. https://www.instagram.com/reel/C3abc... or profile link"
                value={form.post_url}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, post_url: e.target.value }))
                }
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  backgroundColor: "#fbf8f3",
                  border: "1px solid #e5dec9",
                  borderRadius: "10px",
                  padding: "12px 14px",
                  fontSize: "14px",
                  color: "#2b1604",
                  outline: "none",
                }}
              />
            </div>

            {/* 7. DISPLAY ORDER & ACTIVE TOGGLE */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "14px",
                marginBottom: "20px",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: "800",
                    letterSpacing: "0.05em",
                    color: "#374151",
                    textTransform: "uppercase",
                    marginBottom: "6px",
                  }}
                >
                  DISPLAY ORDER
                </label>
                <input
                  type="number"
                  min="0"
                  value={form.display_order}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      display_order: parseInt(e.target.value, 10) || 0,
                    }))
                  }
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    backgroundColor: "#fbf8f3",
                    border: "1px solid #e5dec9",
                    borderRadius: "10px",
                    padding: "12px 14px",
                    fontSize: "14px",
                    color: "#2b1604",
                    outline: "none",
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    cursor: "pointer",
                    userSelect: "none",
                    marginTop: "20px",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        is_active: e.target.checked,
                      }))
                    }
                    style={{
                      width: "18px",
                      height: "18px",
                      accentColor: "#f6a52a",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: "700",
                      color: "#374151",
                    }}
                  >
                    Active (Show in feed)
                  </span>
                </label>
              </div>
            </div>

            {/* Modal Actions */}
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "12px",
                paddingTop: "18px",
                borderTop: "1px solid #f0e9df",
              }}
            >
              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1.5px solid #e5ded2",
                  borderRadius: "8px",
                  padding: "12px 24px",
                  fontSize: "13px",
                  fontWeight: "800",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#1f140a",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                CANCEL
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving || uploading}
                style={{
                  backgroundColor: "#f6a52a",
                  border: "none",
                  borderRadius: "8px",
                  padding: "12px 24px",
                  fontSize: "13px",
                  fontWeight: "800",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#ffffff",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(246, 165, 42, 0.35)",
                  transition: "all 0.2s ease",
                }}
              >
                {saving ? "SAVING..." : "SAVE REEL"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.55)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: 16,
          }}
          onClick={() => setDeleteId(null)}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "14px",
              width: "100%",
              maxWidth: "420px",
              boxShadow: "0 25px 60px rgba(0, 0, 0, 0.25)",
              padding: "24px 26px",
              boxSizing: "border-box",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              style={{
                fontSize: "18px",
                fontWeight: "800",
                color: "#1e1e1e",
                margin: "0 0 10px 0",
              }}
            >
              Delete Reel?
            </h3>
            <p
              style={{
                fontSize: "14px",
                color: "#4b5563",
                margin: "0 0 20px 0",
                lineHeight: "1.5",
              }}
            >
              Are you sure you want to remove this reel from your feed? This action
              cannot be undone.
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
              }}
            >
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1.5px solid #e5ded2",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  fontSize: "13px",
                  fontWeight: "700",
                  color: "#1f140a",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(deleteId)}
                style={{
                  backgroundColor: "#dc2626",
                  border: "none",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  fontSize: "13px",
                  fontWeight: "700",
                  color: "#ffffff",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(220, 38, 38, 0.3)",
                }}
              >
                Delete Reel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
