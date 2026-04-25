export default function notFound(req, res) {
  res.status(404).render('error', {
    title: 'Page Not Found',
    message: 'Sorry, the page you requested was not found.'
  });
}