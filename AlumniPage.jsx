import React, { useState } from 'react';
import GraduationYearDropdown from './GraduationYearDropdown';
import AlumniGrid from './AlumniGrid';
import './AlumniPage.css';

const alumniData = [
  {
    name: "Yashvardhan Singh",
    designation: "President, Co-founder",
    image: "profile/yashwardhan.jpg",
    linkedin: "https://www.linkedin.com/in/yvs373/",
    instagram: "https://www.instagram.com/yzshvardhan/",
    github: "https://github.com/yashv373",
    graduationYear: 2027,
    company: "STMicroelectronics",
    role: "Intern, SoC Frontend IP Design & Platform Team"
  },
  {
    name: "Megh Giri",
    designation: "Vice-President, Co-Founder",
    image: "profile/megh.jpg",
    linkedin: "https://www.linkedin.com/in/megh-giri-aa9b9b25b/",
    instagram: "https://www.instagram.com/meghgiri_/",
    github: null,
    graduationYear: 2027,
    company: "Intel Corp.",
    role: "Intern, DTP PDK team"
  },
  {
    name: "Yashraj Sakunde",
    designation: "Treasurer",
    image: "profile/yashraj.jpg",
    linkedin: "https://www.linkedin.com/in/yashraj-sakunde-6b230122a/",
    instagram: "https://www.instagram.com/yashrajsakunde/",
    github: "https://github.com/Yashraj88888?tab=repositories",
    graduationYear: 2027,
    company: "Microsoft",
    role: "Summer Intern"
  },
  {
    name: "Pearl Ramdasani",
    designation: "General Secretary & Outreach Head",
    image: "profile/pearl.jpg",
    linkedin: "https://www.linkedin.com/in/pearl-ramdasani/",
    instagram: "https://www.instagram.com/_pearlxyx/",
    github: null,
    graduationYear: 2027
  },
  {
    name: "Dhruv Phalod",
    designation: "Computer Architecture Head",
    image: "profile/Dhruv.png",
    linkedin: "https://www.linkedin.com/in/dhruv-phalod-b75a51282",
    instagram: "https://www.instagram.com/phalod.dr_11",
    github: "https://www.github.com/D-Coder-42",
    graduationYear: 2027,
    company: "Fractal Analytics",
    role: "Intern"
  },
  {
    name: "Siddharth Penumatsa",
    designation: "Simulation & Design Head",
    image: "profile/siddharth.jpg",
    linkedin: "https://www.linkedin.com/in/siddharth-penumatsa-967464280",
    instagram: "https://www.instagram.com/siddharthv_07",
    github: null,
    graduationYear: 2027,
    company: "STMicroelectronics",
    role: "Intern"
  },
  {
    name: "Soumya Shrivastav",
    designation: "SMGD Head",
    image: "profile/soum.png",
    linkedin: "https://www.linkedin.com/in/soumya-shrivastav-48a574291/",
    instagram: "https://www.instagram.com/s0.umya",
    github: null,
    graduationYear: 2027,
    company: "LimeChat",
    role: "Summer Intern"
  },
  {
    name: "Aaryaa Borkar",
    designation: "Digital Design Head",
    image: "profile/aarya.png",
    linkedin: "https://www.linkedin.com/in/aaryaa-borkar-664745280/",
    instagram: "https://www.instagram.com/aaryaaborkar",
    github: null,
    graduationYear: 2027,
    company: "Intel",
    role: "Intern, IP Design Team"
  },
  {
    name: "Sourabh Alarimarad",
    designation: "Head of Management - Human Resources & Internal Relations",
    image: "profile/sourabh.jpg",
    linkedin: null,
    instagram: "https://www.instagram.com/sourabh_xix",
    github: null,
    graduationYear: 2027
  },
  {
    name: "Krishanu Dey",
    designation: "Analog Design Head",
    image: "profile/krishanu.jpg",
    linkedin: "https://www.linkedin.com/in/krishanu-dey-976892275",
    instagram: "https://www.instagram.com/krishanu.170605",
    github: "https://github.com/krishanu-170605",
    graduationYear: 2027,
    company: "Marvell Technology",
    role: "Design Verification Intern"
  },
  {
    name: "Aditanshu Sahu",
    designation: "Head of Management - Development",
    image: "profile/aditanshu.jpg",
    linkedin: "https://www.linkedin.com/in/aditanshu-sahu-034b1b277/",
    instagram: "https://www.instagram.com/tanshu.hehe_",
    github: "https://github.com/aditans",
    graduationYear: 2027
  },
  {
    name: "Juhi Saini",
    designation: "SMGD Head - Photography & Videography",
    image: "profile/IMG_9519.png",
    linkedin: "https://www.linkedin.com/in/sainijuhi/",
    instagram: "https://www.instagram.com/juhasaini",
    github: null,
    graduationYear: 2027
  },
  {
    name: "Dhairya Kumar Berry",
    designation: "Events Head",
    image: "profile/Dhairya_image_chipMIT.png",
    linkedin: "https://www.linkedin.com/in/dhairya-berry-6758ab252",
    instagram: null,
    github: null,
    graduationYear: 2027,
    company: "Boeing",
    role: "Intern"
  },
  {
    name: "Sankarshan Haresamundaram",
    designation: "Events Head",
    image: "profile/sankarshan.png",
    linkedin: null,
    instagram: null,
    github: null,
    graduationYear: 2027,
    company: "Saankhya Labs",
    role: "Formal Verification Intern"
  }
];

export default function AlumniPage() {
  const [filterYear, setFilterYear] = useState('All');

  // Filter options configuration
  const dropdownOptions = [
    { label: 'All Alumni', value: 'All' },
    { label: 'Class of 2027', value: 2027 }
  ];

  // Perform client-side filter computation
  const filteredAlumni = filterYear === 'All'
    ? alumniData
    : alumniData.filter(member => member.graduationYear === filterYear);

  return (
    <main className="chip-alumni-container">
      <div className="chip-alumni-wrapper">
        
        {/* Header Block */}
        <header className="chip-alumni-header">
          <h1 className="chip-alumni-title">Our Alumni</h1>
          <p className="chip-alumni-subtitle">
            Honoring the leaders and developers who established the foundations of India's first student-run microchip design community.
          </p>
        </header>

        {/* Filters Panel */}
        <section className="chip-alumni-filters" aria-label="Alumni filters">
          <span id="year-filter-label" className="chip-alumni-filter-label">
            Graduation Year
          </span>
          <GraduationYearDropdown
            value={filterYear}
            onChange={setFilterYear}
            options={dropdownOptions}
            aria-labelledby="year-filter-label"
          />
        </section>

        {/* Grid Block */}
        <section aria-label="Alumni list">
          <AlumniGrid alumni={filteredAlumni} />
        </section>

      </div>
    </main>
  );
}
