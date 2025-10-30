"use client";

import { useEffect, useState } from "react";

export default function ThemeBuilderDemo() {
  const [theme, setTheme] = useState({
    primary: "#0070f3",
    background: "#ffffff",
    text: "#000000",
  });

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--color-primary", theme.primary);
    root.style.setProperty("--color-background", theme.background);
    root.style.setProperty("--color-text", theme.text);
  }, [theme]);

  return (
    <div
      style={{
        background: "var(--color-background)",
        color: "var(--color-text)",
        minHeight: "100vh",
        padding: "2rem",
        transition: "all 0.3s ease",
      }}
    >
      <h1 style={{ color: "var(--color-primary)" }}>Theme Builder Proof</h1>
      <p>Change the colors below.</p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          marginTop: "2rem",
          maxWidth: "300px",
        }}
      >
        <label>
          Primary Color:
          <input
            type="color"
            value={theme.primary}
            onChange={(e) =>
              setTheme((t) => ({ ...t, primary: e.target.value }))
            }
          />
        </label>

        <label>
          Background:
          <input
            type="color"
            value={theme.background}
            onChange={(e) =>
              setTheme((t) => ({ ...t, background: e.target.value }))
            }
          />
        </label>

        <label>
          Text:
          <input
            type="color"
            value={theme.text}
            onChange={(e) => setTheme((t) => ({ ...t, text: e.target.value }))}
          />
        </label>
      </div>

      <div
        style={{
          marginTop: "3rem",
          padding: "1.5rem",
          background: "var(--color-primary)",
          color: "var(--color-background)",
          transition: "background 0.3s ease",
        }}
      >
        <h2>Live Preview Component</h2>
        <p>
          This box hsould update with <code>var(--color-primary)</code>.
        </p>
      </div>
    </div>
  );
}
