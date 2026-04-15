import { useEffect, useState } from "react";

function ProductCarousel({ images = [] }) {
  const [activeImage, setActiveImage] = useState(images[0]);

  useEffect(() => {
    setActiveImage(images[0]);
  }, [images]);

  return (
    <div className="carousel">
      <div className="carousel__main">
        <img alt="Product" src={activeImage} />
      </div>
      <div className="carousel__thumbs">
        {images.map((image) => (
          <button
            key={image}
            className={`carousel__thumb ${activeImage === image ? "is-active" : ""}`}
            onClick={() => setActiveImage(image)}
            type="button"
          >
            <img alt="Product thumbnail" src={image} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default ProductCarousel;
