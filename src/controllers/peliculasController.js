import Pelicula from "../models/peliculamodel.js";

async function getAllPeliculas(req, res) {
  try {
    const dades = await Pelicula.find().sort({ createdAt: -1 });
    res.json({
      total: dades.length,
      dades: dades,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
}

async function getPeliculaById(req, res) {
  try {
    const dada = await Pelicula.findById(req.params.id);
    if (!dada) {
      return res.status(404).json({
        error: "Pelicula no encontrada",
        id: req.params.id,
      });
    }
    res.status(200).json({
      dato: dada,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
}

async function createPelicula(req, res) {
  try {
    const nova = await Pelicula.create(req.body);
    res.status(201).json(nova);
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
}

async function editPelicula(req, res) {
  try {
    const actualitzada = await Pelicula.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    );
    if (!actualitzada) {
      return res
        .status(404)
        .json({ error: "Pelicula no trobada", id: req.params.id });
    }
    res.json(actualitzada);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function deleteCerveza(req, res) {
  try {
    const eliminada = await Pelicula.findByIdAndDelete(req.params.id);
    if (!eliminada) {
      return res
        .status(404)
        .json({ error: "Pelicula no trobada", id: req.params.id });
    }
    res.status(204).send(); // 204 No Content: èxit sense cos
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export {
  getAllPeliculas,
  createPelicula,
  getPeliculaById,
  editPelicula,
  deleteCerveza,
};
