// ================================
// Rent Car API Server (No MongoDB)
// Built with Node.js + Express only
// ================================

const express = require("express");
const cors = require("cors");

const app = express();

// ========== Middleware ==========
app.use(cors());
app.use(express.json());

// ================================
//  Fake "Database" (In-Memory Data)
// ================================
let cars = [];
let comments = [];

// Helper: unique ID yaratish
function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

// ================================
//            CAR ROUTES
// ================================

// Get all cars
app.get("/api/cars", (req, res) => {
  res.json(cars);
});

// Get single car by id
app.get("/api/cars/:id", (req, res) => {
  const car = cars.find(c => c.id === req.params.id);
  if (!car) return res.status(404).json({ message: "Car not found" });
  res.json(car);
});

// Get cars by category
app.get("/api/cars/category/:category", (req, res) => {
  const category = req.params.category.toLowerCase();
  const filteredCars = cars.filter(c => c.category?.toLowerCase() === category);

  if (filteredCars.length === 0) {
    return res.status(404).json({ message: "No cars found in this category" });
  }

  res.json(filteredCars);
});

// Add new car
app.post("/api/cars", (req, res) => {
  const newCar = { id: generateId(), ...req.body };
  cars.push(newCar);
  res.status(201).json(newCar);
});

// Update existing car
app.put("/api/cars/:id", (req, res) => {
  const index = cars.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Car not found" });

  cars[index] = { ...cars[index], ...req.body };
  res.json(cars[index]);
});

// Delete car
app.delete("/api/cars/:id", (req, res) => {
  const index = cars.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Car not found" });

  cars.splice(index, 1);
  res.json({ message: "Car deleted successfully" });
});

// ================================
//          COMMENT ROUTES
// ================================

// Get comments by carId
app.get("/api/comments/:carId", (req, res) => {
  const carComments = comments
    .filter(c => c.carId === req.params.carId)
    .sort((a, b) => b.createdAt - a.createdAt);
  res.json(carComments);
});

// Add a new comment
app.post("/api/comments", (req, res) => {
  const newComment = {
    id: generateId(),
    carId: req.body.carId,
    author: req.body.author || "Anonymous",
    text: req.body.text,
    createdAt: new Date(),
  };
  comments.push(newComment);
  res.status(201).json(newComment);
});

// ================================
//           SERVER START
// ================================
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚗 RentCar API Server is running on http://localhost:${PORT}`);
});
