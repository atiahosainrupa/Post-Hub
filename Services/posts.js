const BASE_URL = "https://dummyjson.com";

export async function getPosts() {
  const res = await fetch(`${BASE_URL}/posts`);

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

export async function getSinglePost(id) {
  const res = await fetch(`${BASE_URL}/posts/${id}`, {
    next: {
      revalidate: 60,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch post");
  }

  return res.json();
}

export async function getComments(id) {
  const res = await fetch(`${BASE_URL}/posts/${id}/comments`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch comments");
  }

  return res.json();
}