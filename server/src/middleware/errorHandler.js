export function errorHandler(err, req, res, next) {
  if (err.code === 11000) return res.status(409).json({ message: 'That email is already registered' });
  if (['ValidationError', 'CastError'].includes(err.name)) return res.status(400).json({ message: err.message });
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: err.expose && status < 500 ? err.message : 'Request failed' });
}