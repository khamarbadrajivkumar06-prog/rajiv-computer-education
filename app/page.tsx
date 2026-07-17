import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Offers from "./components/Offers";
import WhyChooseUs from "./components/WhyChooseUs";
import Courses from "./components/Courses";
import Counter from "./components/Counter";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";

export default function Home() {
  return (
    <>
  <Navbar />

  <Hero />

  <Courses />

  <Counter />

  <WhyChooseUs />

  <Offers />

  <Gallery />

  <Testimonials />
</>
  );
}