import "@fontsource-variable/manrope/index.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";
import "./dive.css";
export const metadata = {
  title: "Ayush Kumar · Software Engineer",
  description:
    "Django services and customer-facing products at Rupeeflo. Selected engineering projects and experience.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
