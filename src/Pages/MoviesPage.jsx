import { useState } from "react";
import MediaList from "../components/MediaList";
import { Link } from "react-router";

function MoviesPage() {
  const [searchText, setSearchText] = useState("");

  return (
    <main>
    

      <div className="searchbar">
        <input
          type="text"
          placeholder="Search movies..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>



      <section>
        <MediaList
          mediaType="movie"
          endpoint="popular"
          title="Popular Movies"
          searchText={searchText}
        />
      </section>
      <section>
        <MediaList
          mediaType="movie"
          endpoint="top_rated"
          title="Top-rated Movies"
          searchText={searchText}
        />
      </section>
      <section>
        <MediaList
          mediaType="movie"
          endpoint="now_playing"
          title="Now Playing"
          searchText={searchText}
        />
      </section>
      <section>
        <MediaList
          mediaType="movie"
          endpoint="upcoming"
          title="Upcoming"
          searchText={searchText}
        />
      </section>
    </main>
  );
}

export default MoviesPage;
