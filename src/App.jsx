import React, { useEffect, useState } from "react";
import AddCardForm from "./components/AddCardForm";
import FlashcardList from "./components/FlashcardList";
import QuizMode from "./components/QuizMode";
import "./styles/App.css";

const STORAGE_KEY = "flashcard_app_v2";

export default function App(){
  const [cards, setCards] = useState([]);
  const [categories, setCategories] = useState(["DSA","Vocab","Formulas"]);
  const [activeCategory, setActiveCategory] = useState("DSA");
  const [editing, setEditing] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [search, setSearch] = useState("");

  // load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.cards) setCards(parsed.cards);
        if (parsed.categories) setCategories(parsed.categories);
      }
    } catch (e) { console.warn(e) }
  }, []);

  // persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cards, categories }));
  }, [cards, categories]);

  function addCard(payload){
    const card = { id: `c_${Date.now().toString(36)}`, ...payload, createdAt: Date.now() };
    setCards(prev => [card, ...prev]);
  }
  function updateCard(updated){
    setCards(prev => prev.map(c => c.id === updated.id ? updated : c));
    setEditing(null);
  }
  function deleteCard(id){
    if (!confirm("Delete this card?")) return;
    setCards(prev => prev.filter(c => c.id !== id));
  }
  function addCategory(name){
    if (!name) return;
    if (!categories.includes(name)) setCategories(prev => [name, ...prev]);
  }

  function exportJSON(){
    const blob = new Blob([JSON.stringify({ cards, categories }, null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'flashcards.json'; a.click();
    URL.revokeObjectURL(url);
  }

  function importJSON(file){
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (Array.isArray(data.cards)) setCards(data.cards);
        if (Array.isArray(data.categories)) setCategories(data.categories);
      } catch (err) {
        alert("Invalid JSON file.");
      }
    };
    reader.readAsText(file);
  }

  const filtered = cards.filter(c => {
    const matchesCategory = activeCategory === "All" ? true : c.category === activeCategory;
    const matchesSearch = search.trim() === "" ? true : (c.question + " " + c.answer).toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1 className="title">Flashcard App</h1>
          <div className="subtitle">Create, flip, quiz — export/import for backups</div>
        </div>

        <div className="controls">
          <input className="search" placeholder="Search cards..." value={search} onChange={e=>setSearch(e.target.value)} />
          <button className="btn" onClick={()=>{ setShowQuiz(s=>!s); }}>{showQuiz ? "Back" : "Quiz Mode"}</button>
          <button className="btn secondary" onClick={exportJSON}>Export</button>
          <label className="btn secondary file-label">
            Import
            <input type="file" accept="application/json" onChange={e=>e.target.files[0] && importJSON(e.target.files[0])} />
          </label>
        </div>
      </header>

      <main className="main">
        <aside className="left">
          <div className="tabs">
            <button className={activeCategory==="All" ? "tab active":"tab"} onClick={()=>setActiveCategory("All")}>All</button>
            {categories.map(c => (
              <button key={c} className={activeCategory===c ? "tab active":"tab"} onClick={()=>setActiveCategory(c)}>{c}</button>
            ))}
          </div>

          <div className="add-cat">
            <AddCategoryInput onAdd={addCategory} />
          </div>

          <div className="form-panel">
            <AddCardForm
              categories={categories}
              onAdd={addCard}
              editing={editing}
              onUpdate={updateCard}
              onCancel={()=>setEditing(null)}
            />
          </div>
        </aside>

        <section className="right">
          { showQuiz ? (
              <QuizMode cards={filtered} />
            ) : (
              <>
                <div className="list-header">
                  <div>Cards — {activeCategory}</div>
                  <div className="list-count">{filtered.length} cards</div>
                </div>

                <FlashcardList cards={filtered} onDelete={deleteCard} onEdit={(c)=>setEditing(c)} />
              </>
            )
          }
        </section>
      </main>
    </div>
  );
}

/* small helper component located here for convenience */
function AddCategoryInput({ onAdd }){
  const [val, setVal] = useState("");
  return (
    <div style={{marginTop:12, display:'flex', gap:8}}>
      <input className="input" placeholder="New category" value={val} onChange={e=>setVal(e.target.value)} />
      <button className="btn" onClick={()=>{ if (val.trim()){ onAdd(val.trim()); setVal(""); }}}>Add</button>
    </div>
  );
}
<button
  className="delete-btn"
  onClick={(e) => {
    e.stopPropagation(); // prevents flipping
    deleteCard(index);   // your delete function
  }}
>
  ✕
</button>
