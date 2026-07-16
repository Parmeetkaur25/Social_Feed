export const fetchPosts = async ({ pageParam = 0}) => {
    const response = await fetch(
        `https://dummyjson.com/posts?limit=10&skip=${pageParam}`
    )

    if(!response.ok) {
        throw new Error("Failed to fetch posts")
    }

    return response.json()
};