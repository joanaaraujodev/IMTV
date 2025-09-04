import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router";
import HeroDetailCard from "../components/HeroDetailCard";
import CreditsCard from "./CreditsCard";
import { Link } from "react-router";
import { useFavorites } from "./FavoritesContext";
import { ThemeContext } from "./ThemeContext";

function DetailInfo({ mediaType }) {
  const { id } = useParams();
  const [mediaItem, setMediaItem] = useState({});
  const [credits, setCredits] = useState({});
  const [similarMediaItems, setSimilarMediaItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { favs, toggleFav, isFav } = useFavorites();
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    const fetchMediaDetail = async () => {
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
        const [detailsRes, creditsRes, similarMediaRes] = await Promise.all([
          fetch(`https://api.themoviedb.org/3/${mediaType}/${id}`, options),
          fetch(
            `https://api.themoviedb.org/3/${mediaType}/${id}/credits`,
            options
          ),
          fetch(
            `https://api.themoviedb.org/3/${mediaType}/${id}/similar`,
            options
          ),
        ]);
        const details = await detailsRes.json();
        const creditsData = await creditsRes.json();
        const SimilarMediaData = await similarMediaRes.json();

        setMediaItem(details);
        setCredits(creditsData);
        setSimilarMediaItems(SimilarMediaData.results);
      } catch (error) {
        console.log("error", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMediaDetail();
  }, [mediaType, id]);

  const hasDetails = Object.keys(mediaItem).length > 0;
  const hasCredits = Object.keys(credits).length > 0;
  const hasSimilarMedia = similarMediaItems.length > 0;

  if (isLoading) return <span>LOADING ....</span>;

  console.log(
    "mediaItem",
    mediaItem,
    "credits",
    credits,
    "similarMedia",
    similarMediaItems
  );

  return (
    <div>
      {hasDetails && (
        <>
          <HeroDetailCard
            sectionTitle={"Overview"}
            poster={`https://image.tmdb.org/t/p/w500/${mediaItem.poster_path}`}
            title={mediaItem.title ? mediaItem.title : mediaItem.name}
            releaseYear={mediaItem.release_date?.split("-")[0]}
            backdrop={mediaItem.backdrop_path}
            classification={`${mediaItem.vote_average?.toFixed(1) || "N/A"}/10`}
            duration={
              mediaItem.runtime
                ? mediaItem.runtime > 60 && mediaItem.runtime < 120
                  ? "1h" + (mediaItem.runtime - 60) + "m"
                  : "2h" + (mediaItem.runtime - 120) + "m"
                : `${mediaItem.number_of_seasons} seasons`
            }
            genres={mediaItem.genres}
            overview={mediaItem.overview}
            isFavorite={isFav(mediaItem.id, mediaType)}
            onToggleFavorite={() => toggleFav(mediaItem, mediaType)}
          />
          {hasCredits && (
            <CreditsCard
              castActors={credits.cast || []}
              crewMembers={credits.crew || []}
            />
          )}
          {hasSimilarMedia && (
            <>
              <h2
                style={{
                  color: theme === "dark" ? "white" : "black",
                  marginTop: "3.5rem",
                  marginLeft: "6rem",
                }}
                className="posterCard__overview__title"
              >
                More Like This
              </h2>

              <div className="posterCard__morelikethis">
                {similarMediaItems
                  .filter((similarMediaItem) => similarMediaItem.poster_path)
                  .map((similarMediaItem, index) => (
                    <Link
                      key={`${index}-${similarMediaItem.id}`}
                      to={`/${mediaType}/${similarMediaItem.id}`}
                    >
                      <HeroDetailCard
                        backdrop={false}
                        poster={`https://image.tmdb.org/t/p/w500/${similarMediaItem.poster_path}`}
                        starGold={false}
                        title={similarMediaItem.title || similarMediaItem.name}
                      />
                    </Link>
                  ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

export default DetailInfo;
