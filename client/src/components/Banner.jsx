import SearchBar from "./SearchBar";
import banner from "../assets/neighborhood.png";
import "../App.css";

const Banner = () => {
  return (
    <>
      <div className="wrapper">
        <div className="banner">
          <div className="green-box">
            <div className="absolute text-center  text-white top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <h1 className="text-5xl mb-10 ">
              Welcome to ListKing: 
            </h1>
            <h1 className="text-5xl mb-10 ">
              Your ultimate destination for finding your
              dream home!
            </h1>
            <SearchBar />
            </div>
          </div>
          <img className="" src={banner} alt="Top Banner" />
        </div>
      </div>
    </>
  );
};

export default Banner;
