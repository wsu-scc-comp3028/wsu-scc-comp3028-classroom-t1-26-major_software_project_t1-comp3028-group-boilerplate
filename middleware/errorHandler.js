export default function errorHandler(err, req, res, next) {
  console.error(err);

  res.status(err.status || 500).render('error', {
    title: 'Application Error',
    message: err.message || 'Something went wrong.'
  });
}