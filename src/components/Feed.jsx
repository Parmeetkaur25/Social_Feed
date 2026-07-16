import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { useCallback } from "react";

import { fetchPosts } from "../api/postApi";
import { likePost } from "../api/likePost";

import Post from "./Post";

import "../styles/feed.css";

function Feed() {
  const queryClient = useQueryClient();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    initialPageParam: 0,

    getNextPageParam: (lastPage, pages) => {
      const nextSkip = pages.length * 10;

      return nextSkip >= lastPage.total
        ? undefined
        : nextSkip;
    },
  });

  const mutation = useMutation({
    mutationFn: likePost,

    onMutate: async (postId) => {
      await queryClient.cancelQueries({
        queryKey: ["posts"],
      });

      const previousPosts = queryClient.getQueryData(["posts"]);

      queryClient.setQueryData(["posts"], (oldData) => {
        if (!oldData) return oldData;

        return {
          ...oldData,

          pages: oldData.pages.map((page) => ({
            ...page,

            posts: page.posts.map((post) =>
              post.id === postId
                ? {
                    ...post,

                    reactions: {
                      ...post.reactions,
                      likes: post.reactions.likes + 1,
                    },
                  }
                : post
            ),
          })),
        };
      });

      return { previousPosts };
    },

    onError: (err, variables, context) => {
      if (context?.previousPosts) {
        queryClient.setQueryData(
          ["posts"],
          context.previousPosts
        );
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });
    },
  });

  // Memoized Like Handler
  const handleLike = useCallback(
    (id) => {
      mutation.mutate(id);
    },
    [mutation]
  );

  // Memoized Reply Handler
  const handleReply = useCallback((id) => {
    console.log("Reply clicked:", id);
  }, []);

  if (isLoading) {
    return <h2>Loading Posts...</h2>;
  }

  if (isError) {
    return <h2>Something went wrong.</h2>;
  }

  return (
    <div className="feed-container">
      {data.pages.map((page) =>
        page.posts.map((post) => (
          <Post
            key={post.id}
            post={post}
            onLike={handleLike}
            onReply={handleReply}
          />
        ))
      )}

      {hasNextPage && (
        <button
          className="load-btn"
          onClick={fetchNextPage}
        >
          {isFetchingNextPage
            ? "Loading..."
            : "Load More"}
        </button>
      )}
    </div>
  );
}

export default Feed;