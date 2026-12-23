const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    connectionLimit: 10,
    waitForConnections: true
})

//GetAllUsers
async function getAllUsers() {
    try{
        const rows = await db.execute('SELECT * FROM users');
        console.log(rows[0]);
    }catch(err){
        console.log("Error:", err);
    }
    
}

getAllUsers();

//GetUserById
async function getUserById(user_id) {
    try{
        const id = 'SELECT * FROM users WHERE user_id = ?';
        const [rows] = await db.execute(id, [user_id])
        console.log(rows[0]) || null;
    }catch(err){
        console.log("Error:", err);
    }
}

getUserById(8)

//GetUserByEmail
async function getUserByEmail(email) {
    try{
        const uEmail = 'SELECT * FROM users WHERE email = ?';
        const [rows] = await db.execute(uEmail, [email]);
        console.log(rows) || null;
    }catch(err){
        console.log("Error:", err);
    }
}

getUserByEmail('amit@gmail.com');

//CreateUser
async function createUser(name, email, password, phone, designation, role){
    try{
        const record = 'INSERT INTO users(name, email, password, phone, designation, role) VALUES(?, ?, ?, ?, ?, ?)';
        const [rows] = await db.execute(record, [name, email, password, phone, designation, role]);
        // console.log(rows); rows returns ResultSetHeader object which include insertId, affectedRows, etc.
        console.log(`User created successfully with ID: ${rows.insertId}`)
    }catch(err){
        if(err.code === 'ER_DUP_ENTRY') {
            console.log("Error: Duplicate entry. The email already exists.");
        }else{
            console.log("Error:", err);
        }
    }
}

createUser('Siya', 'Siya01@gmail.com', 'abc_Siya', '1234567890', 'Student', 'Student');

//UpdateUser
async function updateUser(user_id, name, phone, designation){
    try{
        const update = 'UPDATE users SET name = ?, phone = ?, designation = ? WHERE user_id = ?';
        const rows = await db.execute(update, [name, phone, designation, user_id]);
        console.log(rows);
        console.log(`${rows[0].affectedRows} record(s) updated successfully.`);
    }catch(err){
        console.log('Error:', err);
    }
}

updateUser(3, 'Amit Kumar', '9876543210', 'Senior Developer');

//UpdateUserStatus
async function updateUserStatus(user_id, status){
    try{
        const updateStatus = 'UPDATE users SET status = ? WHERE user_id = ?';
        const rows = await db.execute(updateStatus, [status, user_id]);
        console.log(`${rows[0].affectedRows} record(s) updated successfully.`)
    }catch(err){
        console.log('Error', err);
    }
}

updateUserStatus(8, 'active');

//DeleteUser
async function deleteUser(user_id){
    try{
        const del = 'DELETE FROM users WHERE user_id = ?'
        const rows = await db.execute(del, [user_id]);
        console.log(`${rows[0].affectedRows} record(s) deleted successfully.`)
    }catch(err){
        console.log("Error:", err);
    }
}

deleteUser(8)
