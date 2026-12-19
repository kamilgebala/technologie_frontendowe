export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string[]; // kolejne akapity
  date: string; // ISO, np. 2025-03-14
  author: string;
  tags: string[];
};

const posts: Post[] = [
  {
    slug: "dlaczego-react",
    title: "Dlaczego React?",
    excerpt: "Komponenty, deklaratywność i ogromny ekosystem – krótkie wprowadzenie do biblioteki.",
    content: [
      "React pozwala budować interfejs z małych, wielokrotnego użytku komponentów. Zamiast ręcznie modyfikować DOM, opisujemy, jak UI ma wyglądać dla danego stanu.",
      "Model deklaratywny sprawia, że kod jest łatwiejszy do zrozumienia i testowania, a ekosystem bibliotek – od routingu po formularze – jest niezwykle bogaty.",
    ],
    date: "2025-03-14",
    author: "Anna Kowalska",
    tags: ["react", "podstawy"],
  },
  {
    slug: "app-router-w-pigulce",
    title: "App Router w pigułce",
    excerpt: "Jak foldery zamieniają się w adresy URL i czym są layouty zagnieżdżone.",
    content: [
      "W App Routerze struktura folderów w katalogu app odpowiada ścieżkom URL. Plik page.tsx udostępnia trasę publicznie, a layout.tsx opakowuje wszystkie trasy poniżej.",
      "Layouty zachowują stan podczas nawigacji i nie renderują się ponownie, co świetnie sprawdza się w menu, panelach bocznych czy odtwarzaczach.",
    ],
    date: "2025-03-21",
    author: "Bartosz Nowak",
    tags: ["nextjs", "routing"],
  },
  {
    slug: "server-components",
    title: "Server Components bez tajemnic",
    excerpt: "Komponenty, które wykonują się tylko na serwerze, i co to zmienia w pisaniu aplikacji.",
    content: [
      "Domyślnie każdy komponent w App Routerze jest Server Componentem. Jego kod nie trafia do przeglądarki, dzięki czemu może bezpiecznie korzystać z bazy danych czy sekretów.",
      "Interaktywność (stan, efekty, zdarzenia) wymaga dyrektywy use client. Dobrą praktyką jest trzymanie granicy client/server jak najniżej w drzewie.",
    ],
    date: "2025-04-02",
    author: "Anna Kowalska",
    tags: ["nextjs", "react"],
  },
  {
    slug: "typescript-w-praktyce",
    title: "TypeScript w praktyce",
    excerpt: "Typy propsów, unie dyskryminowane i kilka nawyków, które oszczędzają debugowania.",
    content: [
      "Typowanie propsów to najszybszy sposób na dokumentację komponentów. Edytor podpowie dostępne właściwości, a kompilator wyłapie literówki.",
      "Unie dyskryminowane świetnie modelują stany (loading, success, error) oraz akcje reducera, eliminując niemożliwe kombinacje.",
    ],
    date: "2025-04-10",
    author: "Celina Wiśniewska",
    tags: ["typescript", "podstawy"],
  },
  {
    slug: "optymalizacja-obrazow",
    title: "Optymalizacja obrazów z next/image",
    excerpt: "Automatyczne formaty, lazy loading i brak przesunięć układu.",
    content: [
      "Komponent Image generuje obrazy w nowoczesnych formatach i odpowiednich rozmiarach, ładuje je leniwie i rezerwuje miejsce, dzięki czemu strona nie skacze podczas ładowania.",
      "Dla obrazów zewnętrznych trzeba jawnie dodać domenę do konfiguracji remotePatterns.",
    ],
    date: "2025-04-18",
    author: "Bartosz Nowak",
    tags: ["nextjs", "wydajność"],
  },
  {
    slug: "seo-i-metadane",
    title: "SEO i metadane",
    excerpt: "Jak w Next.js ustawić tytuł, opis i Open Graph dla każdej podstrony.",
    content: [
      "Obiekt metadata oraz funkcja generateMetadata pozwalają zdefiniować tytuł i opis strony bez ręcznej edycji znacznika head.",
      "Szablon tytułu w layoucie głównym (title.template) zapewnia spójny format w całym serwisie.",
    ],
    date: "2025-04-25",
    author: "Celina Wiśniewska",
    tags: ["nextjs", "seo"],
  },
];

// Funkcje są asynchroniczne celowo – w Lab 6 zastąpimy je pobieraniem danych z zewnętrznego API,
// a komponenty korzystające z nich nie będą musiały się zmienić.
export async function getAllPosts(): Promise<Post[]> {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return posts.find((p) => p.slug === slug);
}

export async function getAllTags(): Promise<string[]> {
  return [...new Set(posts.flatMap((p) => p.tags))].sort();
}

export async function getPostsByTag(tag: string): Promise<Post[]> {
  return (await getAllPosts()).filter((p) => p.tags.includes(tag));
}

/** Adres okładki – stabilny obraz na podstawie sluga (serwis picsum.photos). */
export function getCoverUrl(slug: string): string {
  return `https://picsum.photos/seed/${slug}/800/400`;
}
