import "dotenv/config";
import express from "express";
import cors from "cors";
import peliculasRouter from "./routes/peliculasRoutes.js";
import connectDB from "./config/db.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use("/api/peliculas", peliculasRouter);

app.get("/api", (req, res) => {
  res.json({
    missatge: "Benvingut a la api de prova",
    versio: "1.0.0",
    endpoints: "/peliculas",
  });
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puero ${PORT}`);
  });
});
