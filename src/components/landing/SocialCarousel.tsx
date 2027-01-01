import carousel1 from "@/assets/carousel-1.jpg";
import carousel2 from "@/assets/carousel-2.jpg";
import carousel3 from "@/assets/carousel-3.jpg";
import carousel4 from "@/assets/carousel-4.jpg";
import carousel6 from "@/assets/carousel-6.jpg";
import carousel7 from "@/assets/carousel-7.jpg";

const images = [carousel1, carousel2, carousel3, carousel4, carousel6, carousel7];

export function SocialCarousel() {
  return (
    <div className="mt-20 overflow-hidden opacity-0 animate-scale-in">
      <div className="flex gap-4 animate-carousel-scroll">
        {Array.from({ length: images.length * 3 }, (_, i) => (
          <div
            key={i}
            aria-hidden={i >= images.length}
            className="flex-shrink-0 w-[200px] md:w-[240px] aspect-[9/16] rounded-2xl overflow-hidden shadow-lg border border-border/50 bg-card"
          >
            <img
              src={images[i % images.length]}
              alt="Social media post example"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

