// Pomocnik do ćwiczeń ze streamingiem (Suspense) – sztucznie opóźnia odpowiedzi z API.
// Opóźnienie włączasz zmienną środowiskową, np.:  DEMO_DELAY_MS=1500 npm run dev
// (PowerShell:  $env:DEMO_DELAY_MS=1500; npm run dev). Bez zmiennej opóźnienia nie ma.
const DEMO_DELAY_MS = Number(process.env.DEMO_DELAY_MS ?? 0);

export async function demoDelay(): Promise<void> {
  if (DEMO_DELAY_MS > 0) await new Promise((resolve) => setTimeout(resolve, DEMO_DELAY_MS));
}
