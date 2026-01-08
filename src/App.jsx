import Gallery from "./components/Gallery";

function App() {
  return (
    <>
      <header
        style={{
          background: "#003366",
          color: "white",
          padding: "25px",
          textAlign: "center",
        }}
      >
        <h1>BEC IEEE Student Branch</h1>
        <p>Photo Gallery</p>
      </header>

      <Gallery />

      <footer
        style={{
          background: "#003366",
          color: "white",
          textAlign: "center",
          padding: "15px",
        }}
      >
        © 2026 BEC IEEE Student Branch
      </footer>
    </>
  );
}

export default App;
