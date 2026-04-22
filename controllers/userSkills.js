const skills = [];

export async function showSkillsPage(req, res, next) {
    res.render('userSkills', {
        title: 'Add Skills to Portfolio',
        error: null,
        success: null,
        skills,
        formData: {}
    });
}

export async function addSkill(req, res, next) {
    try {
        const { skillName } = req.body;

        if (!skillName || !skillName.trim()) {
            return res.render('userSkills', {
                title: 'Add Skills to Portfolio',
                error: 'Skill cannot be empty.',
                success: null,
                skills,
                formData: { skillName }
            });
        }

        const trimmedSkill = skillName.trim();

        const existingSkill = skills.find(
            (skill) => skill.toLowerCase() === trimmedSkill.toLowerCase()
        );

        if (existingSkill) {
            return res.render('userSkills', {
                title: 'Add Skills to Portfolio',
                error: 'Skill already exists.',
                success: null,
                skills,
                formData: { skillName: trimmedSkill }
            });
        }

        skills.push(trimmedSkill);

        return res.render('userSkills', {
            title: 'Add Skills to Portfolio',
            error: null,
            success: 'Skill added successfully.',
            skills,
            formData: {}
        });
    } catch (error) {
        next(error);
    }
}