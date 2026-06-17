"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";

export default function SearchPage({ searchParams }) {
  
  const params = use(searchParams);
  const query = params?.q || "";

  const [posts, setPosts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const res = await fetch("https://dummyjson.com/posts");
        const data = await res.json();
        setPosts(data.posts);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  useEffect(() => {
    if (!query) {
      setFiltered([]);
      return;
    }
    const q = query.toLowerCase().trim();
    const result = posts.filter((post) =>
      post.title.toLowerCase().includes(q)
    );
    setFiltered(result);
  }, [query, posts]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-8">
        🔍 Search Results: "{query}"
      </h1>

      <div className="max-w-4xl mx-auto space-y-5">
        {loading ? (
          <p className="text-center text-gray-500 animate-pulse">Searching...</p>
        ) : (
          <>
            {filtered.length === 0 ? (
              <p className="text-center text-gray-500">No posts found for "{query}" 😢</p>
            ) : (
              filtered.map((post) => (
                <Link key={post.id} href={`/posts/${post.id}`}>
                  <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-800 hover:text-purple-600 transition">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 mt-2 line-clamp-2">{post.body}</p>
                  </div>
                </Link>
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
}