console.log('==============================');
console.log('CareerLaunch Prototype Test Plan');
console.log('==============================\n');

const tests = [
  {
    id: 'AUTH-01',
    name: 'Signup with valid student details',
    steps: [
      'Go to /auth/signup',
      'Enter a new university email',
      'Enter a valid password',
      'Confirm the password',
      'Submit the form'
    ],
    expected: [
      'Temporary user is created in memory with role = student',
      'Password is hashed with bcrypt',
      'JWT token is stored in an httpOnly cookie',
      'User is redirected to /profile'
    ]
  },
  {
    id: 'AUTH-02',
    name: 'Login with valid credentials',
    steps: [
      'Go to /auth/login',
      'Enter existing student email and password',
      'Submit the form'
    ],
    expected: [
      'JWT token is created with 1 hour expiry',
      'JWT token is stored in an httpOnly cookie',
      'User is redirected to /profile'
    ]
  },
  {
    id: 'PROFILE-01',
    name: 'Create profile',
    steps: [
      'Login as student',
      'Go to /profile/create',
      'Enter full name, student ID, degree, and career objective',
      'Submit the form'
    ],
    expected: [
      'Profile is stored in memory',
      'User is redirected to /profile',
      'Profile details display correctly'
    ]
  },
  {
    id: 'PROFILE-02',
    name: 'Edit profile',
    steps: [
      'Login as student',
      'Go to /profile/edit',
      'Update one or more fields',
      'Submit the form'
    ],
    expected: [
      'Profile is updated in memory',
      'User is redirected to /profile',
      'Updated values display correctly'
    ]
  },
  {
    id: 'PROFILE-03',
    name: 'Delete profile',
    steps: [
      'Login as student',
      'Go to /profile',
      'Click Delete Profile',
      'Confirm delete'
    ],
    expected: [
      'Profile is removed from memory',
      'User is redirected to /profile/create'
    ]
  },
  {
    id: 'AUTH-03',
    name: 'Logout',
    steps: [
      'Login as student',
      'Go to /profile',
      'Click Logout'
    ],
    expected: [
      'JWT cookie is cleared',
      'User is redirected to /auth/login'
    ]
  }
];

for (const test of tests) {
  console.log(`${test.id} - ${test.name}`);
  console.log('Steps:');
  test.steps.forEach((step, index) => {
    console.log(`  ${index + 1}. ${step}`);
  });

  console.log('Expected:');
  test.expected.forEach((item, index) => {
    console.log(`  ${index + 1}. ${item}`);
  });

  console.log('');
}

console.log('Note: Prototype data is stored only in memory and resets when the server restarts.');
console.log('Total tests:', tests.length);