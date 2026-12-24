"use client";

import { useEffect, useState } from "react";
import HeroSection from "./components/HeroSection";
import FranchiseSection from "./components/FranchiseSection";
import CelebrateSection from "./components/CelebrateSection";
import ImageSliderSection from "./components/ImageSliderSection";
import WaffwichSection from "./components/WaffwichSection";
import RotatingMenuSection from "./components/RotatingMenuSection";
import BrandStorySection from "./components/BrandStorySection";
import ShowstopperSection from "./components/ShowstopperSection";
import WaffleverseSection from "./components/WaffleverseSection";
import StoreSection from "./components/StoreSection";
import InstagramFeedSection from "./components/InstagramFeedSection";
import Footer from "./components/Footer";
import WelcomePopup from "./components/WelcomePopup";
import "./home.css";

const slides = [
  {
    image: "/images/hour-special-waffle.jpg",
    title: "Hour Special",
    subtitle: "Limited Time Treats",
  },
  {
    video: "/videos/castle-brew-tv.mp4",
    title: "Castle Brew TV",
    subtitle: "Signature Chill",
  },
  {
    video: "/videos/Kunafa.mp4",
    title: "Crispy Kunafa",
    subtitle: "Royal Sweetness",
  },
  {
    video: "/videos/castle-brew.mp4",
    title: "Hot Castle Brew",
    subtitle: "Warm & Aromatic",
  },
];

const menuItems = [
  {
    title: "Waffle",
    desc: "Fresh waffle topped with rich cream and irresistible cookie crunch.",
    image: "/images/waffle-menu.png",
  },
  {
    title: "Mini Pancake",
    desc: "Soft mini pancakes served with chocolate, fruits, and sweet drizzles.",
    image: "/images/Mini-Pancake.png",
  },
  {
    title: "Shakes and Beverages",
    desc: "Creamy milkshakes, chilled coolers, and refreshing beverages.",
    image: "/images/shakes-and-beverages-menu.png",
  },
  {
    title: "Waffle Stick",
    desc: "Crunchy waffle sticks coated with chocolate and colorful toppings.",
    image: "/images/Waffle_Sticks.png",
  },
  {
    title: "Royal Sweet Deals",
    desc: "Value-packed dessert combos crafted for sharing and indulgence.",
    image: "/images/royal-sweet-deals.png",
  },
  {
    title: "Waffle Cake",
    desc: "Layers of waffles, cream, and toppings transformed into a cake.",
    image: "/images/waffle-cake-menu.png",
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeMenu, setActiveMenu] = useState(1);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <main className="home">
      <WelcomePopup />
      <HeroSection />
      <ImageSliderSection
        slides={slides}
        currentSlide={currentSlide}
        setCurrentSlide={setCurrentSlide}
        prevSlide={prevSlide}
        nextSlide={nextSlide}
      />
      <WaffwichSection />
      <RotatingMenuSection />
      <BrandStorySection />
      <ShowstopperSection
        menuItems={menuItems}
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
      />
      <WaffleverseSection />
      <CelebrateSection />
      <StoreSection />
      <InstagramFeedSection />
      <Footer />
    </main>
  );
}
