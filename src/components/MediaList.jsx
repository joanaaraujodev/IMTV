import { useEffect, useState } from "react";
import MediaCard from "./MediaCard";
import { Link } from "react-router";

function MediaList({ mediaType, endpoint, title, searchText = "" }) {
  const [isLoading, setIsLoading] = useState(false);
  const [mediaItems, setMediaItems] = useState([]);

  useEffect(() => {
    const fetchMedia = async () => {
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwMGNjMWM1MWQzOTliOTNlMThkNWY4ZTUyNzAwYzRmNSIsIm5iZiI6MTc1NDA4MjQ3MS40NjUsInN1YiI6IjY4OGQyY2E3ODk5ZjQwZWZkZjdjZWMzZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Wo8wCVMutmX06Wrksxpb51Ditu3nOfP2klboBmo3-74",
        },
      };

      setIsLoading(true);
      try {
        const data = await fetch(
          `https://api.themoviedb.org/3/${mediaType}/${endpoint}`,
          options
        );
        const newMediaList = await data.json();
        setMediaItems(newMediaList.results);
        console.log("newMediaList", newMediaList);
      } catch (error) {
        console.log("error", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMedia();
  }, [mediaType]);

  const filteredMedia = mediaItems.filter((mediaItem) =>
    (mediaItem.title || mediaItem.name)
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  if (isLoading === true) return <span>LOADING ....</span>;

  return (
    <>
      <h1 className="title">{title}</h1>
      <div className="grid">
        {filteredMedia.map((mediaItem) => {
          const starsGold =
            mediaItem.vote_average >= 9
              ? ["star", "star", "star", "star", "star"]
              : mediaItem.vote_average >= 7
              ? ["star", "star", "star", "star"]
              : mediaItem.vote_average >= 3 && mediaItem.vote_average <= 7
              ? ["star", "star", "star"]
              : ["star"];

          const starsWhite = [];
          for (let i = 0; i < 5 - starsGold.length; i++) {
            starsWhite.push("star");
          }

          return (
            <Link key={mediaItem.id} to={`/${mediaType}/${mediaItem.id}`}>
              <MediaCard
                poster={`https://image.tmdb.org/t/p/w500/${mediaItem.poster_path}`}
                title={mediaItem.title || mediaItem.name}
                releaseYear={
                  mediaItem.release_date?.split("-")[0] ||
                  mediaItem.first_air_date?.split("-")[0]
                }
                starsGold={starsGold}
                starsWhite={starsWhite}
              />
            </Link>
          );
        })}
      </div>
    </>
  );
}

export default MediaList;
