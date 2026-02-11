import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-800">
         Soujanya Stellar Academy ✨
        </h1>

        <div className="space-x-6 text-gray-700 font-medium">
          <Link href="/" className="hover:text-blue-700">
            Home
          </Link>
          <Link href="/about" className="hover:text-blue-700">
            About
          </Link>
          <Link href="/admissions" className="hover:text-blue-700">
            Admissions
          </Link>
          <Link href="/teachers" className="hover:text-blue-700">
            Teachers
          </Link>
          <Link href="/contact" className="hover:text-blue-700">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
