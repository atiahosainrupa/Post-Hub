import PostGrid from "../components/postGrid";

// fetch-এ যেহেতু revalidate দিয়েছি, তাই এখানে আলাদা করে দেওয়ার প্রয়োজন নেই
async function getPosts() {
  const res = await fetch("https://dummyjson.com/posts", {
    next: {
      revalidate: 3600, // ১ ঘণ্টা পর পর আপডেট হবে
    },
  });

  const data = await res.json();
  return data.posts;
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white">
        <div className="max-w-6xl mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-5">
            Discover Amazing Posts
          </h1>

          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Explore inspiring stories, technology articles, ideas and
            interesting content from around the world.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-4xl font-bold text-center mb-10">
          Latest Posts
        </h2>

        <PostGrid posts={posts} />
      </section>
    </>
  );
}