import type { Metadata } from "next";
import { Suspense } from "react";
import { PostGridSkeleton } from "@/components/PostGrid";
import PostResults from "@/components/PostResults";
import PostSearch, { PostSearchFallback } from "@/components/PostSearch";

export const metadata: Metadata = {
  title: "Wpisy",
};

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

/** Parametr może wystąpić w URL wielokrotnie (?q=a&q=b) – bierzemy pierwszą wartość. */
function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

export default async function PostsPage({ searchParams }: Props) {
  // searchParams to Promise; jego użycie sprawia, że strona renderuje się dynamicznie (ƒ)
  const params = await searchParams;
  const author = Number(first(params.author)) || null;
  const q = first(params.q).trim();
  const pageNumber = Number(first(params.page));
  const page = Number.isInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;

  return (
    <>
      <h1>Wpisy</h1>
      {/* useSearchParams w komponencie klienckim wymaga granicy Suspense */}
      <Suspense fallback={<PostSearchFallback />}>
        <PostSearch />
      </Suspense>
      {/* key zależny od filtrów resetuje granicę Suspense – po zmianie filtra znów widać szkielet */}
      <Suspense key={`${author ?? ""}|${q}|${page}`} fallback={<PostGridSkeleton />}>
        <PostResults author={author} q={q} page={page} />
      </Suspense>
    </>
  );
}
