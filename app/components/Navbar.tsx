import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ padding: "20px", backgroundColor: "#f2f2f2" }}>
      <Link href="/" style={{ marginRight: "15px" }}>
        Home
      </Link>

      <Link href="/about" style={{ marginRight: "15px" }}>
        About
      </Link>

      <Link href="/counter">
        Counter
      </Link>
    </nav>
  );
}