import { Camera, ArrowUpRight } from "lucide-react";
import { CAFE } from "../constants";
import { galleryImages } from "./mockData/Gallery";

export default function Gallery() {
  return (
    <section id="gallery" className="section-space">
      <div className="cafe-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <Camera size={13} /> LITTLE MOMENTS, BIG BLISS
            </p>
            <h2 className="section-title mt-4">
              Life looks better
              <span className="block font-note text-[0.95em] font-medium italic text-primary">
                with coffee.
              </span>
            </h2>
          </div>

          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-[12px] font-semibold"
          >
            <Camera size={13} /> {CAFE.instagram} <ArrowUpRight size={12} />
          </a>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((image) => (
            <figure key={image.src} className="gallery-item">
              <img src={image.src} alt={image.alt} loading="lazy" />
              <a href="#" aria-label="View on Instagram">
                <Camera size={14} />
              </a>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}