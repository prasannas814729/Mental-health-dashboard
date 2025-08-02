import "./App.css";
import MoodTracker from "./components/MoodTracker";
import PomodoroTimer from "./components/WorkingTime";
import DailyJournal from "./components/DailyJournal";
import BreathingExercise from "./components/BreathingExercise";
import QuoteCard from "./components/QuoteCard";

function App() {
  return (
    <div className="App">
      <h1>Mental Health & Productivity Dashboard</h1>
      <QuoteCard />
      <MoodTracker />
      <PomodoroTimer />
      <DailyJournal />
      <BreathingExercise />
    </div>
  );
}

export default App;

  
