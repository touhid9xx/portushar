// app/layout.tsx
import "./globals.css";
import { Providers } from "./providers";
import ThemeWrapper from "./ThemeWrapper";

// Optional: You can add metadata here if needed
// export const metadata = {
//   title: 'My Glassmorphism Portfolio',
//   description: 'A modern portfolio built with Next.js 16 and Tailwind CSS',
// };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The required <html> tag
    <html lang="en">
      <head>
        <link href="fonts.googleapis.com" rel="stylesheet" />
      </head>

      <body>
        <Providers>
          <ThemeWrapper>{children}</ThemeWrapper>
        </Providers>
      </body>
    </html>
  );
}
