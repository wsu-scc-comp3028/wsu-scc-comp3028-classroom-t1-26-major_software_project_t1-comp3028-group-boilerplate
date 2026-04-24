import pool from '../database/index.js';

//Get all skills for a profile 
const getSkillsByProfileID = async (profileID) => {
    const result = await pool.query(
        `SELECT * FROM skills WHERE profileID = $1 ORDER BY createdAt DESC`, 
        [profileID]
    );
    return result.rows;
};

//Get a single skill by skillID
const getSkillByID = async (skillID) => {
    const result = await pool.query(
        `SELECT * FROM skills WHERE skillID = $1`, 
        [skillID]
    );
    return result.rows[0];
};

//Create a new skill 
const createSkill = async (profileID, skillName, category, proficiency) => {
    const result = await pool.query(
        `INSERT INTO skills (profileID, skillName, category, proficiency)
        VALUES ($1, $2, $3, $4)
        RETURNING *`,
        [profileID, skillName, category, proficiency]
    );
    return result.rows[0];
};

//Update a skill 
const updateSkill = async (skillID, skillName, category, proficiency) => {
    const result = await pool.query(
        `UPDATE skills
        SET skillName = $1, category = $2, proficiency = $3
        WHERE skillID = $4
        RETURNING *`,
        [skillName, category, proficiency, skillID]
    );
    return result.rows[0];
};

//Delete a skill 
const deleteSkill = async (skillID) => {
    await pool.query(
        `DELETE FROM skills WHERE skillID = $1`,
        [skillID]
    );
};

export {
    getSkillsByProfileID, 
    getSkillByID, 
    createSkill, 
    updateSkill, 
    deleteSkill
};