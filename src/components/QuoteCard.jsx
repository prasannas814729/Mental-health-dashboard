import React, { useState, useEffect } from "react";

const quotes = [
  "Believe you can and you're halfway there.",
  "Every day is a second chance.",
  "Start where you are. Use what you have. Do what you can.",
  "Positivity always wins.",
  "Happiness depends upon ourselves.",
  "Breathe. Relax. You got this."
];

function QuoteCard() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  const newQuote = () => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  };

  return (
    <section>
      <h2>Motivational Quote</h2>
      <p>"{quote}"</p>
      <button onClick={newQuote}>New Quote</button>
    </section>
  );
}

export default QuoteCard;
