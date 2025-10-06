// src/components/Navbar.tsx
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-white shadow p-4 flex gap-6 justify-center">
      <Link href="/" className="hover:underline">Home</Link>
      <Link href="/my-projects" className="hover:underline">My Projects</Link>
      <Link href="/contact" className="hover:underline">Contact</Link>
    </nav>
  );
};

export default Navbar;
