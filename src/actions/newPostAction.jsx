import { queryClient } from "../query/queryClient";

export async function newPostAction({ request }) {

    const formData = await request.formData();

    const title = formData.get("title");

    const body = formData.get("body");

    const response = await fetch(

        "https://dummyjson.com/posts/add",

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                title,

                body,

                userId: 1

            })

        }

    );

    if (!response.ok) {

        throw new Error("Unable to create post");

    }

    queryClient.invalidateQueries({

        queryKey: ["posts"]

    });

    return null;

}