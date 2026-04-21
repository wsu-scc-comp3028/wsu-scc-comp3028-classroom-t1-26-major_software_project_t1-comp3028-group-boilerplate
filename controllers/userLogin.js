export async function showLoginPage(req, res, next) {
    res.render('userLogin', {
        title: 'User Login',
        error: null,
        formData: {}
    });
}

export async function loginUser(req, res, next) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.render('userLogin', {
                title: 'User Login',
                error: 'Email and password are required.',
                formData: { email }
            });
        }

        // Temporary login logic for now
        // Replace this later with real database checking
        if (email === 'student@test.com' && password === 'password123') {
            return res.send('Login successful');
        }

        return res.render('userLogin', {
            title: 'User Login',
            error: 'Invalid email or password.',
            formData: { email }
        });
    } catch (error) {
        next(error);
    }
}