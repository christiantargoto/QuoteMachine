// App.js
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// Exemple de tableau de citations
const quotes = [
  { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
  { text: "It's not whether you get knocked down, it's whether you get up.", author: "Vince Lombardi" },
  { text: "If you are working on something exciting, it will keep you motivated.", author: "Unknown" },
  { text: "Success is not in what you have, but who you are.", author: "Bo Bennett" },
];

const App = () => {
  const [quote, setQuote] = useState({ text: "", author: "" });

  // Fonction pour choisir une citation aléatoire
  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
  };

  // Charger une citation au premier rendu
  useEffect(() => {
    setQuote(getRandomQuote());
  }, []);

  // Gestion du clic sur "Nouvelle citation"
  const handleNewQuote = () => {
    setQuote(getRandomQuote());
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div id="quote-box" className="p-4 border rounded shadow bg-light text-center" style={{ maxWidth: "600px" }}>
        <p id="text" className="fs-4">"{quote.text}"</p>
        <p id="author" className="fw-bold">- {quote.author}</p>
        <div className="d-flex justify-content-between mt-3">
          <a
            id="tweet-quote"
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`"${quote.text}" - ${quote.author}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-info"
          >
            Tweet
          </a>
          <button id="new-quote" onClick={handleNewQuote} className="btn btn-primary">
            Nouvelle citation
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
