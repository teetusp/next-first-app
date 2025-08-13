import Link from "next/link"; 
export default function NavBarMain() {
  return (
    <nav>
        <div className="flex justify-center gap-4 bg-gray-500 py-5">
            <Link className="hover:font-bold" href="/">HOME</Link>
            <Link className="hover:font-bold" href="/about">ABOUT</Link>
            <Link className="hover:font-bold" href="/contact">CONTACT</Link>
            <Link className="hover:font-bold" href="/faculty/artandsci">ArtANDSci</Link>
        </div>
    </nav>
  )
}
