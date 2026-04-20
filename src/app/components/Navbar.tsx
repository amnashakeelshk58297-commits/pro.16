import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px",
      background: "#1e1e1e",
      color: "white"
    }}>
      <h2>MyBlog ✍️</h2>

      <div style={{ display: "flex", gap: "15px" }}>
        <Link href="/" style={{ color: "white" }}>Home</Link>
        <Link href="/blogs" style={{ color: "white" }}>Blogs</Link>
        <Link href="/contact" style={{ color: "white" }}>Contact</Link>
      </div>
    </nav>
  );
}