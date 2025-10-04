import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-red-900 text-white p-4 flex justify-between">
      <h5 className="text-xl font-bold ">AI Tool Platform</h5>
      <div className="space-x-4 bg-blue-700 p-2 rounded">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/services">Services</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/testimonials">Testimonials</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/gallery">Gallery</Link>
      </div>
    </nav>
  );
}
