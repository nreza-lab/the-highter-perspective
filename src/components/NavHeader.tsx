import Link from 'next/link';
import { User } from 'lucide-react';

export default function NavHeader() {
  return (
    <header className="py-4 px-6 md:px-8 border-b border-gray-200">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-[22px] font-[800] font-headline">
          THE HIGHER PERSPECTIVE
        </Link>
        <nav className="flex items-center space-x-6">
          <Link href="/about" className="flex items-center gap-2 text-base font-medium hover:underline">
            <User className="w-4 h-4" />
            <span>About</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
