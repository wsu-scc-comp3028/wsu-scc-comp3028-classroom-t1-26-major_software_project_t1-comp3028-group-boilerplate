let profiles = [];
let nextProfileId = 1;

function validateProfileInput({ fullName, studentId, degree, careerObjective }) {
  const errors = [];

  if (!fullName?.trim()) errors.push('Full name is required.');
  if (!studentId?.trim()) errors.push('Student ID is required.');
  if (!degree?.trim()) errors.push('Degree is required.');
  if (!careerObjective?.trim()) errors.push('Career objective is required.');

  return errors;
}

export async function getMyProfile(req, res, next) {
  try {
    const profile = profiles.find((item) => item.userid === req.user.userid);

    if (!profile) {
      return res.redirect('/profile/create');
    }

    return res.render('profile-view', {
      title: 'My Profile',
      profile,
      errors: []
    });
  } catch (error) {
    next(error);
  }
}

export async function getCreateProfile(req, res, next) {
  try {
    const existing = profiles.find((item) => item.userid === req.user.userid);

    if (existing) {
      return res.redirect('/profile');
    }

    return res.render('profile-form', {
      title: 'Create Profile',
      formTitle: 'Create Your Profile',
      action: '/profile/create',
      profile: {
        fullname: '',
        studentid: '',
        degree: '',
        careerobjective: ''
      },
      errors: []
    });
  } catch (error) {
    next(error);
  }
}

export async function createProfile(req, res, next) {
  try {
    const { fullName, studentId, degree, careerObjective } = req.body;
    const errors = validateProfileInput({ fullName, studentId, degree, careerObjective });

    if (errors.length > 0) {
      return res.status(400).render('profile-form', {
        title: 'Create Profile',
        formTitle: 'Create Your Profile',
        action: '/profile/create',
        profile: {
          fullname: fullName,
          studentid: studentId,
          degree,
          careerobjective: careerObjective
        },
        errors
      });
    }

    const existing = profiles.find((item) => item.userid === req.user.userid);

    if (existing) {
      return res.status(400).render('profile-form', {
        title: 'Create Profile',
        formTitle: 'Create Your Profile',
        action: '/profile/create',
        profile: {
          fullname: fullName,
          studentid: studentId,
          degree,
          careerobjective: careerObjective
        },
        errors: ['A profile already exists for this account.']
      });
    }

    const duplicateStudentId = profiles.find(
      (item) => item.studentid === studentId.trim()
    );

    if (duplicateStudentId) {
      return res.status(400).render('profile-form', {
        title: 'Create Profile',
        formTitle: 'Create Your Profile',
        action: '/profile/create',
        profile: {
          fullname: fullName,
          studentid: studentId,
          degree,
          careerobjective: careerObjective
        },
        errors: ['This student ID is already in use.']
      });
    }

    const profile = {
      profileid: nextProfileId++,
      userid: req.user.userid,
      fullname: fullName.trim(),
      studentid: studentId.trim(),
      degree: degree.trim(),
      careerobjective: careerObjective.trim()
    };

    profiles.push(profile);

    return res.redirect('/profile');
  } catch (error) {
    next(error);
  }
}

export async function getEditProfile(req, res, next) {
  try {
    const profile = profiles.find((item) => item.userid === req.user.userid);

    if (!profile) {
      return res.redirect('/profile/create');
    }

    return res.render('profile-form', {
      title: 'Edit Profile',
      formTitle: 'Edit Your Profile',
      action: '/profile/edit',
      profile,
      errors: []
    });
  } catch (error) {
    next(error);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const { fullName, studentId, degree, careerObjective } = req.body;
    const errors = validateProfileInput({ fullName, studentId, degree, careerObjective });

    if (errors.length > 0) {
      return res.status(400).render('profile-form', {
        title: 'Edit Profile',
        formTitle: 'Edit Your Profile',
        action: '/profile/edit',
        profile: {
          fullname: fullName,
          studentid: studentId,
          degree,
          careerobjective: careerObjective
        },
        errors
      });
    }

    const profile = profiles.find((item) => item.userid === req.user.userid);

    if (!profile) {
      return res.redirect('/profile/create');
    }

    const duplicateStudentId = profiles.find(
      (item) => item.studentid === studentId.trim() && item.userid !== req.user.userid
    );

    if (duplicateStudentId) {
      return res.status(400).render('profile-form', {
        title: 'Edit Profile',
        formTitle: 'Edit Your Profile',
        action: '/profile/edit',
        profile: {
          fullname: fullName,
          studentid: studentId,
          degree,
          careerobjective: careerObjective
        },
        errors: ['This student ID is already in use.']
      });
    }

    profile.fullname = fullName.trim();
    profile.studentid = studentId.trim();
    profile.degree = degree.trim();
    profile.careerobjective = careerObjective.trim();

    return res.redirect('/profile');
  } catch (error) {
    next(error);
  }
}

export async function deleteProfile(req, res, next) {
  try {
    profiles = profiles.filter((item) => item.userid !== req.user.userid);
    return res.redirect('/profile/create');
  } catch (error) {
    next(error);
  }
}