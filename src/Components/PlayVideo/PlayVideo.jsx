import "./PlayVideo.css";
import video1 from "../../assets/video.mp4";
import like from "../../assets/like.png";
import dislike from "../../assets/dislike.png";
import share from "../../assets/share.png";
import save from "../../assets/save.png";
import wanda from "../../assets/wanda-icon.png";
import user_profile from "../../assets/user_profile.jpg";

const PlayVideo = () => {
  return (
    <div className="play-video">
      <video src={video1} controls autoPlay muted></video>
      <h3>Great Web Development Channel</h3>
      <div className="play-video-info">
        <p>1525 Views &bull; 2 days ago</p>
        <div className="">
          <span>
            <img src={like} alt="like" />
            125
          </span>
          <span>
            <img src={dislike} alt="dislike" />2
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
        <img src={wanda} alt="user" />
        <div>
          <p>GreatStack</p>
          <span>1M Subscribers</span>
        </div>
        <button>Subscribe</button>
      </div>
      <div className="vid-description">
        <p>Channel that makes learning easy</p>
        <p>Subscribe GreatStack to Watch More Tutorials on web Development</p>
        <hr />
        <h4>130 Comments</h4>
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
            <h3>Wanda Maximoff <span>1 day ago</span></h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde, amet. Possimus sapiente quasi unde magnam fuga? Ullam cumque consequuntur dolorem nobis veritatis nihil hic molestias recusandae molestiae. Repellendus, perferendis. Dicta?</p>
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
            <h3>Wanda Maximoff <span>1 day ago</span></h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde, amet. Possimus sapiente quasi unde magnam fuga? Ullam cumque consequuntur dolorem nobis veritatis nihil hic molestias recusandae molestiae. Repellendus, perferendis. Dicta?</p>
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
            <h3>Wanda Maximoff <span>1 day ago</span></h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde, amet. Possimus sapiente quasi unde magnam fuga? Ullam cumque consequuntur dolorem nobis veritatis nihil hic molestias recusandae molestiae. Repellendus, perferendis. Dicta?</p>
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
