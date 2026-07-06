module.exports = function(req, res, next) {
    const user = req.headers.user;

    if (!user) {
        return res.status(401).json({ message: "Non autorisé" });
    }

    req.user = JSON.parse(user);
    next();
};