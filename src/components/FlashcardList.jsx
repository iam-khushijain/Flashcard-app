import React from "react";
import Flashcard from "./Flashcard";

export default function FlashcardList({ cards = [], onDelete, onEdit }) {
  if (!cards || cards.length === 0)
    return <div className="empty">No cards — add some using the form.</div>;

  return (
    <div className="cards-grid">
      {cards.map(c => (
        <Flashcard
          key={c.id}
          card={c}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
