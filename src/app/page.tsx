export default function Home() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif" }}>
      {/* Header */}
      <header style={{ background: "#0a3d62", color: "white", padding: "20px", textAlign: "center" }}>
        <h1 style={{ margin: 0 }}>Engineering Consultancy Firm</h1>
        <p>Building Innovation with Engineering Excellence</p>
      </header>

      {/* Banner */}
      <section style={{ textAlign: "center", margin: "20px 0" }}>
        <img
          src="https://picsum.photos/600/250"
          alt="Engineering Banner"
          style={{ width: "60%", borderRadius: "10px" }}
        />
      </section>

      {/* About */}
      <section style={{ padding: "20px" }}>
        <h2 style={{ color: "#0a3d62" }}>About Us</h2>
        <p>
          We are a professional engineering consultancy firm providing civil,
          mechanical, and electrical engineering solutions. Our mission is to
          deliver sustainable and innovative projects worldwide.
        </p>
      </section>

      {/* Services */}
      <section style={{ background: "#f4f4f4", padding: "20px" }}>
        <h2 style={{ color: "#0a3d62" }}>Our Services</h2>
        <ul>
          <li>Civil & Structural Engineering</li>
          <li>Mechanical Design & Prototyping</li>
          <li>Electrical & Renewable Energy Solutions</li>
        </ul>
      </section>

      {/* Projects */}
      <section style={{ padding: "20px" }}>
        <h2 style={{ color: "#0a3d62" }}>Our Projects</h2>
        <p>Here are some of our successful engineering projects:</p>
        <img
          src="https://picsum.photos/400/200"
          alt="Project 1"
          style={{ margin: "10px", borderRadius: "8px" }}
        />
        <img
          src="https://picsum.photos/401/200"
          alt="Project 2"
          style={{ margin: "10px", borderRadius: "8px" }}
        />
      </section>

      {/* Contact */}
      <section style={{ padding: "20px", textAlign: "center" }}>
        <h2 style={{ color: "#0a3d62" }}>Contact Us</h2>
        <form
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            maxWidth: "400px",
            margin: "0 auto",
          }}
        >
          <input type="text" placeholder="Your Name" style={{ padding: "10px" }} />
          <input type="email" placeholder="Your Email" style={{ padding: "10px" }} />
          <textarea placeholder="Your Message" style={{ padding: "10px", height: "80px" }} />
          <button
            type="submit"
            style={{
              padding: "10px",
              background: "#0a3d62",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Send
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer style={{ background: "#0a3d62", color: "white", textAlign: "center", padding: "10px" }}>
        © 2025 Engineering Consultancy Firm
      </footer>
    </main>
  );
}
