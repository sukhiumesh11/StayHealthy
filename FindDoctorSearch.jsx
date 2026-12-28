import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SPECIALTIES = [
  "Dentist",
  "Gynecologist/Obstetrician",
  "General Physician",
  "Dermatologist",
  "Ear-Nose-Throat (ENT) Specialist",
  "Homeopath",
  "Ayurveda",
];

function FindDoctorSearch({ onSelectSpecialty }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const filteredSpecialties = SPECIALTIES.filter((specialty) =>
    specialty.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const handleSelect = (specialty) => {
    setSearchQuery(specialty);
    setShowDropdown(false);
    if (onSelectSpecialty) {
      onSelectSpecialty(specialty);
    } else {
      navigate(`/doctors?specialty=${encodeURIComponent(specialty)}`);
    }
  };

  return (
    <div className="find-doctor-search">
      <h2>Find a Doctor</h2>
      <div className="search-box">
        <input
          type="text"
          className="search-doctor-input"
          placeholder="Search doctors, clinics, or specialties..."
          value={searchQuery}
          onFocus={() => setShowDropdown(true)}
          onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setShowDropdown(true);
          }}
        />
        {showDropdown && (
          <ul className="specialty-dropdown">
            {filteredSpecialties.length > 0 ? (
              filteredSpecialties.map((specialty) => (
                <li
                  key={specialty}
                  className="specialty-option"
                  onMouseDown={() => handleSelect(specialty)}
                >
                  {specialty}
                </li>
              ))
            ) : (
              <li className="specialty-empty">No matching specialties found</li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}

export default FindDoctorSearch;
