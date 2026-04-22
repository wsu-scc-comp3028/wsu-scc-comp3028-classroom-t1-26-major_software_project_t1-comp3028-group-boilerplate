let profile = {
    name: 'John Smith',
    bio: 'Aspiring software developer.',
    education: 'Bachelor of Information Technology'
};

export async function showUpdateProfilePage(req, res, next) {
    res.render('updateProfile', {
        title: 'Update Profile Information',
        error: null,
        success: null,
        formData: profile
    });
}

export async function updateProfile(req, res, next) {
    try {
        const { name, bio, education } = req.body;

        if (!name || !bio || !education) {
            return res.render('updateProfile', {
                title: 'Update Profile Information',
                error: 'All fields are required.',
                success: null,
                formData: { name, bio, education }
            });
        }

        profile = {
            name,
            bio,
            education
        };

        return res.render('updateProfile', {
            title: 'Update Profile Information',
            error: null,
            success: 'Profile updated successfully.',
            formData: profile
        });
    } catch (error) {
        next(error);
    }
}