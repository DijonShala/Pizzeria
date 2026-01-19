export const isAdmin = (req, res, next) => {
  console.log('req.payload:', req.payload); // should show your token payload
  if (!req.payload || req.payload.role !== 'admin') {
    return res.status(403).json({ message: 'Admins only' });
  }
  next();
};
