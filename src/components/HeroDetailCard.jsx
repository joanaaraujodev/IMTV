import { useContext } from "react";
import { ThemeContext } from "../components/ThemeContext";

function HeroDetailCard({
  sectionTitle,
  poster,
  title,
  releaseYear,
  backdrop = null,
  classification,
  starGold = true,
  duration,
  genres = [],
  overview,
  isFavorite = false,
  onToggleFavorite,
}) {
  const { theme } = useContext(ThemeContext);
  if (backdrop !== false) {
    return (
      <>
        <div
          style={{
            backgroundImage: `linear-gradient(
              to bottom,
              ${theme === "light" ? "rgba(255,255,255,1)" : "rgb(10,0,0)"} 8%,
              ${theme === "light" ? "rgba(255,255,255,0)" : "rgba(0,0,0,0)"} 60%
            ), url(https://image.tmdb.org/t/p/original/${backdrop})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            width: "100vw",
            height: "70vh",
            position: "relative",
          }}
        >
          <div className="addtofavs">
            <span>ADD TO FAVS</span>
            <div
              className={`heart ${isFavorite ? "active" : ""}`}
              onClick={onToggleFavorite}
              style={{ cursor: "pointer" }}
            ></div>
          </div>
          <div className="posterCard">
            <img src={poster} alt={title} />
            <div className="posterCard__info">
              <h1 className="posterCard__info__title">{title}</h1>

              <div className="posterCard__info__numbers">
                <div className="posterCard__info__numbers__classification">
                  {starGold && (
                    <div className="classification__stargold">{starGold}</div>
                  )}
                  <h5>{classification}</h5>
                </div>

                <h5>{releaseYear}</h5>
                <h5>{duration}</h5>
              </div>
              <div className="posterCard__info__genres">
                {genres.map((genre) => {
                  return (
                    <button className="posterCard__info__genre" key={genre.id}>
                      {genre.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="posterCard__overview">
          <h2 className="posterCard__overview__title">{sectionTitle}</h2>
          <h3 style={{ fontWeight: "400", lineHeight: "1.8" }}>{overview}</h3>
        </div>
      </>
    );
  }
  if (backdrop === false) {
    return (
      <div className="posterCard__morelikethis__item">
        <img src={poster} alt={title} />
      </div>
    );
  }
}

export default HeroDetailCard;
