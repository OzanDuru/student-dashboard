import React from "react";
import StudentItem from "./StudentItem";

function StudentList({ students , onDelete}) {
    if (students.length === 0) {
        if (searchTerm && searchTerm.trim() !== "") {
            return <p className="no-data">“<em>{searchTerm}</em>” ile eşleşen öğrenci bulunamadı.</p>;
          } else {
            return <p className="no-data">Henüz öğrenci yok – formu kullanarak ekleyin.</p>;
          }
        }
  return (
    <ul className="student-list">
        {students.map((student) => (
            <StudentItem key={student.id} student={student} onDelete={onDelete} />
        ))}
    </ul>
    
  );
}
export default StudentList;