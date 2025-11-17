import React, { useEffect, useState } from "react";

export default function AddCardForm({ categories = [], onAdd, editing, onUpdate, onCancel }){
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [category, setCategory] = useState(categories[0] || "General");

  useEffect(()=>{
    if (editing){
      setQuestion(editing.question || "");
      setAnswer(editing.answer || "");
      setCategory(editing.category || (categories[0] || "General"));
    } else {
      setQuestion(""); setAnswer(""); setCategory(categories[0] || "General");
    }
  }, [editing, categories]);

  function submit(e){
    e?.preventDefault();
    if (!question.trim() || !answer.trim()) { alert("Add both question and answer"); return; }
    const payload = { question: question.trim(), answer: answer.trim(), category };
    if (editing) onUpdate({ ...editing, ...payload });
    else onAdd(payload);
    setQuestion(""); setAnswer("");
  }

  return (
    <form onSubmit={submit} style={{display:'flex',flexDirection:'column',gap:8}}>
      <input className="input" placeholder="Question (front)" value={question} onChange={e=>setQuestion(e.target.value)} />
      <input className="input" placeholder="Answer (back)" value={answer} onChange={e=>setAnswer(e.target.value)} />
      <select className="input" value={category} onChange={e=>setCategory(e.target.value)}>
        {categories.map(c=> <option key={c} value={c}>{c}</option>)}
      </select>

      <div style={{display:'flex',gap:8}}>
        <button className="btn" type="submit">{editing ? "Update" : "Add Card"}</button>
        { editing ? <button type="button" className="btn secondary" onClick={onCancel}>Cancel</button> : null }
      </div>
    </form>
  );
}
