import React, { useState } from "react";
import "./BreathingExercise.css";

function BreathingExercise() {
  const [isBreathing, setIsBreathing] = useState(false);

  const toggleBreathing = () => {
    setIsBreathing(!isBreathing);
  };

  return (
    <section>
      <h2>Breathing Exercise</h2>
      <p>Follow the circle: Inhale → Hold → Exhale</p>
      <div className={`circle ${isBreathing ? "animate" : ""}`}></div>
      <br />
      <button onClick={toggleBreathing}>
        {isBreathing ? "Stop" : "Start"}
      </button>
    </section>
  );
}

export default BreathingExercise;
