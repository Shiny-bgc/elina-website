"use client";

import { useEffect, useRef, type ChangeEvent } from "react";

const themes = ["light", "steel", "wireframe"] as const;
type Theme = (typeof themes)[number];
const storageKey = "elina-site-theme";

function isTheme(value: string | null): value is Theme {
  return themes.some((theme) => theme === value);
}

export default function ThemeSwitcher() {
  const selectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(storageKey);
    const theme: Theme = isTheme(savedTheme) ? savedTheme : "light";
    document.body.dataset.theme = theme;
    if (selectRef.current) selectRef.current.value = theme;
  }, []);

  function applyTheme(event: ChangeEvent<HTMLSelectElement>) {
    const theme = event.currentTarget.value as Theme;
    document.body.dataset.theme = theme;
    window.localStorage.setItem(storageKey, theme);
  }

  return (
    <label className="theme-picker">
      <span className="theme-picker-label">Theme</span>
      <select ref={selectRef} defaultValue="light" onChange={applyTheme} aria-label="Choose website theme">
        <option value="light">Light</option>
        <option value="steel">Dark steel</option>
        <option value="wireframe">Blueprint</option>
      </select>
    </label>
  );
}