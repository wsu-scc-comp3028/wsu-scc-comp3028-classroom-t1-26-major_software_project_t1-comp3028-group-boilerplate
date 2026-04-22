
/**
 * Renders the index page with the specified title.
 * 
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 * @param {Function} next - The next middleware function.
 * @returns {Promise<void>} - A promise that resolves when the rendering is complete.
 */

export function loginPage(req, res, next) {
    res.redirect('/student');
} //login page is the student dashboard for now, but we can change it later to a login page

