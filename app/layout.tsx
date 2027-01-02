import type { Metadata } from "next";
import { RootProvider } from "fumadocs-ui/provider/next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PyNest — Python backend architecture",
    template: "%s | PyNest",
  },
  description:
    "Guides and API reference for PyNest, a modular Python backend framework built on FastAPI.",
  openGraph: {
    title: "PyNest",
    description: "Structure Python backend applications with modules, dependency injection, and a clear request pipeline.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (

    <html lang="en" className="h-full antialiased" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col font-sans">
        <RootProvider
          theme={{
            defaultTheme: "system",
          }}
        >
          {children}
        </RootProvider>
      </body>
    </html>

  );
}
