"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useEffectEvent, useState } from "react";

/** Wyszukiwarka, której stan żyje w adresie URL (?q=) – filtrowanie wykonuje serwer. */
export default function PostSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlQ = searchParams.get("q") ?? "";

  const [value, setValue] = useState(urlQ);
  const [syncedQ, setSyncedQ] = useState(urlQ); // ostatnio widziana fraza z URL
  const [pushedQ, setPushedQ] = useState(urlQ); // ostatnia fraza, którą sami wpisaliśmy do URL

  // Adres zmienił się z zewnątrz („wyczyść filtry”, przycisk wstecz) – pole ma pokazać nową frazę.
  // Zmiany wywołane przez nas pomijamy, żeby nie nadpisać tego, co użytkownik zdążył dopisać.
  if (urlQ !== syncedQ) {
    setSyncedQ(urlQ);
    if (urlQ !== pushedQ) {
      setValue(urlQ);
      setPushedQ(urlQ);
    }
  }

  // Funkcja wywoływana z efektu, ale zawsze z aktualnymi searchParams – bez dopisywania ich do zależności
  const updateUrl = useEffectEvent((q: string) => {
    if (q === urlQ) return; // nic się nie zmieniło – bez zbędnej nawigacji

    const params = new URLSearchParams(searchParams); // zachowujemy pozostałe parametry, np. author
    if (q) params.set("q", q);
    else params.delete("q");
    params.delete("page"); // nowa fraza = inne wyniki, wracamy na pierwszą stronę

    setPushedQ(q);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  });

  useEffect(() => {
    // Debounce: adres aktualizujemy dopiero 300 ms po ostatniej zmianie w polu
    const timeout = setTimeout(() => updateUrl(value.trim()), 300);
    return () => clearTimeout(timeout); // kolejna zmiana przed upływem 300 ms anuluje poprzednią
  }, [value]);

  return (
    <label style={{ marginBottom: 20 }}>
      Szukaj w tytule i treści
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="np. qui"
        autoComplete="off"
      />
    </label>
  );
}

/** Fallback na czas, zanim useSearchParams będzie dostępne (np. przy prerenderingu). */
export function PostSearchFallback() {
  return (
    <label style={{ marginBottom: 20 }}>
      Szukaj w tytule i treści
      <input type="search" disabled placeholder="np. qui" />
    </label>
  );
}
