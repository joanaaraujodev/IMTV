import Card from "./Card";

function MediaCard({
  poster,
  title,
  releaseYear,
  starsGold = [],
  starsWhite = [],
}) {
  return (
    <Card>
      <img src={poster} alt={title} />
      <span>
        <strong>{title}</strong>
      </span>
      <span>{releaseYear}</span>
      <div className="classification_stars">
        {starsGold.map((star, index) => {
          return (
            <div key={`gold-${index}`} className="classification__stargold" />
          );
        })}

        {starsWhite.map((star, index) => {
          return (
            <div key={`white-${index}`} className="classification__starwhite" />
          );
        })}
      </div>
    </Card>
  );
}

export default MediaCard;
