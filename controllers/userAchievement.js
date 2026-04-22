const achievements = [];

export async function showAchievementPage(req, res, next) {
    res.render('userAchievement', {
        title: 'Upload Achievement',
        error: null,
        success: null,
        achievements,
        formData: {}
    });
}

export async function uploadAchievement(req, res, next) {
    try {
        const { title, fileName } = req.body;

        if (!title || !title.trim() || !fileName || !fileName.trim()) {
            return res.render('userAchievement', {
                title: 'Upload Achievement',
                error: 'Title and file name are required.',
                success: null,
                achievements,
                formData: { title, fileName }
            });
        }

        const trimmedTitle = title.trim();
        const trimmedFileName = fileName.trim();

        const allowedExtensions = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png'];
        const fileExtension = trimmedFileName.split('.').pop().toLowerCase();

        if (!allowedExtensions.includes(fileExtension)) {
            return res.render('userAchievement', {
                title: 'Upload Achievement',
                error: 'Unsupported file format.',
                success: null,
                achievements,
                formData: { title: trimmedTitle, fileName: trimmedFileName }
            });
        }

        achievements.push({
            title: trimmedTitle,
            fileName: trimmedFileName
        });

        return res.render('userAchievement', {
            title: 'Upload Achievement',
            error: null,
            success: 'Achievement uploaded successfully.',
            achievements,
            formData: {}
        });
    } catch (error) {
        next(error);
    }
}