import "./PlayVideo.css";
import video1 from "../../assets/video.mp4";
import like from "../../assets/like.png";
import dislike from "../../assets/dislike.png";
import share from "../../assets/share.png";
import save from "../../assets/save.png";
import wanda from "../../assets/wanda-icon.png";
import user_profile from "../../assets/user_profile.jpg";
import { useEffect, useState } from "react";
import { API_KEY, value_converter } from "../../Data";
import moment from "moment";
import { useParams } from "react-router-dom";

const PlayVideo = () => {

  const {videoId} = useParams();

  const [apiData, setApiData] = useState(null);
  const [channelData, setChannelData] = useState(null);

  const fetchVideoData = async () => {
    // Fetching Videos Data
    const videoDetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`;
    await fetch(videoDetails_url)
      .then((res) => res.json())
      .then((data) => setApiData(data.items[0]));
  };

  const fetchOtherData = async () => {
    //Fetching channel data
    const channelData_url = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apiData.snippet.channelId}&key=${API_KEY}`;
    await fetch(channelData_url)
      .then((res) => res.json())
      .then((data) => setChannelData(data.items[0]));
  };

  useEffect(() => {
    fetchVideoData();
  }, [videoId]);

  useEffect(() => {
    fetchOtherData();
  }, [apiData]);

  return (
    <div className="play-video">
      {/* <video src={video1} controls autoPlay muted></video> */}
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
      <h3>{apiData ? apiData.snippet.title : "Title Here"}</h3>
      <div className="play-video-info">
        <p>
          {apiData ? value_converter(apiData.statistics.viewCount) : "16K"}
          Views &bull;
          {apiData ? moment(apiData.snippet.publishedAt).fromNow() : ""}
        </p>
        <div className="">
          <span>
            <img src={like} alt="like" />
            {apiData ? value_converter(apiData.statistics.likeCount) : 155}
          </span>
          <span>
            <img src={dislike} alt="dislike" />
          </span>
          <span>
            <img src={share} alt="share" />
            Share
          </span>
          <span>
            <img src={save} alt="save" />
            Save
          </span>
        </div>
      </div>
      <hr />
      <div className="publisher">
        <img src={channelData?channelData.snippet.thumbnails.default.url: ""} alt="user" />
        <div>
          <p>{apiData ? apiData.snippet.channelTitle : ""}</p>
          <span>{channelData?value_converter(channelData.statistics.subscriberCount): "1M"} Subscribers</span>
        </div>
        <button>Subscribe</button>
      </div>
      <div className="vid-description">
        <p>
          {apiData
            ? apiData.snippet.description.slice(0, 250)
            : "Description Here"}
        </p>

        <hr />
        <h4>
          {apiData ? value_converter(apiData.statistics.commentCount) : 102}
          Comments
        </h4>
        <div className="comment">
          <img src={user_profile} alt="user-provile" />
          <div>
            <h3>
              Wanda Maximoff <span>1 day ago</span>
            </h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde,
              amet. Possimus sapiente quasi unde magnam fuga? Ullam cumque
              consequuntur dolorem nobis veritatis nihil hic molestias
              recusandae molestiae. Repellendus, perferendis. Dicta?
            </p>
            <div className="comment-action">
              <img src={like} alt="like" />
              <span>244</span>
              <img src={dislike} alt="dislike" />
            </div>
          </div>
        </div>
        <div className="comment">
          <img src={user_profile} alt="user-provile" />
          <div>
            <h3>
              Peter Parker <span>1 day ago</span>
            </h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde,
              amet. Possimus sapiente quasi unde magnam fuga? Ullam cumque
              consequuntur dolorem nobis veritatis nihil hic molestias
              recusandae molestiae. Repellendus, perferendis. Dicta?
            </p>
            <div className="comment-action">
              <img src={like} alt="like" />
              <span>244</span>
              <img src={dislike} alt="dislike" />
            </div>
          </div>
        </div>
        <div className="comment">
          <img src={user_profile} alt="user-provile" />
          <div>
            <h3>
              Steve Rogers <span>1 day ago</span>
            </h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde,
              amet. Possimus sapiente quasi unde magnam fuga? Ullam cumque
              consequuntur dolorem nobis veritatis nihil hic molestias
              recusandae molestiae. Repellendus, perferendis. Dicta?
            </p>
            <div className="comment-action">
              <img src={like} alt="like" />
              <span>244</span>
              <img src={dislike} alt="dislike" />
            </div>
          </div>
        </div>
        <div className="comment">
          <img src={user_profile} alt="user-provile" />
          <div>
            <h3>
              Tony Stark <span>1 day ago</span>
            </h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde,
              amet. Possimus sapiente quasi unde magnam fuga? Ullam cumque
              consequuntur dolorem nobis veritatis nihil hic molestias
              recusandae molestiae. Repellendus, perferendis. Dicta?
            </p>
            <div className="comment-action">
              <img src={like} alt="like" />
              <span>244</span>
              <img src={dislike} alt="dislike" />
            </div>
          </div>
        </div><div className="comment">
          <img src={user_profile} alt="user-provile" />
          <div>
            <h3>
              Clint Barton <span>1 day ago</span>
            </h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde,
              amet. Possimus sapiente quasi unde magnam fuga? Ullam cumque
              consequuntur dolorem nobis veritatis nihil hic molestias
              recusandae molestiae. Repellendus, perferendis. Dicta?
            </p>
            <div className="comment-action">
              <img src={like} alt="like" />
              <span>244</span>
              <img src={dislike} alt="dislike" />
            </div>
          </div>
        </div>
        <div className="comment">
          <img src={user_profile} alt="user-provile" />
          <div>
            <h3>
              Kate Bishop <span>1 day ago</span>
            </h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde,
              amet. Possimus sapiente quasi unde magnam fuga? Ullam cumque
              consequuntur dolorem nobis veritatis nihil hic molestias
              recusandae molestiae. Repellendus, perferendis. Dicta?
            </p>
            <div className="comment-action">
              <img src={like} alt="like" />
              <span>244</span>
              <img src={dislike} alt="dislike" />
            </div>
          </div>
        </div>
        <div className="comment">
          <img src={user_profile} alt="user-provile" />
          <div>
            <h3>
              Nick Fury <span>1 day ago</span>
            </h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde,
              amet. Possimus sapiente quasi unde magnam fuga? Ullam cumque
              consequuntur dolorem nobis veritatis nihil hic molestias
              recusandae molestiae. Repellendus, perferendis. Dicta?
            </p>
            <div className="comment-action">
              <img src={like} alt="like" />
              <span>244</span>
              <img src={dislike} alt="dislike" />
            </div>
          </div>
        </div>
        <div className="comment">
          <img src={user_profile} alt="user-provile" />
          <div>
            <h3>
              Thor Odinson <span>1 day ago</span>
            </h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde,
              amet. Possimus sapiente quasi unde magnam fuga? Ullam cumque
              consequuntur dolorem nobis veritatis nihil hic molestias
              recusandae molestiae. Repellendus, perferendis. Dicta?
            </p>
            <div className="comment-action">
              <img src={like} alt="like" />
              <span>244</span>
              <img src={dislike} alt="dislike" />
            </div>
          </div>
        </div>
        <div className="comment">
          <img src={user_profile} alt="user-provile" />
          <div>
            <h3>
              Natasha Romanoff <span>1 day ago</span>
            </h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde,
              amet. Possimus sapiente quasi unde magnam fuga? Ullam cumque
              consequuntur dolorem nobis veritatis nihil hic molestias
              recusandae molestiae. Repellendus, perferendis. Dicta?
            </p>
            <div className="comment-action">
              <img src={like} alt="like" />
              <span>244</span>
              <img src={dislike} alt="dislike" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayVideo;
