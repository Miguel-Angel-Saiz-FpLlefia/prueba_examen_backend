import express from "express";
import {
  getAllPeliculas,
  createPelicula,
  getPeliculaById,
  editPelicula,
  deleteCerveza,
} from "../controllers/peliculasController.js";

const peliculasRouter = express.Router();

peliculasRouter.get("/", getAllPeliculas);
peliculasRouter.get("/:id", getPeliculaById);
peliculasRouter.post("/", createPelicula);
peliculasRouter.put("/:id", editPelicula);
peliculasRouter.delete("/:id", deleteCerveza);

export default peliculasRouter;
