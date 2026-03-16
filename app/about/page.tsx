import Navbar from "../components/Navbar";

export default function AboutPage() {
  return (
    <main style={{ fontFamily: "Arial" }}>
      <Navbar />

      <div style={{ padding: "40px" }}>
        <h1>About This Project</h1>

        <p>This project was created for CPAN144 Assignment 1.</p>

        <p>
          It demonstrates basic Next.js concepts including components,
          navigation, and pages.
        </p>

        <p>Student: Deren Daniel</p>
      </div>
    </main>
  );
}