import Link from 'next/link'

export default function Navigation() {
  return (
    <nav className="w-full p-6 border-b border-amber flex justify-between items-center">
      <div className="text-2xl font-bold text-amber">GroundCraft</div>
      <div className="space-x-6">
        <Link href="/" className="hover:text-white">Home</Link>
        <Link href="/profile" className="hover:text-white">Profile</Link>
        <Link href="/feed" className="hover:text-white">Feed</Link>
        <Link href="/businesses" className="hover:text-white">Business Directory</Link>
        <Link href="/quotes" className="hover:text-white">Quote Requests</Link>
        <Link href="/showcases" className="hover:text-white">Showcases</Link>
        <Link href="/articles" className="hover:text-white">Articles</Link>
        <Link href="/digital-products" className="hover:text-white">Digital Products</Link>
        <Link href="/affiliate-products" className="hover:text-white">Affiliate Products</Link>
        <Link href="/upload" className="hover:text-white">Media Upload</Link>
        <Link href="/contact" className="hover:text-white">Contact</Link>
        <Link href="/admin" className="hover:text-white">Admin</Link>
      </div>
    </nav>
  )
}
