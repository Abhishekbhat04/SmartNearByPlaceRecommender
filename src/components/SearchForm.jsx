import { useState } from "react";
import "./SearchForm.css";

function SearchForm() {
  const [mood, setMood] = useState("");
  const [budget, setBudget] = useState("");

  const moods = [
    { id: "work", label: "💻 Work" },
    { id: "date", label: "❤️ Date" },
    { id: "quick", label: "🍔 Quick Bite" },
    { id: "chill", label: "🌿 Chill" },
  ];

  const budgets = [
    { id: "low", label: "₹ Low" },
    { id: "medium", label: "₹₹ Medium" },
    { id: "high", label: "₹₹₹ High" },
  ];

  return (
    <div className="smart-search">
      <div className="filter-group">
        <p className="filter-title">What’s your mood?</p>
        <div className="chip-group">
          {moods.map((m) => (
            <button
              key={m.id}
              className={`chip ${mood === m.id ? "active" : ""}`}
              onClick={() => setMood(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <p className="filter-title">Your budget</p>
        <div className="chip-group">
          {budgets.map((b) => (
            <button
              key={b.id}
              className={`chip ${budget === b.id ? "active" : ""}`}
              onClick={() => setBudget(b.id)}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <button className="cta-btn" disabled={!mood || !budget}>
        Find Places ✨
      </button>
    </div>
  );
}

export default SearchForm;
