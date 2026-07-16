export const likePost = async (postId) => {
  const response = await fetch(
    "https://dummyjson.com/posts/add",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        postId,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Unable to like post");
  }

  return response.json();
};