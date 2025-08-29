import mongoose from "mongoose";

const pokemonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true },
  level: { type: Number, required: true },
  imageUrl: { type: String, required: true },
  description: { type: String, required: true },
});

export default mongoose.model("Pokemon", pokemonSchema);
