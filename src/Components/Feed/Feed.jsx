import "./Feed.css";
import thumbnail1 from "../../assets/thumbnail1.png";
import { Link } from "react-router-dom";
import { API_KEY, value_converter } from "../../Data";
import { useEffect, useState } from "react";
import moment from "moment/moment";

const Feed = ({ category }) => {
  // ✅ useState should be here, at top level
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const videoList_url = `https://www.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${API_KEY}`;
      
      try {
        const response = await fetch(videoList_url);
        const json = await response.json();
        setData(json.items || []); // safe fallback
      } catch (error) {
        console.error("Error fetching videos:", error);
      }
    };

    fetchData();
  }, [category]);

  return (
    <div className="feed">
      {data.map((item, index) => (
        <Link to={`/video/${item.snippet.categoryId}/${item.id}`} className="card" key={index}>
          <img src={item.snippet.thumbnails.medium.url} alt="thumbnail" />
          <h2>{item.snippet?.title}</h2>
          <h3>{item.snippet?.channelTitle}</h3>
          <p>{value_converter(item.statistics.viewCount)} views &bull; {moment(item.snippet.publishedAt).fromNow()}</p>
        </Link>
      ))}
    </div>
  );
};

export default Feed;
