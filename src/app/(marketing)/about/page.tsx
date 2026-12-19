import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "O nas",
  description: "Kim jesteśmy i o czym piszemy na Blogowniku.",
};

export default function AboutPage() {
  return (
    <>
      <h1>O nas</h1>
      <p>
        Blogownik to blog o frontendzie. Piszemy o React, Next.js i TypeScript – od podstaw po
        techniki, które przydają się w codziennej pracy.
      </p>
      <p>
        Stawiamy na krótkie, konkretne wpisy z przykładami, które można od razu wypróbować we
        własnym projekcie.
      </p>
    </>
  );
}
