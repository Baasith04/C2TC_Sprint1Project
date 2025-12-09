import React, { useState, useEffect } from "react";
import "./StudentForm.css";

const StudentForm = ({ students, fetchStudents, editingStudent, setEditingStudent }) => {
  const [s_id, setS_id] = useState("");
  const [s_name, setS_name] = useState("");
  const [year, setYear] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Load data in form when editing
  useEffect(() => {
    if (editingStudent) {
      setS_id(editingStudent.s_id);
      setS_name(editingStudent.s_name);
      setYear(editingStudent.year);
      setDepartment(editingStudent.department);
      setEmail(editingStudent.email);
      setPhone(editingStudent.phone);
    } else {
      clearForm();
    }
  }, [editingStudent]);

  // Clear all inputs
  const clearForm = () => {
    setS_id("");
    setS_name("");
    setYear("");
    setDepartment("");
    setEmail("");
    setPhone("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const student = {
      s_id: Number(s_id),
      s_name,
      year,
      department,
      email,
      phone,
    };

    // 🛑 Prevent duplicate ID when adding new student
    const duplicate = students.find((stud) => stud.s_id === student.s_id);
    if (duplicate && !editingStudent) {
      alert(`⚠️ Student ID ${s_id} already exists! Please use a different ID.`);
      return;
    }

    try {
      let response;
      if (editingStudent) {
        response = await fetch(`http://localhost:8081/studentservice/${s_id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(student),
        });
        alert("✅ Student updated successfully!");
      } else {
        response = await fetch("http://localhost:8081/studentservice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(student),
        });
        alert("✅ Student added successfully!");
      }

      if (response.ok) {
        fetchStudents();
        setEditingStudent(null);
        clearForm();
      } else {
        alert("❌ Failed to save student. Please check backend logs.");
      }
    } catch (error) {
      console.error("Error saving student:", error);
      alert("❌ Error saving student. Check console for details.");
    }
  };

  return (
    <div className="form-container">
      <h2 style={{ color: "#004aad" }}>
        {editingStudent ? "✏️ Edit Student" : "➕ Add Student"}
      </h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={s_id}
          onChange={(e) => setS_id(e.target.value)}
          placeholder="Student ID"
          required
          disabled={!!editingStudent}
        />
        <input
          type="text"
          value={s_name}
          onChange={(e) => setS_name(e.target.value)}
          placeholder="Student Name"
          required
        />
        <input
          type="text"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          placeholder="Year"
          required
        />
        <input
          type="text"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          placeholder="Department"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone"
          required
        />

        <button
          type="submit"
          className={editingStudent ? "update-btn" : "add-btn"}
        >
          {editingStudent ? "Update Student" : "Add Student"}
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
