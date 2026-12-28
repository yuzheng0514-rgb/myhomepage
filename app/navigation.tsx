"use client";

import { useEffect, useState } from "react";
import { LuMoon, LuSun } from "react-icons/lu";

const sections = [
  ["about", "About"],
  ["publications", "Publications"],
  ["news", "News"],
  ["photos", "Life in Photos"],
];

function toggleTheme() {
  const root = document.documentElement;
  const dark = getComputedStyle(root).colorScheme === "dark";
  root.dataset.theme = dark ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {
    // The current page still switches themes when storage is blocked.
  }
}

export function Navigation() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id)!);

    function updateActive() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const hash = location.hash.slice(1);
      const chosen = targets.find((section) => section.id === hash);
      // On a short page several anchors may share the same final scroll position.
      if (atEnd) {
        const fallback = window.scrollY > 1 ? "photos" : "about";
        setActive(chosen && chosen.getBoundingClientRect().top >= 60 ? hash : fallback);
        return;
      }
      const current = targets.filter((section) => section.getBoundingClientRect().top <= 115);
      setActive(current.at(-1)?.id ?? "about");
    }

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("hashchange", updateActive);
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("hashchange", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <header className="navbar">
      <nav className="wrap" aria-label="Main navigation">
        <a className="signature" href="#about">Yuzheng Dong</a>
        {sections.map(([id, label]) => (
          <a className="nav-item" key={id} href={`#${id}`}
            aria-current={id === active ? "location" : undefined}>{label}</a>
        ))}
        <button type="button" onClick={toggleTheme} className="theme-toggle" aria-label="Toggle color theme">
          <LuSun aria-hidden="true" className="day" />
          <LuMoon aria-hidden="true" className="night" />
        </button>
      </nav>
    </header>
  );
}
