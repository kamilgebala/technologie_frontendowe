# Lab 6 – notatki i odpowiedzi

## Zadanie 3 – tabela tras (`npm run build`)

```
┌ ○ /                          1h      1y
├ ○ /_not-found
├ ○ /about
├ ƒ /posts
├   /posts/[id]
│ ├ ● /posts/1                 1m      1y
│ ├ ● /posts/2                 1m      1y
│ ├ ● /posts/3                 1m      1y
│ └ ● [+9 more paths]
├ ○ /robots.txt
└ ○ /sitemap.xml               1h      1y
```

- **●** – `/posts/1` … `/posts/12` (z `generateStaticParams`).
- **ƒ** – `/posts`, bo odczytuje `searchParams` (wartość znana dopiero w żądaniu).
- **○** – `/`, `/about`, `robots.txt`, `sitemap.xml`.
- `/posts/50` – nie było go w buildzie, ale `dynamicParams` domyślnie ma wartość `true`, więc strona renderuje się przy pierwszym żądaniu i trafia do bufora (kolejne żądania: `x-nextjs-cache: HIT`).
- `/posts/999` – również renderowany na żądanie, ale API zwraca 404 → `notFound()` → kod HTTP **404** (działa, bo usunęliśmy `loading.tsx`).
- Wpisy mają rewalidację **1m**, a nie 1h – strona przyjmuje najkrótszy `revalidate` spośród swoich zapytań (komentarze: 60 s).

## Zadanie 5b – dlaczego `localStorage` w `useEffect`?

HTML komponentu klienckiego jest najpierw renderowany na serwerze, gdzie `localStorage` nie istnieje – serwer zawsze wyrenderuje stan `false` („☆ Dodaj do ulubionych”). Gdyby inicjalizator `useState` czytał `localStorage`, pierwszy render w przeglądarce dałby inny wynik niż HTML z serwera i React zgłosiłby błąd hydratacji. `useEffect` wykonuje się dopiero po hydratacji, więc pierwszy render jest zgodny z serwerem, a prawdziwa wartość ustawia się chwilę później.

## Zadanie 6 – eksperyment z cache

Po zmianie `revalidate` w `getComments` na `0` trasa `/posts/[id]` zmieniła się z **●** (12 stron SSG, rewalidacja 1m) na **ƒ** – jedno zapytanie bez bufora wystarczy, żeby cała strona renderowała się przy każdym żądaniu.

**Notatka:** Statyczność dała gotowy HTML z bufora – natychmiastową odpowiedź, brak zapytań do API przy każdym wejściu i odporność na chwilową awarię API, kosztem danych nieświeżych maksymalnie o czas `revalidate`. Dynamiczność daje zawsze aktualne dane i dostęp do informacji z żądania (`searchParams`, `cookies()`), ale każde wejście czeka na serwer i API. `no-store` wybrałbym dla danych, które muszą być aktualne co do sekundy lub zależą od użytkownika – koszyk, saldo konta, stan magazynu, panel zalogowanego użytkownika. Dla treści typu blog (wpisy, komentarze) lepsza jest rewalidacja czasowa.
