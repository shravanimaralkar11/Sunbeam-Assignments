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

// GetAllModules
async function getAllModules() {
    try{
        const [rows] = await db.execute('SELECT * FROM modules');
        console.log(rows);
    }catch(err){
        console.log("Error:", err);
    }
    
}

getAllModules();

// GetModuleById
async function getModuleById(module_id) {
    try{
        const id = 'SELECT * FROM modules WHERE module_id = ?';
        const [rows] = await db.execute(id, [module_id])
        console.log(rows[0]) || null;
    }catch(err){
        console.log("Error:", err);
    }
}

getModuleById(5)

// GetModulesByCourse
async function getModulesByCourse(course_id) {
    try{
        const id = 'SELECT * FROM modules WHERE course_id = ?';
        const [rows] = await db.execute(id, [course_id])
        console.log(rows) || null;
    }catch(err){
        console.log("Error:", err);
    }
}

getModulesByCourse(5)


// CreateModule
async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const record = 'INSERT INTO modules(course_id, module_name, description, planned_hours) VALUES(?, ?, ?, ?)';
        const [rows] = await db.execute(record, [courseId, moduleName, description, plannedHours]);

        console.log(`Module created successfully with ID: ${rows.insertId}`);

    } catch(err) {
        console.log("Error:", err);
    }
}

createModule(
    3,
    'Core Java',
    'Object oriented programming in Java',
    40
);

// UpdateModule
async function updateModule(module_id, module_name, description, planned_hours){
    try{
        const update = 'UPDATE modules SET module_name = ?, description = ?, planned_hours = ? WHERE module_id = ?';
        const [rows] = await db.execute(update, [module_name, description, planned_hours, module_id]);
        // console.log(rows);
        console.log(`${rows.affectedRows} record(s) updated successfully.`);
    }catch(err){
        console.log('Error:', err);
    }
}

updateModule(
    6,
    'Advanced Java',
    'Collections, Multithreading, Exception Handling and JDBC',
    50
);

// UpdateModuleStatus
async function updateModuleStatus(module_id, status){
    try{
        const id = 'UPDATE modules SET status = ? WHERE module_id = ?';
        const [rows] = await db.execute(id, [status, module_id]);
        console.log(`${rows.affectedRows} status updated successfully.`);
    }catch(err){
        console.log("Error", err);
    }
}

updateModuleStatus(4, 'inactive')

// DeleteModule
async function deleteModule(module_id){
    try{
        const del = 'DELETE FROM modules WHERE module_id = ?'
        const rows = await db.execute(del, [module_id]);
        console.log(`${rows[0].affectedRows} record(s) deleted successfully.`)
    }catch(err){
        console.log("Error:", err);
    }
}

deleteModule(8)