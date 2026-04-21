import jwt from 'jsonwebtoken';

// Check for user identity
const authMiddleware = (req, res, next) => {
    try {
        //Get the token from the cookie 
        const token = req.cookies.token; 

        //Check if token exists
        if (!token) {
            return res.status(401).redirect('/auth/login');
        }

        //Verify the token is valid
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();

    } catch (err) {
        return res.status(401).redirect('/auth/login');
    }
};

//Check for user permission
export const requireRole = (roles) => {
    return (req, res, next) => {
        if(!roles.includes(req.user.role)) {
            return res.status(403).render('error', {
                title: 'Error', 
                message: 'You do not have permission to access this page'
            });
        }
        next();
    };
}; 

export default authMiddleware;