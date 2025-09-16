import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import NavBar from "./Components/NavBar";
import Index from "./Pages/index";
import CarDetails from "./Pages/CarDetails";
import Footer from "./Components/Footer";
import Cars from "./Pages/Cars";
import About from "./Pages/About";
import Blog from "./Pages/Blog";
import Contact from "./Pages/Contact";

function App() {
  return (
    <>
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<Index />}></Route>
          <Route path="/cars" element={<Cars />}></Route>
          <Route path="/car/:id" element={<CarDetails />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/blog" element={<Blog />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
