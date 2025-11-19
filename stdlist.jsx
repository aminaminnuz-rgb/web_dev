import React, { useState } from "react";
import "./stdlist.css";

function StdList() {
  
  const [students, setStudents] = useState([
    { id: 1, name: "Anu" },
    { id: 2, name: "Manu" },
    { id: 3, name: "Ram" },
    { id: 4, name: "Sam" },
    { id: 5, name: "Ami" },
  ]);

  
  const [newStudent, setNewStudent] = useState("");

  
  const addStudent = () => {
    if (newStudent.trim() === "") return; 
    const nextId = students.length + 1;
    setStudents([...students, { id: nextId, name: newStudent }]);
    setNewStudent(""); 
  };

  
  const handleKeyPress = (e) => {
    if (e.key === "Enter") addStudent();
  };

  return (
    <div className="student-container">
      <h2 className="student-title">Student List</h2>

      {/* Input and button */}
      <div className="input-section">
        <input
          type="text"
          placeholder="Enter student name"
          value={newStudent}
          onChange={(e) => setNewStudent(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={addStudent}>Add</button>
      </div>

      {/* Student list */}
      <ul className="student-list">
        {students.map((student) => (
          <li key={student.id} className="student-item">
            {student.id}. {student.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StdList;
