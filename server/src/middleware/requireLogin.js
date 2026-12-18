/**
 * @file server/src/middleware/requireLogin.js
 * @brief Checks for a session user before allowing access to protected API routes.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

/**
 * @brief Allows requests with a session user ID and sends a JSON 401 otherwise.
 * @param req Express request containing the session.
 * @param res Express response used for authentication errors.
 * @param next Express continuation called for authenticated requests.
 */
export default function requireLogin(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ errors: ['Please log in first.'] });
  }
  next(); // logged in: carry on to the route
}