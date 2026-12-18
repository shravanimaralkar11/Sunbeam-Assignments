const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true
    }
];

// console.log(students);
//Que1
students.forEach(student => {
    console.log(student)
});

//Que2
const stuudentDetails = students.map(student => {
    return{
        name: student.name,
        email: student.email,
        course: student.course
    };
});
console.log(stuudentDetails)

//Que3
const mernStackstudents = students.filter(student => student.course === "MERN Stack");
console.log(mernStackstudents)

//Que4
const marksAboveRange = students.filter(student => student.marks > 75);
console.log(marksAboveRange)

//Que5
const Studentid = students.find(student => student.id === 3);
console.log(Studentid) 

//Que6
const sortedStudents = [...students].sort((a, b) => {
    return b.marks - a.marks;
});
console.log(sortedStudents);

//Que7
const nameInUppercase = students.map(student => {
    return student.name.toUpperCase();
})
console.log(nameInUppercase)
