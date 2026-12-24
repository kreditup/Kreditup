import "./globals.css";

export const metadata = {
  title: "KREDITUP",
  description: "KREDITUP account management",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
