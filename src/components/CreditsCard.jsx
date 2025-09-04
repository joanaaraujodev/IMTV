function CreditsCard({ castActors = [], crewMembers = [] }) {
  return (
    <>
      <div className="posterCard__overview">
        {castActors?.filter((actor) => actor.profile_path).length > 0 && (
          <>
            <h2 className="posterCard__overview__title">Cast</h2>
            <div className="posterCard__info__credits">
              {castActors
                .filter((actor) => actor.profile_path)
                .map((actor, index) => (
                  <div
                    className="posterCard__info__credit"
                    key={`${actor.id}-${actor.character || index}`}
                  >
                    <img
                      className="posterCard__info__credits__img"
                      src={`https://image.tmdb.org/t/p/w200${actor.profile_path}`}
                      alt={actor.name}
                    />
                    <h5 className="posterCard__info__credits__name1">
                      {actor.character}
                    </h5>
                    <h5 className="posterCard__info__credits__name2">
                      {actor.name}
                    </h5>
                  </div>
                ))}
            </div>
          </>
        )}
      </div>

      <div className="posterCard__overview">
        {crewMembers?.filter((member) => member.profile_path).length > 0 && (
          <>
            <h2 className="posterCard__overview__title">Crew</h2>
            <div className="posterCard__info__credits">
              {crewMembers
                .filter((member) => member.profile_path)
                .map((member, index) => (
                  <div key={`${member.id}-${member.job || index}`}>
                    <img
                      className="posterCard__info__credits__img"
                      src={`https://image.tmdb.org/t/p/w200${member.profile_path}`}
                      alt={member.name}
                    />
                    <h5 className="posterCard__info__credits__name1">
                      {member.name}
                    </h5>
                    <h5 className="posterCard__info__credits__name2">
                      {member.job}
                    </h5>
                  </div>
                ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default CreditsCard;
