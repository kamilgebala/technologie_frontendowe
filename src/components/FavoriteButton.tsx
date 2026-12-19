"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "lab06-favorite-posts";

function readFavorites(): number[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((id): id is number => typeof id === "number") : [];
  } catch {
    return []; // uszkodzony wpis w localStorage – traktujemy jak brak ulubionych
  }
}

type Props = { postId: number };

export default function FavoriteButton({ postId }: Props) {
  // Pierwszy render musi być identyczny jak HTML z serwera (który nie zna localStorage) – stąd false
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    // Odczyt dopiero po hydratacji – w przeciwnym razie błąd niezgodności HTML (hydration mismatch)
    setIsFavorite(readFavorites().includes(postId));
  }, [postId]);

  function toggle() {
    const favorites = readFavorites();
    const next = favorites.includes(postId)
      ? favorites.filter((id) => id !== postId)
      : [...favorites, postId];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setIsFavorite(next.includes(postId));
  }

  return (
    <button type="button" className="btn" aria-pressed={isFavorite} onClick={toggle}>
      {isFavorite ? "★ W ulubionych" : "☆ Dodaj do ulubionych"}
    </button>
  );
}
