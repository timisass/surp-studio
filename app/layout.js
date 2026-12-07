import "./globals.css";

export const metadata = {
  title: "SURP Studio — Brands that refuse to blend in",
  description: "An independent creative studio building distinctive brands and digital experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
