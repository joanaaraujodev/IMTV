import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favs, setFavs] = useState(
    JSON.parse(localStorage.getItem("favs")) || []
  );

  useEffect(() => {
    localStorage.setItem("favs", JSON.stringify(favs));
  }, [favs]);

  const toggleFav = (item, mediaType) => {
    setFavs((prev) =>
      prev.some(
        (favItem) => favItem.id === item.id && favItem.mediaType === mediaType
      )
        ? prev.filter(
            (favItem) =>
              !(favItem.id === item.id && favItem.mediaType === mediaType)
          )
        : [...prev, { ...item, mediaType }]
    );
  };

  const isFav = (id, mediaType) =>
    favs.some(
      (favItem) => favItem.id === id && favItem.mediaType === mediaType
    );

  return (
    <FavoritesContext.Provider value={{ favs, toggleFav, isFav }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
