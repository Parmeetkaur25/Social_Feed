import { Form } from "react-router-dom";

import "../styles/newpost.css";

function NewPost() {

    return (

        <div className="new-post">

            <h2>Create New Post</h2>

            <Form method="post">

                <input

                    type="text"

                    name="title"

                    placeholder="Post Title"

                    required

                />

                <textarea

                    name="body"

                    placeholder="What's on your mind?"

                    rows="5"

                    required

                />

                <button>

                    Publish Post

                </button>

            </Form>

        </div>

    );

}

export default NewPost;