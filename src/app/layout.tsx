// src/app/layout.tsx
import './globals.css';
import Navbar from '../components/Navbar';
import { ReactNode } from 'react';

export const metadata = {
  title: 'My Portfolio',
  description: 'My simple Next.js portfolio website',
};

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="p-4 max-w-4xl mx-auto">{children}</main>
      </body>
    </html>
  );
};

export default RootLayout;
