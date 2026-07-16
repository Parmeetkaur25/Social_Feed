import { memo, useState } from "react";

import Modal from "./Modal";

import "../styles/post.css";

function Post({
  post,
  onLike,
  onReply,
}) {

  const [showModal, setShowModal] = useState(false);

  return (

    <>

      <div className="post-card">

        <h3>{post.title}</h3>

        <p>{post.body}</p>

        <div className="post-footer">

          <div className="post-stats">

            <span>
              👍 {post.reactions.likes}
            </span>

            <span>
              👁 {post.views}
            </span>

          </div>

          <div className="post-actions">

            <button
              className="like-btn"
              onClick={() => onLike(post.id)}
            >
              ❤️ Like
            </button>

            <button
              className="reply-btn"
              onClick={() => {
                onReply(post.id);
                setShowModal(true);
              }}
            >
              💬 Reply
            </button>

          </div>

        </div>

      </div>

      {showModal && (

        <Modal
          onClose={() => setShowModal(false)}
        />

      )}

    </>

  );
}

export default memo(Post);