import { useRef, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import Categories from "../components/Categories.jsx";
import SelectedCategory from "../components/SelectedCategory.jsx";
import Services from "../components/Services.jsx";
import SelectedService from "../components/SelectedService.jsx";
import BookDemoForm from "../components/BookDemoForm.jsx";
import Footer from "../components/Footer.jsx";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedService, setSelectedService] = useState(null);

  const solutionsRef = useRef(null);
  const selectedRef = useRef(null);
  const demoRef = useRef(null);

  const scrollTo = (ref) =>
    setTimeout(() => ref.current?.scrollIntoView({ behavior: "smooth" }), 80);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSelectedService(null);
    scrollTo(selectedRef);
  };

  const handleServiceClick = (service, category = null) => {
    setSelectedService(service);
    if (category) setSelectedCategory(category);
    scrollTo(selectedRef);
  };

  const handleBookDemoClick = (
    category = selectedCategory,
    service = selectedService,
  ) => {
    if (category) setSelectedCategory(category);
    if (service) setSelectedService(service);
    scrollTo(demoRef);
  };

  return (
    <>
      <Navbar
        onCategoryClick={handleCategoryClick}
        onServiceClick={handleServiceClick}
        onBookDemoClick={() => handleBookDemoClick()}
      />
      <Hero
        onBookDemoClick={() => handleBookDemoClick()}
        onExploreClick={() => scrollTo(solutionsRef)}
      />
      <About />
      <HowItWorks />

      <div ref={solutionsRef}>
        <Categories onCategoryClick={handleCategoryClick} />
      </div>

      <div ref={selectedRef}>
        <SelectedCategory
          category={selectedCategory}
          onServiceClick={handleServiceClick}
          onBookDemoClick={handleBookDemoClick}
        />
        <SelectedService
          service={selectedService}
          category={selectedCategory}
          onBookDemoClick={handleBookDemoClick}
        />
      </div>

      <Services onServiceClick={(service) => handleServiceClick(service)} />

      <div ref={demoRef}>
        <BookDemoForm
          selectedCategory={selectedCategory}
          selectedService={selectedService}
        />
      </div>

      <Footer />
    </>
  );
}
