import type { Metadata } from "next";
import { ButtonLinks } from "@/components/ui/ButtonLinks";
import { sans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 — Владимир Ванков / Vladimir Vankov",
};

/** The 404 for both languages: an unknown URL has no locale layout to render in. */
export default function GlobalNotFound() {
  return (
    <html lang="bg" className={`${sans.variable} h-full`}>
      <body className="flex min-h-full flex-col items-center justify-center gap-8 px-5 text-center">
        <div>
          <h1 className="text-3xl">Страницата не е намерена</h1>
          <p lang="en" className="mt-3 text-ink/70">
            Page not found
          </p>
        </div>
        <ButtonLinks
          links={[
            { label: "Начало", href: "/" },
            { label: "Home", href: "/en" },
          ]}
        />
      </body>
    </html>
  );
}
