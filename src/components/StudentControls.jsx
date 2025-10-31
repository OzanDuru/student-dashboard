// src/components/StudentControls.jsx
import React from 'react';

// StudentControls.jsx
// StudentControls bileşeni, öğrenci verilerini filtrelemek, aramak ve sıralamak için kontroller sağlar.
function StudentControls({ filter, onFilterChange, onToggleSort, sortDesc, searchTerm, onSearchChange }) {
    return (
      <div className="controls">
        {/* Filtre butonları: Öğrenci verilerini filtrelemek için üç buton sunar */}
        <div className="filters">
          {/* "Tümü" butonu: Tüm öğrencileri gösterir, aktif olduğunda "active" sınıfını alır */}
          <button 
            className={`filter-btn ${filter === "all" ? "active" : ""}`} 
            onClick={() => onFilterChange("all")}
          >All</button>
          
          {/* "Geçen" butonu: Geçen öğrencileri gösterir, aktif olduğunda "active" sınıfını alır */}
          <button 
            className={`filter-btn ${filter === "pass" ? "active" : ""}`} 
            onClick={() => onFilterChange("pass")}
          >Passed</button>
          
          {/* "Kalan" butonu: Kalan öğrencileri gösterir, aktif olduğunda "active" sınıfını alır */}
          <button 
            className={`filter-btn ${filter === "fail" ? "active" : ""}`} 
            onClick={() => onFilterChange("fail")}
          >Failed</button>
        </div>
        
        {/* Arama kutusu: Kullanıcının isimle arama yapmasına olanak tanır */}
        <input 
          className="input search" 
          type="text" 
          placeholder="Search..." 
          value={searchTerm} // Arama terimi, bileşenin durumunu yansıtır
          onChange={(e) => onSearchChange(e.target.value)} // Kullanıcı her değişiklikte arama terimini günceller
        />
        
        {/* Sıralama butonu: Öğrencileri sıralamak için bir buton */}
        <button className="btn sort-btn" onClick={onToggleSort}>
          Sırala: {sortDesc ? "High → Low" : "Low → High"} 
        </button>
      </div>
    );
}
  

export default StudentControls;
