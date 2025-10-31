import React from "react";

 
function StudentForm({onAdd}) {
    const [name, setName] = React.useState('');
    const [grade, setGrade] = React.useState('');
    const [error, setError] = React.useState('');
    
    function handleNameChange(e) {
        setName(e.target.value);
        setError(''); // Clear error when user types
    }
    function handleGradeChange(e) {
        setGrade(e.target.value);
        setError(''); // Clear error when user types
    }
    function handleSubmit(e) {
        e.preventDefault(); // Formun varsayılan gönderme davranışını engelle
        if (name.trim() === '' || grade.trim() === '') {
            setError('Please fill in all fields.');
            return;
        }
        const gradeNum = Number(grade);
        if (isNaN(gradeNum) || gradeNum < 0 || gradeNum > 100) {
            setError("Not 0-100 aralığında bir sayı olmalı");
            return;
        }
        const newStudent = {
            id: Date.now(),  
            name: name.trim(),
            grade: gradeNum
          };
        onAdd(newStudent);      // App'in gönderdiği addStudent fonksiyonunu çağır
        setName("");            // formu sıfırla
        setGrade("");
        setError("");           // hata mesajını temizle
    }

    return (
        <form className="student-form" onSubmit={handleSubmit}>
            {error && <p className="error-message">{error}</p>}
            <input className="input" type="text" placeholder="Name" value={name} onChange={handleNameChange}/>
            <input className="input input-grade" type="number" placeholder="Grade" value={grade} onChange={handleGradeChange}/>
            <button className="btn" type="submit">Add</button>
        </form>
    );
}

export default StudentForm;