"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreatePost() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("https://dummyjson.com/posts/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          body,
          userId: 1,
        }),
      });

      await res.json();

      alert("🎉 Post Created Successfully!");

      setTitle("");
      setBody("");

      router.push("/");
    } catch (error) {
      alert("❌ Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl">
        
        {/* Title */}
        <h1 className="text-4xl font-extrabold text-center mb-8 text-gray-800">
          🚀 Create New Post
        </h1>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-xl space-y-6 border border-gray-100"
        >
          {/* Title Input */}
          <input
            type="text"
            placeholder="Enter your post title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-200 p-4 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
            required
          />

          {/* Body Textarea */}
          <textarea
            placeholder="Write your post content..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full border border-gray-200 p-4 rounded-2xl h-44 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
            required
          />

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg disabled:opacity-60"
          >
            {loading ? "⏳ Posting..." : "🚀 Create Post"}
          </button>
        </form>
      </div>
    </div>
  );
}