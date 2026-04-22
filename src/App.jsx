import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", marks: 75 },
    { id: 2, name: "Priya", marks: 32 },
    { id: 3, name: "Aman", marks: 50 },
  ]);

  // Add Student
  const addStudent = (name, marks) => {
    const newStudent = {
      id: Date.now(),
      name,
      marks: Number(marks),
    };
    setStudents([...students, newStudent]);
  };

  // Update Marks
  const updateMarks = (id, marks) => {
    const updated = students.map((stu) =>
      stu.id === id ? { ...stu, marks: Number(marks) } : stu,
    );
    setStudents(updated);
  };

  // Calculations
  const total = students.reduce((sum, s) => sum + s.marks, 0);
  const avg = students.length ? (total / students.length).toFixed(2) : 0;
  const passed = students.filter((s) => s.marks >= 40).length;
  const failed = students.length - passed;

  return (
    <div>
      <Header />

      <AddStudentForm addStudent={addStudent} />

      <StudentTable students={students} updateMarks={updateMarks} />

      <h3>Total: {total}</h3>
      <h3>Average: {avg}</h3>
      <h3>Passed: {passed}</h3>
      <h3>Failed: {failed}</h3>
    </div>
  );
}

export default App;
