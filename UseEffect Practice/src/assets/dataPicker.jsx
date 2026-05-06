import { useEffect, useState } from "react";

function Team({ competitor, showWinner }) {
  const team = competitor?.team;
  const logo = team?.logo || team?.logos?.[0]?.href;
  const name = team?.displayName || team?.name || "Team TBD";

  return (
    <article className={`team ${competitor?.winner ? "team-winner" : ""}`}>
      <div className="team-logo-frame">
        {logo ? (
          <img className="team-logo" src={logo} alt={`${name} logo`} />
        ) : (
          <span className="team-logo-fallback">{name.slice(0, 2)}</span>
        )}
      </div>
      <div className="team-details">
        <h3>{name}</h3>
        {showWinner && competitor?.winner && (
          <p className="winner-label">Winner</p>
        )}
      </div>
    </article>
  );
}

function Competition({ competition }) {
  const competitors = competition?.competitors || [];
  const hasWinner = competitors.some((competitor) => competitor.winner);
  const status = competition?.status?.type?.shortDetail;
  const venue = competition?.venue?.fullName;

  return (
    <section className="competition">
      <div className="competition-meta">
        <span>{status || "Matchup"}</span>
        {venue && <span>{venue}</span>}
      </div>
      <div className="teams">
        {competitors.slice(0, 2).map((competitor, index) => (
          <Team
            key={competitor.id || competitor.team?.id || index}
            competitor={competitor}
            showWinner={hasWinner}
          />
        ))}
      </div>
    </section>
  );
}

function SearchUsers() {
  const [scoreboard, setScoreboard] = useState({
    date: "",
    results: null,
    status: "idle",
    error: "",
  });
  const { date, results, status, error } = scoreboard;
  const isLoading = status === "loading";

  const competitions =
    results?.events?.flatMap((event) => event.competitions || []) || [];

  useEffect(() => {
    if (date === "") return;

    fetch(
      `http://site.api.espn.com/apis/site/v2/sports/soccer/usa.1/scoreboard?dates=${date}`,
    )
      .then((res) => res.json())
      .then((results) => {
        setScoreboard({
          date,
          results,
          status: "success",
          error: "",
        });
      })
      .catch((err) => {
        console.error(err);
        setScoreboard({
          date,
          results: null,
          status: "error",
          error: "Could not load the scoreboard. Please try another date.",
        });
      });
  }, [date]);

  return (
    <div className="scoreboard">
      <label className="date-picker">
        <span>Pick a Date</span>
        <input
          type="date"
          onChange={(e) => {
            const nextDate = e.target.value.split("-").join("");

            setScoreboard({
              date: nextDate,
              results: null,
              status: nextDate ? "loading" : "idle",
              error: "",
            });
          }}
        />
      </label>

      {isLoading && <p className="status-message">Loading scoreboard...</p>}
      {error && <p className="status-message error-message">{error}</p>}

      {!isLoading && !error && date && competitions.length === 0 && (
        <p className="status-message">No matchups found for this day.</p>
      )}

      {competitions.length > 0 && (
        <div className="competition-grid">
          {competitions.map((competition) => (
            <Competition key={competition.id} competition={competition} />
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchUsers;
