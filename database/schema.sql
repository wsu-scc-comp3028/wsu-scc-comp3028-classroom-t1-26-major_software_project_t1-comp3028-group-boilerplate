CREATE TABLE users (
    userID SERIAL PRIMARY KEY, 
    email VARCHAR(255) UNIQUE NOT NULL, 
    passwordHash VARCHAR(255) NOT NULL, 
    role VARCHAR(50) NOT NULL CHECK (role IN ('student', 'mentor', 'advisor')),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE profiles (
    profileID SERIAL PRIMARY KEY, 
    userID INTEGER REFERENCES users(userID) ON DELETE CASCADE, 
    firstName VARCHAR(100) NOT NULL, 
    lastName VARCHAR(100) NOT NULL, 
    degreeProgram VARCHAR(255), 
    yearOfStudy INTEGER, 
    bio TEXT, 
    socialURL VARCHAR(500), 
    profilePhoto VARCHAR(500), 
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE skills (
    skillID SERIAL PRIMARY KEY, 
    profileID INTEGER REFERENCES profiles(profileID) ON DELETE CASCADE, 
    skillName VARCHAR(100), 
    category VARCHAR(50) CHECK (category IN ('technical', 'soft')), 
    proficiency VARCHAR(50) CHECK (proficiency IN ('beginner', 'intermediate', 'advanced')), 
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE achievements (
    achievementID SERIAL PRIMARY KEY, 
    profileID INTEGER REFERENCES profiles(profileID) ON DELETE CASCADE, 
    title VARCHAR(255), 
    description TEXT,
    filePath VARCHAR(500), 
    fileType VARCHAR(50) CHECK (fileType IN ('pdf', 'jpg', 'png')), 
    verified BOOLEAN DEFAULT false, 
    achievedAt DATE, 
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE milestones (
    milestoneID SERIAL PRIMARY KEY, 
    profileID INTEGER REFERENCES profiles(profileID) ON DELETE CASCADE, 
    title VARCHAR(255), 
    description TEXT, 
    isCompleted BOOLEAN DEFAULT false, 
    dueDate DATE, 
    completedAt TIMESTAMP, 
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS notifications (
  notification_id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  message TEXT NOT NULL,
  type VARCHAR(50) DEFAULT 'general',
  status VARCHAR(20) DEFAULT 'unread',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);