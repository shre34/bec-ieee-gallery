import { galleryData } from "../data/galleryData";

function Gallery() {
  return (
    <div style={{ padding: "40px" }}>
      {galleryData.map((item, index) => (
        <div key={index} style={{ marginBottom: "50px" }}>
          <h2 style={{ marginBottom: "15px", color: "#003366" }}>
            {item.event}
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: "15px",
            }}
          >
            {item.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                style={{
                  width: "100%",
                  height: "160px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Gallery;
