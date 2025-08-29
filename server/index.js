import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Pokemon from "./models/Pokemon.js";

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a MongoDB local
mongoose
  .connect("mongodb://127.0.0.1:27017/pokemondb")
  .then(() => console.log("✅ MongoDB conectado"))
  .catch((err) => console.error("❌ Error MongoDB", err));

// Rutas CRUD
app.get("/api/pokemons", async (req, res) => {
  const pokemons = await Pokemon.find();
  res.json(pokemons);
});

app.get("/api/pokemons/:id", async (req, res) => {
  const pokemon = await Pokemon.findById(req.params.id);
  if (!pokemon) return res.status(404).json({ error: "Pokemon no encontrado" });
  res.json(pokemon);
});

app.post("/api/pokemons", async (req, res) => {
  const poke = new Pokemon(req.body);
  await poke.save();
  res.status(201).json(poke);
});

app.put("/api/pokemons/:id", async (req, res) => {
  const updated = await Pokemon.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
});

app.delete("/api/pokemons/:id", async (req, res) => {
  await Pokemon.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

// Seed inicial
Pokemon.countDocuments().then((count) => {
  if (count === 0) {
    Pokemon.create([
      {
        name: "Pikachu",
        type: "Eléctrico",
        level: 25,
        imageUrl:
          "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
        description: "Un ratón eléctrico muy amistoso.",
      },
      {
        name: "Charmander",
        type: "Fuego",
        level: 15,
        imageUrl:
          "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png",
        description: "Lagarto de fuego, evoluciona en Charizard.",
      },
    ]);
  }
});

app.listen(4000, () =>
  console.log("Servidor corriendo en http://localhost:4000")
);
