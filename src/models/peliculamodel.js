import mongoose from "mongoose";

const peliculaSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, "El titulo es requerido"],
      trim: true,
    },
    titulo: {
      type: String,
      required: true,
      trim: true,
    },
    director: {
      type: String,
      required: true,
      trim: true,
    },
    anio: {
      type: Number,
      required: true,
      trim: true,
    },
    genero: {
      type: String,
      required: true,
      trim: true,
    },
    sinopsis: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Pelicula", peliculaSchema);
