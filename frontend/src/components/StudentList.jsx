import React from "react";

export default function StudentList({ students, onEdit, onDelete }) {
  return (
    <table border="1" width="100%" cellPadding="5">
      <thead>
        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Course</th>
          <th>Email</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <tr key={s._id}>
            <td>{s.name}</td>
            <td>{s.age}</td>
            <td>{s.course}</td>
            <td>{s.email}</td>
            <td>
              <button onClick={() => onEdit(s)}>✏️ Edit</button>
              <button onClick={() => onDelete(s._id)}>🗑 Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
