"use client";
import { useState } from "react";
import { addBlogPost, updateBlogPost, deleteBlogPost } from "@/app/actions";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { useRouter } from "next/navigation";

export default function BlogTab({ blogData }: { blogData: any[] }) {
    const [posts, setPosts] = useState(blogData || []);
    const [editingPost, setEditingPost] = useState<any>(null);
    const [imageUrl, setImageUrl] = useState("");
    const router = useRouter();

    const handleSubmit = async (formData: FormData) => {
        if (editingPost) {
            formData.append("image", imageUrl || editingPost.image || "");
            await updateBlogPost(editingPost.id, formData);
            setEditingPost(null);
        } else {
            formData.append("image", imageUrl);
            await addBlogPost(formData);
        }
        setImageUrl("");
        router.refresh();
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="admin-card">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <i className={`fa-solid ${editingPost ? 'fa-pen text-[var(--accent)]' : 'fa-plus text-[var(--accent)]'}`}></i>
                        {editingPost ? "Edit Blog Post" : "Add Blog Post"}
                    </h2>
                    {editingPost && (
                        <button onClick={() => { setEditingPost(null); setImageUrl(""); }} className="text-sm text-gray-400 hover:text-white">Cancel</button>
                    )}
                </div>
                <form action={handleSubmit} className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div className="input-group">
                            <label>Title</label>
                            <input name="title" required className="admin-input" defaultValue={editingPost?.title || ""} placeholder="Post title" />
                        </div>
                        <div className="input-group">
                            <label>Excerpt (Short summary)</label>
                            <textarea name="excerpt" rows={3} className="admin-input resize-none" defaultValue={editingPost?.excerpt || ""} placeholder="Briefly describe the post..." />
                        </div>
                        <div className="input-group">
                            <label>Content (Markdown or Text)</label>
                            <textarea name="content" required rows={10} className="admin-input resize-none" defaultValue={editingPost?.content || ""} placeholder="Full blog post content..." />
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="input-group">
                            <label>Status</label>
                            <select name="status" className="admin-input" defaultValue={editingPost?.status || "draft"}>
                                <option value="draft">Draft</option>
                                <option value="published">Published</option>
                            </select>
                        </div>
                        <div className="input-group">
                            <label>Cover Image</label>
                            <div className="border border-white/10 rounded-xl p-4 bg-white/5">
                                <ImageUploader onUpload={setImageUrl} currentValue={imageUrl || editingPost?.image || ""} />
                            </div>
                        </div>
                        <button type="submit" className="admin-btn-primary w-full mt-2">
                            {editingPost ? "Save Changes" : "Create Post"}
                        </button>
                    </div>
                </form>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map(post => {
                    const statusClass = post.status === 'published' ? 'text-emerald-400 bg-emerald-400/10' : 'text-amber-400 bg-amber-400/10';
                    return (
                        <div key={post.id} className="admin-card !p-0 group relative overflow-hidden flex flex-col">
                            {post.image && (
                                <div className="relative h-48 overflow-hidden bg-white/5">
                                    <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                                </div>
                            )}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-lg font-bold truncate text-white group-hover:text-[var(--accent)] transition-colors">{post.title}</h3>
                                    <span className={`text-[10px] font-bold px-2 py-1 rounded border border-current uppercase tracking-widest ${statusClass}`}>{post.status}</span>
                                </div>
                                <p className="text-gray-400 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                                <span className="text-xs text-white/40 mt-auto">{new Date(post.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                                <button onClick={() => { setEditingPost(post); setImageUrl(""); document.getElementById("admin-scroll-container")?.scrollTo({ top: 0, behavior: "smooth" }); }} className="w-8 h-8 rounded-lg bg-[rgba(201,169,110,0.1)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center backdrop-blur-md transition-colors shadow-lg">
                                    <i className="fa-solid fa-pen text-sm"></i>
                                </button>
                                <button onClick={async () => { await deleteBlogPost(post.id); setPosts(prev => prev.filter(p => p.id !== post.id)); }} className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center backdrop-blur-md transition-colors shadow-lg">
                                    <i className="fa-solid fa-trash-alt text-sm"></i>
                                </button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
}
