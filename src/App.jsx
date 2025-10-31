import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import  './styles/lab-styles.css'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'
import StudentControls from './components/StudentControls'
import StudentItem from './components/StudentItem'




function App() {
  const initialStudents= [
    { id: 1, name: 'Ali', grade: 85 },
    { id: 2, name: 'Siti', grade: 72 },
    { id: 3, name: 'Rahim', grade: 55 },
    ];
    const [filter, setFilter] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");
    const [sortDesc, setSortDesc] = useState(true); // true ise yüksek→düşük, false ise düşük→yüksek
    const [students, setStudents] = useState(initialStudents);
    const addStudent = (newStudent) => {
      setStudents([...students, newStudent]); // mevcut öğrenci listesine yeni öğrenciyi ekle eski dizinin kopyasını alır ve yeni öğrenciyi sona ekler  
    }


    const deleteStudent = (id) => {
      const remainingStudents = students.filter((student) => student.id !== id);
      setStudents(remainingStudents);
    };
    const handleFilterChange = (value) => {
      setFilter(value);
    };
  
    const handleSearchChange = (term) => {
      setSearchTerm(term);
    };
  
    const toggleSortOrder = () => {
      setSortDesc(prev => !prev);
    };
    const visibleStudents = students
    .filter(student => {
      if (filter === "pass") return student.grade >= 60;
      if (filter === "fail") return student.grade < 60;
      return true; // "all" ise tüm öğrenciler geçer
    })
    .filter(student => {
      const term = searchTerm.toLowerCase();
      return student.name.toLowerCase().includes(term);
    })
    .sort((a, b) => {
      if (sortDesc) {
        return b.grade - a.grade; // yüksek not öne
      } else {
        return a.grade - b.grade; // düşük not öne
      }
    });

   


  return (
    <div className="app">
      <h1 className="header"> Student Dashboard</h1>
      <StudentForm onAdd={addStudent}/>
      <StudentControls 
        filter={filter}
        onFilterChange={handleFilterChange}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        sortDesc={sortDesc}
        onToggleSort={toggleSortOrder}
      />
      <StudentList students={visibleStudents} onDelete={deleteStudent} searchTerm={searchTerm} />
     
    </div>
  )
}

export default App
