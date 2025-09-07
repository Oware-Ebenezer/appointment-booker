import Features from "./components/Features";
import Footer from "./components/Footer";
import BookingForm from "./components/BookingForm";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import {Toaster, toast} from "sonner";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Footer />
    </>
  );
}

export default App;
