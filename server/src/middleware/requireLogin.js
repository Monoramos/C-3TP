export default function requireLogin(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ errors: ['Please log in first.'] });
  }
  next(); // logged in: carry on to the route
}