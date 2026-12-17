"use client";

import { useEffect, useState } from "react";
import HeroSection from "./components/HeroSection";
import HomeSectionFireworks from "./components/HomeSectionFireworks";
import AnniversaryStickyBadge from "./components/AnniversaryStickyBadge";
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
    image: "/images/Buy1get1.jpg",
    title: "Buy 1 Get 2nd @ ₹21",
    subtitle: "We're Turning 2! (19th–21st Dec)",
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
      <AnniversaryStickyBadge />
      <HeroSection />
      <HomeSectionFireworks burstDelayMs={100} burstLayout="corners" fireworkStyle="chrysanthemum">
        <ImageSliderSection
          slides={slides}
          currentSlide={currentSlide}
          setCurrentSlide={setCurrentSlide}
          prevSlide={prevSlide}
          nextSlide={nextSlide}
        />
      </HomeSectionFireworks>
      <HomeSectionFireworks burstDelayMs={150} burstLayout="center" fireworkStyle="spiral">
        <WaffwichSection />
      </HomeSectionFireworks>
      <HomeSectionFireworks burstDelayMs={150} burstLayout="corners" fireworkStyle="starburst">
        <RotatingMenuSection />
      </HomeSectionFireworks>
      <HomeSectionFireworks burstDelayMs={150} burstLayout="center" fireworkStyle="willow">
        <BrandStorySection />
      </HomeSectionFireworks>
      <HomeSectionFireworks burstDelayMs={150} burstLayout="corners" fireworkStyle="finale">
        <ShowstopperSection
          menuItems={menuItems}
          activeMenu={activeMenu}
          setActiveMenu={setActiveMenu}
        />
      </HomeSectionFireworks>
      <HomeSectionFireworks burstDelayMs={150} burstLayout="all" fireworkStyle="starburst">
        <WaffleverseSection />
      </HomeSectionFireworks>
      <HomeSectionFireworks burstDelayMs={150} burstLayout="all" fireworkStyle="finale">
        <CelebrateSection />
      </HomeSectionFireworks>
      <HomeSectionFireworks burstDelayMs={150} burstLayout="center" fireworkStyle="willow">
        <StoreSection />
      </HomeSectionFireworks>
      <HomeSectionFireworks burstDelayMs={150} burstLayout="corners" fireworkStyle="spiral">
        <InstagramFeedSection />
      </HomeSectionFireworks>
      <Footer />
    </main>
  );
}
