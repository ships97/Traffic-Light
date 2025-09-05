import React, { useState, useEffect, useRef } from "react";

type LightColor = "#66ff00" | "red" | "yellow";

const LIGHT_SEQUENCE: { color: LightColor; duration: number }[] = [
  { color: "#66ff00", duration: 120 },
  { color: "red", duration: 30 },
  { color: "yellow", duration: 10 },
];

const TrafficLight: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Handle automatic cycling
  useEffect(() => {
    timerRef.current && clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % LIGHT_SEQUENCE.length);
    }, LIGHT_SEQUENCE[current].duration * 1000);

    return () => {
      timerRef.current && clearTimeout(timerRef.current);
    };
  }, [current]);

  // Manual change handler (resets timer)
  const handleChange = () => {
    timerRef.current && clearTimeout(timerRef.current);
    setCurrent((prev) => (prev + 1) % LIGHT_SEQUENCE.length);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <div style={{ display: "inline-block", padding: 20, background: "#222", borderRadius: 20 }}>
        <div
          style={{
            width: 60,
            height: 60,
            margin: "10px auto",
            borderRadius: "50%",
            background: LIGHT_SEQUENCE[current].color === "red" ? "red" : "#440000",
            boxShadow: LIGHT_SEQUENCE[current].color === "red" ? "0 0 20px red" : undefined,
            transition: "background 0.3s"
          }}
        />
        <div
          style={{
            width: 60,
            height: 60,
            margin: "10px auto",
            borderRadius: "50%",
            background: LIGHT_SEQUENCE[current].color === "yellow" ? "yellow" : "#444400",
            boxShadow: LIGHT_SEQUENCE[current].color === "yellow" ? "0 0 20px yellow" : undefined,
            transition: "background 0.3s"
          }}
        />
        <div
          style={{
            width: 60,
            height: 60,
            margin: "10px auto",
            borderRadius: "50%",
            background: LIGHT_SEQUENCE[current].color === "#66ff00" ? "#66ff00" : "#004400",
            boxShadow: LIGHT_SEQUENCE[current].color === "#66ff00" ? "0 0 20px #66ff00" : undefined,
            transition: "background 0.3s"
          }}
        />
      </div>
      <br />
      <button onClick={handleChange} style={{ marginTop: 20, padding: "10px 30px", fontSize: 16, cursor: 'pointer' }}>
        Change Light
      </button>
    </div>
  );
};

export default TrafficLight;