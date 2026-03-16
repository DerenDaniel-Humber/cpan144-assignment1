import Navbar from "./components/Navbar";

export default function HomePage() {
  return (
    <main style={{ fontFamily: "Arial" }}>
      <Navbar />

      <div style={{ padding: "40px" }}>
        <h1>Welcome to My CPAN144 Assignment 1</h1>
        <p>This is the home page of my Next.js application.</p>
        <p>Created by Deren Daniel</p>
      </div>
    </main>
  );
}