import { useState } from "react";
import "./gallery.css";

function App() {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    "/images/audi.jpg",
    "/images/bmw.jpg",
    "/images/image2.jpg",
    "/images/image3.jpg",
    "/images/image4.jpg",
    
  ];

  return (
    <div className="container">
      <h2 className="title">Student Project Gallery</h2>

      <div className="horizontal-gallery">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Project ${i + 1}`}
            onClick={() => setSelectedImage(img)}
          />
        ))}
      </div>

      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <img className="modal-img" src={selectedImage} alt="Selected Project" />
        </div>
      )}
    </div>
  );
}

export default App;
