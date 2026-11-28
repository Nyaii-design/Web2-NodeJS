const crypto = require("crypto");

// Egyszerű CSRF-védelem: minden űrlap egy titkos tokent küld, amit a munkamenetben tárolt értékkel hasonlítunk össze.
module.exports = (req, res, next) => {
    if (!req.session.csrf) {
        req.session.csrf = crypto.randomBytes(24).toString("hex");
    }
    res.locals.csrf = req.session.csrf;
    if (req.method === "POST" && (!req.body || req.body._csrf !== req.session.csrf)) {
        return res.status(403).render("error", { message: "Érvénytelen kérés, töltse újra az oldalt, és próbálja újra." });
    }
    next();
};
