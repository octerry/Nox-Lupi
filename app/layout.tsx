import type { Metadata } from "next";
import "./globals.css";
import { ViewTransitions } from "next-view-transitions";

export const metadata: Metadata = {
  title: "Nox Lupi",
  description: "Jeu web Loup-garou",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ViewTransitions>
      <html lang="fr">
        <body>
          <div className="full-screen">
            {children}
          </div>
        </body>
      </html>
    </ViewTransitions>
  );
}
