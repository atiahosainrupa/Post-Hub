"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SearchBox() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const router = useRouter();

  useEffect(() => {
    if (query.length > 2) { 
      fetch(`https://dummyjson.com/posts/search?q=${query}`)
        .then((res) => res.json())
        .then((data) => setSuggestions(data.posts.slice(0, 5))); 
    } else {
      setSuggestions([]);
    }
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${query}`);
      setSuggestions([]); 
    }
  };

  return (
    <div className="relative w-full max-w-md">
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          placeholder="Search posts..."
          className="w-full px-4 py-2 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="bg-indigo-700 text-white px-6 py-2 rounded-xl">
          Search
        </button>
      </form>

      {suggestions.length > 0 && (
        <div className="absolute top-full left-0 w-full bg-white mt-2 rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden">
          {suggestions.map((post) => (
            <button
              key={post.id}
              className="w-full text-left px-4 py-3 hover:bg-purple-50 text-gray-700 border-b border-gray-50 last:border-0"
              onClick={() => {
                setQuery(post.title);
                router.push(`/posts/${post.id}`);
                setSuggestions([]);
              }}
            >
              {post.title}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}