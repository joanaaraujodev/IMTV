import { Link } from "react-router";
import HeroDetailCard from "../components/HeroDetailCard";
import { ThemeContext } from "../components/ThemeContext";
import { useFavorites } from "../components/FavoritesContext";
import { useContext } from "react";

function FavoritesPage() {
  const { favs } = useFavorites();
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <>
      <div>
        <h2
          style={{
            textAlign: "center",
            color: theme === "dark" ? "white" : "black",
          }}
        >
          My Favorites ❤️
        </h2>
        <div
          style={{
            marginTop: "5rem",
            justifyContent: "center",
            height: "70vh",
          }}
          className="posterCard__morelikethis"
        >
          {favs.map((fav) => (
            <Link
              key={`${fav.mediaType}-${fav.id}`}
              to={`/${fav.mediaType}/${fav.id}`}
            >
              <HeroDetailCard
                backdrop={false}
                poster={`https://image.tmdb.org/t/p/w500/${fav.poster_path}`}
                starGold={false}
                title={fav.title || fav.name}
              />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export default FavoritesPage;
