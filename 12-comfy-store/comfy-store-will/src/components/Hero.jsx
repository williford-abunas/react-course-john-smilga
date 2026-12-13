import { useRef } from "react";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import { Link } from "react-router";

import hero1 from "../assets/hero1.webp";
import hero2 from "../assets/hero2.webp";
import hero3 from "../assets/hero3.webp";
import hero4 from "../assets/hero4.webp";

const carouselImages = [hero1, hero2, hero3, hero4];

const Hero = () => {
  const carouselRef = useRef(null);

  const scrollCarousel = (direction) => {
    const carousel = carouselRef.current;
    const firstItem = carousel?.querySelector(".carousel-item");
    if (!carousel || !firstItem) return;

    const maxScrollLeft = carousel.scrollWidth - carousel.clientWidth;
    if (direction > 0 && carousel.scrollLeft >= maxScrollLeft - 1) {
      carousel.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }

    const nextItem = firstItem.nextElementSibling;
    const firstItemBounds = firstItem.getBoundingClientRect();
    const scrollAmount = nextItem
      ? nextItem.getBoundingClientRect().left - firstItemBounds.left
      : firstItemBounds.width;

    carousel.scrollBy({ left: direction * scrollAmount, behavior: "smooth" });
  };

  return (
    <div className="grid grid-cols-1 items-center gap-24 lg:grid-cols-2">
      <div>
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
          We’re changing the way people shop.
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-8">
          Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem
          cupidatat commodo. Elit sunt amet fugiat veniam occaecat fugiat
          aliqua. Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure
          qui lorem cupidatat commodo.
        </p>
        <div className="mt-10">
          <Link to="products" className="btn btn-primary">
            Our Products
          </Link>
        </div>
      </div>
      <div className="group relative hidden h-112 lg:block">
        <div
          ref={carouselRef}
          className="h-full w-full carousel carousel-center p-4 space-x-4 bg-neutral rounded-box"
        >
          {carouselImages.map((image) => (
            <div key={image} className="carousel-item">
              <img
                src={image}
                className="rounded-box h-full w-80 object-cover"
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          aria-label="Previous image"
          onClick={() => scrollCarousel(-1)}
          className="absolute left-3.5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-white opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/40 shadow-sm">
            <BsChevronLeft className="h-5 w-5" aria-hidden="true" />
          </span>
        </button>
        <button
          type="button"
          aria-label="Next image"
          onClick={() => scrollCarousel(1)}
          className="absolute right-3.5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-white opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/40 shadow-sm">
            <BsChevronRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </button>
      </div>
    </div>
  );
};

export default Hero;
