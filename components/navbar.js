"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [posts, setPosts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await fetch("https://dummyjson.com/posts");
      const data = await res.json();
      setPosts(data.posts);
    };
    fetchPosts();
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(() => {
      const q = query.toLowerCase();
      const result = posts.filter((post) => post.title.toLowerCase().includes(q));
      setSuggestions(result.slice(0, 5));
    }, 500);
    return () => clearTimeout(timer);
  }, [query, posts]);

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        
        <Link href="/" className="text-3xl font-bold">
          PostHub
        </Link>
        <div className="relative flex gap-2 items-center">
          <input
            type="text"
            placeholder="Search posts..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-64 px-3 py-2 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
          <button
            onClick={() => {
              if (!query) return;
              router.push(`/search?q=${query}`);
              setQuery("");
            }}
            className="bg-white text-purple-700 px-4 py-2 rounded-xl font-bold hover:bg-gray-100 transition"
          >
            Search
          </button>

          
          {suggestions.length > 0 && (
            <div className="absolute top-full left-0 w-64 mt-2 bg-white text-gray-800 rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50">
              {suggestions.map((post) => (
                <button
                  key={post.id}
                  className="w-full text-left px-4 py-3 hover:bg-purple-50 text-sm border-b last:border-0"
                  onClick={() => {
                    router.push(`/posts/${post.id}`);
                    setQuery("");
                    setSuggestions([]);
                  }}
                >
                  {post.title}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-6 text-lg">
          <Link href="/" className="hover:opacity-80">Home</Link>
          <Link href="/create-post" className="hover:opacity-80">Create Post</Link>
        </div>
      </div>
    </nav>
  );
}