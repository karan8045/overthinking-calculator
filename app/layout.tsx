import "@fontsource-variable/dm-sans/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/space-mono/latin-700.css";
import "./globals.css";
const base = process.env.NEXT_PUBLIC_BASE_PATH;
export const metadata = {
  title: "Overthinking Calculator",
  description:
    "Correct answers. Questionable coping skills. Give a calculator with ten personalities something to overthink.",
  manifest: base + "/manifest.webmanifest",
  icons: { icon: base + "/icon-192.png", apple: base + "/icon-192.png" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
