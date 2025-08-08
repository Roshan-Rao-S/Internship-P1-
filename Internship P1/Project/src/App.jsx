import "./App.css";
import Header from "./components/Header";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Pricing from "./components/Pricing";
import Blog from "./components/Blog";
import AboutUs from "./components/AboutUs";
import Resources from "./components/Resources";
import HelpCenter from "./components/HelpCenter";
import SignIn from "./components/SignIn";
import Register from "./components/Register";
import Home from "./components/Home";
import Footer from "./components/Footer";
import GlowCard from "./components/GlowCard";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/helpCenter" element={<HelpCenter />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;
