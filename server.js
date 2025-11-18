const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();
const PORT = 3000;

// Array af varer med ID
const varer = [
  { id: 1, navn: "Laptop", pris: 8999 },
  { id: 2, navn: "Mus", pris: 299 },
  { id: 3, navn: "Tastatur", pris: 599 },
  { id: 4, navn: "Skærm", pris: 2499 },
  { id: 5, navn: "Webcam", pris: 799 },
];

// Konfigurer Pug som view engine
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Konfigurer session
app.use(
  session({
    secret: "indkobskurv-secret-key",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false },
  })
);

// Endpoint til at vise alle varer og indkøbskurv
app.get("/", (req, res) => {
  // Initialiser indkøbskurv hvis den ikke findes
  if (!req.session.indkobskurv) {
    req.session.indkobskurv = [];
  }

  res.render("index", {
    varer: varer,
    indkobskurv: req.session.indkobskurv,
  });
});

// Endpoint til at tilføje vare til indkøbskurv
app.get("/indkobskurv/:id", (req, res) => {
  const vareId = parseInt(req.params.id);

  // Find varen i varer arrayet
  const vare = varer.find((v) => v.id === vareId);

  if (vare) {
    // Initialiser indkøbskurv hvis den ikke findes
    if (!req.session.indkobskurv) {
      req.session.indkobskurv = [];
    }

    // Tilføj vare til indkøbskurv
    req.session.indkobskurv.push(vare);
  }

  // Redirect tilbage til forsiden
  res.redirect("/");
});

// Start serveren
app.listen(PORT, () => {
  console.log(`Server kører på http://localhost:${PORT}`);
});
