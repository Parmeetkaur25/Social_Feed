import { useEffect, useRef } from "react";
import "../styles/modal.css";

function Modal({ onClose }) {
  const inputRef = useRef(null);

  // Auto focus input
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // Close modal on Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  return (
    <div className="modal-overlay">

      <div className="modal">

        <h2>Reply</h2>

        <input
          ref={inputRef}
          type="text"
          placeholder="Write your reply..."
        />

        <div className="modal-buttons">

          <button className="send-btn">
            Send
          </button>

          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

        </div>

      </div>

    </div>
  );
}

export default Modal;