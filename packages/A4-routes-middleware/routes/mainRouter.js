const router = require("express").Router();
const { isLoggedIn, isAdmin } = require("../middleware/auth");
const page = require("../controllers/pageController");
const auth = require("../controllers/authController");
const contact = require("../controllers/contactController");
const film = require("../controllers/filmController");

// Az aszinkron kezelők hibáit a hibakezelő middleware kapja meg
const w = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// Nyilvános oldalak
router.get("/", w(page.home));
router.get("/adatbazis", w(page.adatbazis));
router.get("/kapcsolat", contact.kapcsolatGet);
router.post("/kapcsolat", w(contact.kapcsolatPost));

// Autentikáció
router.get("/register", auth.registerGet);
router.post("/register", w(auth.registerPost));
router.get("/login", auth.loginGet);
router.post("/login", w(auth.loginPost));
router.post("/logout", auth.logout);

// Csak bejelentkezve
router.get("/uzenetek", isLoggedIn, w(contact.uzenetek));
router.get("/diagram", isLoggedIn, w(page.diagram));

// Csak admin: CRUD a filmekhez
router.get("/filmek", isAdmin, w(film.index));
router.get("/filmek/uj", isAdmin, film.ujGet);
router.post("/filmek/uj", isAdmin, w(film.ujPost));
router.get("/filmek/:id/szerkeszt", isAdmin, w(film.szerkesztGet));
router.post("/filmek/:id/szerkeszt", isAdmin, w(film.szerkesztPost));
router.post("/filmek/:id/torles", isAdmin, w(film.torles));

module.exports = router;
