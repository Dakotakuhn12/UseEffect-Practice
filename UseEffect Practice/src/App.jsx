import SearchUsers from "./assets/dataPicker.jsx";
import "./App.css";

function App() {
  return (
    <main className="scoreboard-page">
      <header className="scoreboard-header">
        <h1>ESPN Scores</h1>
      </header>
      <div className="container">
        <SearchUsers></SearchUsers>
      </div>
    </main>
  );
}

export default App;
