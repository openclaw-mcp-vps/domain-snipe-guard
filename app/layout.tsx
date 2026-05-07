import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Domain Snipe Guard – Protect Domains from Front-Running",
  description: "Monitor domain searches across registrars and get alerted when your searched domains get registered by others. Stop front-running before it happens."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="287c7c0a-3d1e-45ca-a704-7cbd557dd21f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
