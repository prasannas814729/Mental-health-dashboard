import React, { useState, useEffect } from "react";

function WorkingTime() {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("Focus"); // "Work" or "Break"

  useEffect(() => {
    let timer;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      alert(`${mode} session ended!`);
      if (mode === "Focus") {
        setMode("Break");
        setTimeLeft(5 * 60); // 5 min break
      } else {
        setMode("Focus");
        setTimeLeft(25 * 60);
      }
      setIsRunning(false);
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft, mode]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <section>
      <h2>Working time ({mode})</h2>
      <h3>{formatTime(timeLeft)}</h3>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "Pause" : "Start"}
      </button>
      <button onClick={() => {
        setIsRunning(false);
        setMode("Focus");
        setTimeLeft(25 * 60);
      }}>
        Reset
      </button>
    </section>
  );
}

export default WorkingTime;
