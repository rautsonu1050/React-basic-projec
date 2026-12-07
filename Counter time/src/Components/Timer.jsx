
import { useState, useEffect } from "react";
import "./Timer.css";

const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = () => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="timer-container">
      <h1>React Timer</h1>

      <div className="timer-display">
        {formatTime()}
      </div>

      <div className="timer-buttons">
        <button className="start-btn" onClick={() => setIsRunning(true)}>
          Start
        </button>

        <button className="pause-btn" onClick={() => setIsRunning(false)}>
          Pause
        </button>

        <button className="reset-btn" onClick={() => {
          setIsRunning(false);
          setSeconds(0);
        }}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default Timer;
