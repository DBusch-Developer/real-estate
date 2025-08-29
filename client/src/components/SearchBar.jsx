import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const SearchBar = () => {
  const [searchText, setSearchText] = useState("");

  const navigate = useNavigate()
  
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(searchText)
    if (searchText.length > 0) {
      navigate(`/search/${searchText}`)
    }
  }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="relative search-bar">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg
              className="w-4 h-4 text-gray-500 dark:text-gray-400"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
              />
            </svg>
          </div>
          <input
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            type="search"
            id="default-search"
            className="search block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white focus:ring-red-500 focus:border-red-500"
            placeholder="Enter an address, city, or ZIP code"
            required
          />
          <button
            type="submit"
            className="text-white absolute end-2.5 bottom-2.5 bg-red-700 hover:bg-red-800 focus:outline-none font-medium rounded-lg text-sm px-4 py-2 dark:bg-red-600 dark:hover:bg-red-700 "
          >
            Search
          </button>
        </div>
      </form>
    </>
  );
};

export default SearchBar;
