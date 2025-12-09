import React from "react";
import "./StudentForm.css";

const StudentList = ({ students, onEdit, onDelete }) => {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Name</th>
            <th>Year</th>
            <th>Department</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student.s_id}>
                <td>{student.s_id}</td>
                <td>{student.s_name}</td>
                <td>{student.year}</td>
                <td>{student.department}</td>
                <td>{student.email}</td>
                <td>{student.phone}</td>
                <td>
                  <button
                    className="action-btn edit-btn"
                    onClick={() => onEdit(student)}
                  >
                    Edit
                  </button>
                  <button
                    className="action-btn delete-btn"
                    onClick={() => onDelete(student.s_id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: "center", padding: "15px" }}>
                No students found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
