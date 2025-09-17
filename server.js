import express from "express";
import bodyParser from "body-parser";
import fs from "fs";

const app = express();
app.use(bodyParser.json());
app.use(express.static("public")); // sirve tu index.html

const DATA_FILE = "encuestas.json";

// Cargar encuestas guardadas
let encuestas = [];
if (fs.existsSync(DATA_FILE)) {
  encuestas = JSON.parse(fs.readFileSync(DATA_FILE));
}

// Guardar nueva encuesta
app.post("/api/encuestas", (req, res) => {
  encuestas.push(req.body);
  fs.writeFileSync(DATA_FILE, JSON.stringify(encuestas, null, 2));
  res.json({ message: "Encuesta guardada con éxito" });
});

// Ver todas las encuestas en JSON
app.get("/api/encuestas", (req, res) => res.json(encuestas));

// Ver respuestas en tabla
app.get("/respuestas", (req, res) => {
  let html = `
    <html>
      <head>
        <title>Respuestas Encuesta</title>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body class="bg-black text-white p-6">
        <h1 class="text-2xl font-bold mb-4">📊 Respuestas de la Encuesta</h1>
        <table class="table-auto w-full border border-gray-700">
          <thead>
            <tr class="bg-gray-800">
              <th class="p-2 border border-gray-700">Nombre</th>
              <th class="p-2 border border-gray-700">Apellido</th>
              <th class="p-2 border border-gray-700">Edad</th>
              <th class="p-2 border border-gray-700">Opinión</th>
              <th class="p-2 border border-gray-700">Juegos</th>
            </tr>
          </thead>
          <tbody>
            ${encuestas.map(e => `
              <tr class="hover:bg-gray-700">
                <td class="p-2 border border-gray-700">${e.nombre}</td>
                <td class="p-2 border border-gray-700">${e.apellido}</td>
                <td class="p-2 border border-gray-700">${e.edad}</td>
                <td class="p-2 border border-gray-700">${e.opinion}</td>
                <td class="p-2 border border-gray-700">${e.juegos.join(", ")}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </body>
    </html>
  `;
  res.send(html);
});

// Iniciar servidor
app.listen(3000, () => console.log("Servidor corriendo en http://localhost:3000"));
