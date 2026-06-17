import Link from "next/link";

export default function PostCard({ post }) {
  return (
    <Link href={`/posts/${post.id}`}>
      <div className="group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 h-full border border-gray-100">

        <div className="h-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

        <div className="p-6">
          <h2 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-indigo-600 transition">
            {post.title}
          </h2>

          <p className="text-gray-600 line-clamp-3">
            {post.body}
          </p>

          <div className="flex flex-wrap gap-2 mt-5">
            {post.tags?.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-6 inline-block bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-5 py-2 rounded-xl">
            Read More →
          </div>
        </div>
      </div>
    </Link>
  );
}