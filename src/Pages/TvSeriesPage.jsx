import { useState } from "react";
import MediaList from "../components/MediaList";

function TvSeriesPage() {
  const [searchText, setSearchText] = useState("");

  return (
    <main>
      <div className="searchbar">
        <input
          type="text"
          placeholder="Search series..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <section>
        <MediaList
          mediaType="tv"
          endpoint="popular"
          title="Popular"
          searchText={searchText}
        />
      </section>
      <section>
        <MediaList
          mediaType="tv"
          endpoint="top_rated"
          title="Top Rated"
          searchText={searchText}
        />
      </section>
      <section>
        <MediaList
          mediaType="tv"
          endpoint="on_the_air"
          title="On The Air"
          searchText={searchText}
        />
      </section>
      <section>
        <MediaList
          mediaType="tv"
          endpoint="airing_today"
          title="Airing Today"
          searchText={searchText}
        />
      </section>
    </main>
  );
}

export default TvSeriesPage;
