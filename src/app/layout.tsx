import "./globals.css";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "DREWID",
  description: "Dont Remember - Write It Down!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta
          name='viewport'
          content='width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0'
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
