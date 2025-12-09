import React, { useState, useEffect } from "react";
import "./App.css";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

const App = () => {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  // Fetch all students from backend
  const fetchStudents = async () => {
    try {
      const response = await fetch("http://localhost:8081/studentservice");
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
      alert("❌ Failed to fetch students. Check backend server.");
    }
  };

  // Edit student handler
  const handleEdit = (student) => {
    setEditingStudent(student);
  };

  // Delete student handler
  const handleDelete = async (s_id) => {
    if (window.confirm(`Are you sure you want to delete student ID ${s_id}?`)) {
      try {
        const response = await fetch(`http://localhost:8081/studentservice/${s_id}`, {
          method: "DELETE",
        });
        if (response.ok) {
          alert(`✅ Student ID ${s_id} deleted successfully.`);
          fetchStudents();
        } else {
          alert("❌ Failed to delete student. Check backend logs.");
        }
      } catch (error) {
        console.error("Error deleting student:", error);
        alert("❌ Error deleting student. Check console.");
      }
    }
  };

  return (
    <div className="App">
      <h1>🎓 Student Management System</h1>

      {/* Pass students array to form for duplicate checks */}
      <StudentForm
        students={students}
        fetchStudents={fetchStudents}
        editingStudent={editingStudent}
        setEditingStudent={setEditingStudent}
      />

      {/* Student list with edit/delete */}
      <StudentList
        students={students}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default App;
