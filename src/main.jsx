//imports obrigatórios
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
//import dos styles
import "./styles/index.css";
import "./styles/GeneralPages.css";
import "./styles/DetailPages.css";
//import dos componentes
import NavBar from "./components/NavBar.jsx";
import MoviesPage from "./Pages/MoviesPage.jsx";
import TvSeriesPage from "./Pages/TvSeriesPage.jsx";
import MovieDetailPage from "./Pages/MovieDetailPage.jsx";
import TvSeriesDetailPage from "./Pages/TvSeriesDetailPage.jsx";
import NotFoundPage from "./Pages/NotFoundPage.jsx";
import FavoritesPage from "./Pages/FavoritesPage.jsx";
import { FavoritesProvider } from "./components/FavoritesContext.jsx";
import { ThemeProvider } from "./components/ThemeContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <FavoritesProvider>
          <NavBar />
          <Routes>
            <Route path="/" element={<MoviesPage />} />
            <Route path="/movies" element={<MoviesPage />} />
            <Route path="/tv" element={<TvSeriesPage />} />
            <Route path="/movie/:id" element={<MovieDetailPage />} />
            <Route path="/tv/:id" element={<TvSeriesDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>
        </FavoritesProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
