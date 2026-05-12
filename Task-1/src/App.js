import React, { useEffect, useRef, useState } from "react";

export default function TimerApp() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const intervalRef = useRef(null);

  // Handle timer start/stop
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    // Cleanup interval
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  // Play button
  const handlePlay = () => {
    setIsRunning(true);
  };

  // Pause button
  const handlePause = () => {
    setIsRunning(false);
  };

  // Stop button
  const handleStop = () => {
    setIsRunning(false);
    setTime(0);
  };

  return (
    <div style={styles.container}>
      <h1>Timer Application</h1>

      <div style={styles.timer}>{time}s</div>

      <div style={styles.buttonContainer}>
        <button onClick={handlePlay}>Play</button>
        <button onClick={handlePause}>Pause</button>
        <button onClick={handleStop}>Stop</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial",
    fontSize:"bold",
  },
  timer: {
    fontSize: "48px",
    margin: "20px 0",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },
};