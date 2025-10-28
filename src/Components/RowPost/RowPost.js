import React, { useEffect, useState } from "react";
import YouTube from "react-youtube";
import "./RowPost.css";
import { imageUrl, API_KEY } from "../../constants/constants";
import axios from "../../axios";

function RowPost(props) {
  const [movies, setMovies] = useState([]);
  const [urlId, setUrlId] = useState("");

  useEffect(() => {
    if (!props.url) return;
    axios
      .get(props.url)
      .then((response) => {
        console.log(response.data);
        setMovies(response.data.results);
      })
      .catch(() => {
        alert("Network Error");
      });
  }, [props.url]);

  const opts = {
    height: "500",
    width: "100%", 
    playerVars: {
      autoplay: 1,
    },
  };

  const handleMovie = (id) => {
    console.log(id);
    const type = props.title === "Netflix Originals" ? "tv" : "movie";
    axios
      .get(`/${type}/${id}/videos?api_key=${API_KEY}&language=en-US`)
      .then((response) => {
        if (response.data.results.length !== 0) {
          setUrlId(response.data.results[0]);
        } else {
          console.log("array empty");
        }
      });
  };

  return (
    <div className="row">
      <h2>{props.title}</h2>

      {!urlId ? (
        <div className="posters">
          {movies.map((obj) =>
            obj.backdrop_path ? (
              <div key={obj.id} className="posterContainer">
                <img
                  onClick={() => handleMovie(obj.id)}
                  className={props.isSmall ? "smallPoster" : "poster"}
                  alt={obj.title || obj.name}
                  src={`${imageUrl + obj.backdrop_path}`}
                />
                <p className="movieTitle">
                  {obj.title || obj.name || "Untitled"}
                </p>
              </div>
            ) : null
          )}
        </div>
      ) : (
        <div className="youtubeContainer">
          <YouTube videoId={urlId.key} opts={opts} />
          <button className="closeBtn" onClick={() => setUrlId("")}>
            ✕ Close
          </button>
        </div>
      )}
    </div>
  );
}

export default RowPost;
