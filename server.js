const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let workouts = [];

app.post("/api/workouts", (req, res) => {
    const { date, exercise, duration, caloriesBurned, notes } = req.body;
    
    if(!date || !exercise || !duration || caloriesBurned == undefined){
        return res.status(400).json({ message: "All required workouts"});
    }

    const newWorkout = {
    id: Date.now(),
    date: Date.now(),
    exercise: String(exercise),
    caloriesBurned,
    notes: notes || [],
    duration,
    createdAt: new Date().toISOString(),
};

  workouts.push(newWorkout);
  res.status(201).json({ message: "Workout added!", data: newWorkout });
});


app.get("/api/workouts", (req, res) => {
  res.json(workouts);
});


app.put("/api/workouts/:id", (req, res) => {
  const { id } = req.params;
  const {  duration, caloriesBurned, notes, exercise } = req.body;

  const workout = workouts.find((w) => w.id == id);

  if (!workout) return res.status(404).json({ error: "Invalid data" });
  if (duration) workout.duration = duration;
  if(caloriesBurned) workout.caloriesBurned = caloriesBurned;
  if(notes) workout.notes = notes;
  if(exercise) workout.exercise = exercise;

  res.json({ message: "Workout updated!", data: workout });
});


app.delete("/api/workouts/:id", (req, res) => {
  const { id } = req.params;

  const index = workouts.findIndex((w) => w.id == id);
  if (index === -1) return res.status(404).json({ error: "Workout not found" });

  workouts.splice(index, 1);
  res.json({ message: "Workout deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});