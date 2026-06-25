import { useEffect, useState } from "react";
import "./Slider.css";
import laptop from "./assets/laptop.jpg";
import shoes from "./assets/shoes.jpg";
import smartphone from "./assets/smartphone.jpg";

function Slider() {
  const images = [laptop, shoes, smartphone];
  const intervalMs = 3000;

  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, intervalMs);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slider">
      <div
        className="slides"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((img, i) => (
          <img key={i} src={img} alt={`Slide ${i + 1}`} />
        ))}
      </div>
      <div className="dots">
        {images.map((_, i) => (
          <span
            key={i}
            className={i === index ? "dot active" : "dot"}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
export default Slider;