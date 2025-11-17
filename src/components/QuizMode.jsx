import React, { useState } from "react";

/* simple quiz mode: random order, show question, reveal answer, next, track score */
export default function QuizMode({ cards = [] }){
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);

  if (!cards || cards.length === 0) return <div className="empty">No cards for quiz (select category or add some).</div>;

  const card = cards[index];

  function next(correct){
    if (correct) setScore(s => s + 1);
    setShowAnswer(false);
    if (index + 1 < cards.length) setIndex(i => i + 1);
    else alert(`Quiz finished. Score: ${score + (correct ? 1 : 0)} / ${cards.length}`);
  }

  return (
    <div style={{padding:12}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
        <div>Quiz — {index+1}/{cards.length}</div>
        <div>Score: {score}</div>
      </div>

      <div style={{background:'white',padding:20,borderRadius:10,boxShadow:'0 8px 20px rgba(0,0,0,0.06)'}}>
        <div style={{fontWeight:700,fontSize:18,marginBottom:12}}>{card.question}</div>

        { showAnswer ? (
          <div style={{marginBottom:12}}><strong>Answer:</strong> {card.answer}</div>
        ) : (
          <div style={{marginBottom:12,color:'#6b7280'}}>Click Reveal to show answer</div>
        )}

        {!showAnswer ? (
          <button className="btn" onClick={()=>setShowAnswer(true)}>Reveal</button>
        ) : (
          <div style={{display:'flex',gap:8}}>
            <button className="btn" onClick={()=>next(true)}>I got it</button>
            <button className="btn secondary" onClick={()=>next(false)}>I missed</button>
          </div>
        )}
      </div>
    </div>
  );
}
