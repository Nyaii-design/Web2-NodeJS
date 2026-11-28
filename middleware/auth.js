// Be van-e jelentkezve a felhasználó?
exports.isLoggedIn = (req, res, next) => {
    if (req.session.user) return next();
    req.session.message = "Az oldal megtekintéséhez jelentkezzen be!";
    res.redirect("/login");
};

// Admin-e a bejelentkezett felhasználó?
exports.isAdmin = (req, res, next) => {
    if (req.session.user && req.session.user.role === "admin") return next();
    res.status(403).render("error", { message: "Ehhez az oldalhoz csak admin férhet hozzá." });
};
