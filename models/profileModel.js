import pool from '../database/index.js';

//Create a new profile 
const createProfile = async (userID, firstName, lastName, degreeProgram, yearOfStudy, bio, socialURL) => {
    const result = await pool.query(
        `INSERT INTO profiles (userID, firstName, lastName, degreeProgram, yearOfStudy, bio, socialURL)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *`, 
        [userID, firstName, lastName, degreeProgram, yearOfStudy, bio, socialURL]
    );
    return result.rows[0];
};

//Get a profile by userID 
const getProfileByUserID = async (userID) => {
    const result = await pool.query(
        `SELECT * FROM profiles WHERE userID = $1`, 
        [userID]
    );
    return result.rows[0];
};

//Get a profile by profileID 
const getProfileByID = async (profileID) => {
    const result = await pool.query(
        `SELECT * FROM profiles WHERE profileID = $1`, 
        [profileID]
    );
    return result.rows[0];
};

//Update a profile 
const updateProfile = async (profileID, firstName, lastName, degreeProgram, yearOfStudy, bio, socialURL) => {
    const result = await pool.query(
        `UPDATE profiles
        SET firstName = $1, lastName = $2, degreeProgram = $3, yearOfStudy = $4, bio = $5, socialURL = $6, updatedAt = CURRENT_TIMESTAMP
        WHERE profileID = $7
        RETURNING *`, 
        [firstName, lastName, degreeProgram, yearOfStudy, bio, socialURL, profileID]
    );
    return result.rows[0];
};

//Update profile photo 
const updateProfilePhoto = async (profileID, profilePhoto) => {
    const result = await pool.query(
        `UPDATE profiles
        SET profilePhoto = $1, updatedAt = CURRENT_TIMESTAMP
        WHERE profileID = $2
        RETURNING *`, 
        [profilePhoto, profileID]
    );
    return result.rows[0];
};

// Delete a profile and all associated data 
const deleteProfile = async (userID) => {
    await pool.query(
        `DELETE FROM users WHERE userID = $1`, 
        [userID]
    );
};

//Get all student profiles (for mentors and advisors)
const getAllStudentProfiles = async () => {
    const result = await pool.query(
        `SELECT profiles.*, users.email
        FROM profiles
        JOIN users ON profiles.userID = users.userID
        WHERE users.role = 'student'`
    );
    return result.rows;
};

export {
    createProfile, 
    getProfileByUserID, 
    getProfileByID, 
    updateProfile, 
    updateProfilePhoto, 
    deleteProfile, 
    getAllStudentProfiles
};

