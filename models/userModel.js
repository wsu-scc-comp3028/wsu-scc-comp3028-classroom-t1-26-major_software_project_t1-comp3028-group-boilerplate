import pool from '../database/index.js';

//Save new users to the database 
const createUser = async (email, passwordHash, role) => {
    const result = await pool.query(
        `INSERT INTO users (email, passwordHash, role)
        VALUES ($1, $2, $3)
        RETURNING *`, 
        [email, passwordHash, role]
    );
    return result.rows[0];
};

//Find a user by their email 
const findUserByEmail = async (email) => {
    const result = await pool.query(
        `SELECT * FROM users WHERE email = $1`, 
        [email]
    );
    return result.rows[0];
}

export { createUser, findUserByEmail };