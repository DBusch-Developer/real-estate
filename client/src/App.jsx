import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NavBar from "./components/NavBar.jsx";
import Home from "./components/Home.jsx";
import Listings from "./components/Listings.jsx";
import Listings2 from "./components/Listings2.jsx";
import Detail from "./components/Detail.jsx";
import Footer from "./components/Footer.jsx";
import SearchResults from "./components/SearchResults.jsx";
import "./App.css";

function App() {
  return (
    <>
      <NavBar />
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/listings" element={<Listings />} />
        <Route path="/listings/:tag" element={<Listings2 />} />
        <Route path="/search/:location" element={<SearchResults />} />
        <Route path="/listings/detail/:listingId" element={<Detail />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
