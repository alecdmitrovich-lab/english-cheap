import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'English.Cheap — AI English Coach',
  description: 'Practice English daily with AI correction.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
