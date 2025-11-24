import React, { useEffect, useState } from "react";
import { getFocusModeStatus } from "../api/api";
import { subscribeUnlock } from "../websocket";
import "../App.css";
import "../styles/screens.css";

const FocusMode = () => {
  const [locked, setLocked] = useState(true);
  const [isFocused, setIsFocused] = useState(true);
  const [cheatCount, setCheatCount] = useState(0);

  // Initial backend check and websocket subscription
  useEffect(() => {
    getFocusModeStatus().then(res => setLocked(res.data.locked));

    const unsubscribe = subscribeUnlock((data) => {
      if (data.screen === "focus-mode") setLocked(false);
    });

    return () => unsubscribe && unsubscribe();
  }, []);

  // Cheat detection (tab switching)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsFocused(false);
        setCheatCount(prev => prev + 1);
        alert(`You switched tabs! Focus mode is active. Cheat count: ${cheatCount + 1}`);
        // Optional: Call API to log cheating event
      } else {
        setIsFocused(true);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [cheatCount]);

  return (
    <div className={`container focus-mode ${locked ? "locked" : "unlocked"}`}>
      <h2>Focus Mode</h2>
      {locked ? (
        <p className="locked">🔒 Screen is locked. Waiting for mentor...</p>
      ) : (
        <p className="unlocked">🔓 Screen unlocked! You may continue.</p>
      )}

      {!isFocused && <span className="cheat-badge">Cheat Count: {cheatCount}</span>}
    </div>
  );
};

export default FocusMode;
