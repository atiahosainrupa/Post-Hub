"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [posts, setPosts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  // fetch all posts once
  useEffect(() => {
    const fetchPosts = async () => {
      const res = await fetch("https://dummyjson.com/posts");
      const data = await res.json();
      setPosts(data.posts);
    };

    fetchPosts();
  }, []);

  // 🔥 debounce + live filter
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(() => {
      const q = query.toLowerCase();

      const result = posts.filter((post) =>
        post.title.toLowerCase().includes(q)
      );

      setSuggestions(result.slice(0, 5)); // top 5 only
    }, 500); // 0.5 sec delay

    return () => clearTimeout(timer);
  }, [query, posts]);

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white shadow-lg relative">

      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">

        {/* LOGO */}
        <Link href="/" className="text-3xl font-bold">
          PostHub
        </Link>

        {/* SEARCH */}
       <div className="flex gap-2 items-center">
  
  <input
    type="text"
    placeholder="Search posts..."
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    className="w-full px-3 py-2 rounded-xl text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
  />

  <button
    onClick={() => {
      if (!query) return;
      router.push(`/search?q=${query}`);
      setQuery("");
    }}
    className="bg-white text-purple-700 px-4 py-2 rounded-xl font-bold hover:bg-gray-100"
  >
    Search
  </button>

</div>
        {/* LINKS */}
        <div className="flex gap-6 text-lg">
          <Link href="/">Home</Link>
          <Link href="/create-post">Create Post</Link>
        </div>

      </div>
    </nav>
  );
}