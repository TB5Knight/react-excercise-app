import React, { useState } from "react";
import DurationExercise from "./components/DurationExercise";
import RepetitionExercise from "./components/RepetitionExercise";
import "./App.css";

//chatgpt reference for help with the switch statement: https://chatgpt.com/?oai-dm=1

// Main screen component that renders both types of exercises
function App() {
//useState to track the current exercise type (duration or repetition)
const [selectedExercise, setSelectedExercise] = useState(null);

//the component should render that exercise's component based on the type, with the three exercise name at the top of the screen.
//exercise name is passed as a prop to the exercise component and displayed at the top of the screen
  return (
    <div className="App">
      <h1>Stay Fit</h1>
      {!selectedExercise ? (
        <div>
          <button onClick={() => setSelectedExercise("Jump Rope")}>
           Jump Rope
          </button>

          <button onClick={() => setSelectedExercise("Leg Raises")}>
            Leg Raises 
          </button>

          <button onClick={() => setSelectedExercise("Running")}>
            Running
          </button>
        </div>

//switch statement to render the appropriate component based on the selected exercise type
      ) : selectedExercise === "Jump Rope" || selectedExercise === "Running" ? (
        <DurationExercise name={selectedExercise} />
      ) : (
        <RepetitionExercise name={selectedExercise} />
      )}
    </div>

  );
}
export default App;