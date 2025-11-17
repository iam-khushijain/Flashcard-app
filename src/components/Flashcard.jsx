import React, { useState } from "react";
import "./Flashcard.css";

export default function Flashcard({ card, onDelete }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flashcard" onClick={() => setFlipped(f => !f)}>
      {/* DELETE BUTTON */}
      <button
        className="delete-btn"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(card.id);
        }}
      >
        ×
      </button>

      <div className={`card-inner ${flipped ? "flipped" : ""}`}>
        {/* FRONT SIDE */}
        <div className="card-face front">
          <div className="q">{card.question}</div>
          <div className="meta">{card.category}</div>
        </div>

        {/* BACK SIDE */}
        <div className="card-face back">
          <div className="a">{card.answer}</div>
        </div>
      </div>
    </div>
  );
}
