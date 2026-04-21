import bcrypt from 'bcrypt';

const registeredUsers = [];

export async function showRegisterPage(req, res, next) {
    res.render('userRegistration', {
        title: 'User Registration',
        error: null,
        formData: {}
    });
}

export async function registerUser(req, res, next) {
    try {
        const { name, email, password, confirmPassword } = req.body;

        if (!name || !email || !password || !confirmPassword) {
            return res.render('userRegistration', {
                title: 'User Registration',
                error: 'All fields are required.',
                formData: { name, email }
            });
        }

        if (password !== confirmPassword) {
            return res.render('userRegistration', {
                title: 'User Registration',
                error: 'Passwords do not match.',
                formData: { name, email }
            });
        }

        const existingUser = registeredUsers.find(user => user.email === email);

        if (existingUser) {
            return res.render('userRegistration', {
                title: 'User Registration',
                error: 'Email already exists.',
                formData: { name, email }
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        registeredUsers.push({
            id: registeredUsers.length + 1,
            name,
            email,
            password: hashedPassword,
            role: 'student'
        });

        res.send('Registered successfully');
    } catch (error) {
        next(error);
    }
}