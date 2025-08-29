import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Banner from "./Banner.jsx";
import Featured from "./Featured.jsx";
import Ad from "./Ad.jsx";

const tagColumns = 4;

const TagCard = ({ tag }) => {
//  let testCount = 


  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 h-48">
      <div className="relative">
        <div className="tags absolute top-5 left-5 ">{tag.name}</div>
        <div className="tag-count absolute inline-flex items-center justify-center w-8 h-6 text-xs font-bold text-white bg-red-500 border-2 border-white rounded-full -top-2 -end-2 dark:border-gray-900">
          {tag.count}
        </div>
      </div>
      <Link reloadDocument to={`listings${tag.link}`}>
        <div className="tag-bg image-container rounded-lg">
          <div className="overlay rounded-lg "></div>
          <img
            className="rounded-lg "
            src={new URL(`${tag.image}`, import.meta.url).href}
            alt=""
          />
        </div>
      </Link>
    </div>
  );
};

const renderRow = (row, rowIndex) => (
  <div key={rowIndex} className="grid grid-cols-4 gap-8 mt-10 mb-10">
    {row.map((item, colIndex) => (
      <TagCard tag={item} key={colIndex} />
    ))}
  </div>
);

const renderTags = (tags) => {
  const rows = [];
  for (let i = 0; i < tags.length; i += tagColumns) {
    const tagRow = tags.slice(i, i + tagColumns);
    rows.push(renderRow(tagRow, i));
  }
  return rows;
};

const Home = () => {
  const [tags, setTags] = useState([]);

  useEffect(() => {
    const getTags = async () => {
      const tagsData = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/tags`
      );
      setTags(tagsData.data.tags);
    };
    getTags();
  }, []);

  return (
    <>
      <Banner />
      <div className="relative w-3/4 left-1/2 -translate-x-1/2 mt-4">
        <Featured />
      </div>

      <Ad />
      <div className="mt-5 mb-5 relative w-3/4 left-1/2 -translate-x-1/2">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Browse homes 
        </h1>
        {renderTags(tags)}
      </div>
    </>
  );
};

export default Home;
