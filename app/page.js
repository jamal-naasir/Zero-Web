 "client us"
import Image from "next/image";
import Header from "./components/header";
import Banner from "./components/banner-section";
import Works from "./components/how-its-works";
import Essentials from "./components/essential-tools";
import Focus from "./components/Focus";
import Start from "./components/start";
import Footer from "./components/footer";
import Faqs from "./components/FAQS";
import Question from "./components/Question";
import HomeSlider from "./components/home-slider";
import ContactForm from "./components/Contact-from";
import PackagesSection from "./components/Packages";
export default function Home() {
  return (
    
<>
<Header />
<Banner />

<Works />

<Essentials />

<Focus />

<HomeSlider />

<Faqs />

<PackagesSection />

<Start />

<ContactForm />
<Footer />

</>
  )
}
