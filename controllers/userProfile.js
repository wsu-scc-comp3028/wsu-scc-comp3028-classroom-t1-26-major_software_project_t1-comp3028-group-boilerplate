export async function showProfilePage(req, res, next) {
    res.render('userProfile', {
        title: 'Create Professional Profile',
        error: null,
        success: null,
        formData: {}
    });
}

export async function createProfile(req, res, next) {
    try {
        const { name, bio, education } = req.body;

        if (!name || !bio || !education) {
            return res.render('userProfile', {
                title: 'Create Professional Profile',
                error: 'All fields are required.',
                success: null,
                formData: { name, bio, education }
            });
        }

        return res.render('userProfile', {
            title: 'Create Professional Profile',
            error: null,
            success: 'Profile created successfully.',
            formData: { name, bio, education }
        });
    } catch (error) {
        next(error);
    }
}