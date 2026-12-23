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
async function getAllCourses(){
    try{
        const [rows] = await db.execute('SELECT * FROM courses');
        console.log(rows);
    }catch(err){
        console.log("Error:", err);
    }
}

getAllCourses();

//GetCourseById
async function getCourseById(course_id){
    try{
        const id = 'SELECT * FROM courses WHERE course_id = ?';
        const [rows] = await db.execute(id, [course_id]);
        console.log(rows) || null;
    }catch(err){
        console.log('Error', err);
    }
}

getCourseById(4);

//CreateCourse
async function createCourse(course_name, description, start_date, end_date, total_planned_hours){
    try{
        const record = 'INSERT INTO courses(course_name, description, start_date, end_date, total_planned_hours) VALUES (?, ?, ?, ?, ?)'
        const [rows] = await db.execute(record, [course_name, description, start_date, end_date, total_planned_hours])
        console.log(`Course created successfully with ID: ${rows.insertId}`)
    }catch(err){
        if(err.code === 'ER_DUP_ENTRY') {
             console.log("Error: Duplicate entry. The email already exists.");
         }else{
             console.log("Error:", err);
         }
    }
}

createCourse(
    'Python Programming',
    'Fundamentals of Python and Object Oriented Programming',
    '2027-01-01',
    '2027-03-01',
    120
);

//UpdateCourse
async function updateCourse(course_id, course_name, description, start_date, end_date, total_planned_hours){
    try{
        const update = 'UPDATE courses SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ? WHERE course_id = ?';
        const [rows] = await db.execute(update, [course_name, description, start_date, end_date, total_planned_hours, course_id]);
        console.log(`${rows.affectedRows} record(s) updated successfully.`);
    }catch(err){
        console.log('Error:', err);
    }
}

updateCourse(
    4,
    'Python Programming',
    'Fundamentals of Python and Object Oriented Programming',
    '2027-02-01',
    '2027-03-01',
    150
);

//UpdateCourseStatus
async function updateCourseStatus(course_id, status){
    try{
        const id = 'UPDATE courses SET status = ? WHERE course_id = ?';
        const [rows] = await db.execute(id, [status, course_id]);
        console.log(`${rows.affectedRows} status updated successfully.`);
    }catch(err){
        console.log("Error", err);
    }
}

updateCourseStatus(4, 'active')

//DeleteCourse
async function deleteCourse(course_id){
    try{
        const del = 'DELETE FROM courses WHERE course_id = ?';
        const [rows] = await db.execute(del, [course_id])
        console.log(`${rows.affectedRows} record(s) deleted successfully.`)
    }catch(err){
        console.log('Error', err);
    }
}

deleteCourse(4);

//getCourseByStatus
async function getCourseByStatus(status){
    try{
        const uStatus = 'SELECT * FROM courses WHERE status = ?';
        const [rows] = await db.execute(uStatus, [status]);
        console.log(rows);
    }catch(err){
        console.log('Error:', err)
    }
}

getCourseByStatus('active');