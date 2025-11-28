import React from 'react';
import '../skills.css';
import data from '../dataMahasiswa.json';
import { FaReact } from 'react-icons/fa';
import { SiDjango, SiTailwindcss } from 'react-icons/si';

const skillIcons = {
  'ReactJS': <FaReact className="skill-icon" color="#61dafb"/>,
  'Django REST Framework': <SiDjango className="skill-icon" color="#092e20"/>,
  'Tailwind CSS': <SiTailwindcss className="skill-icon" color="#38b2ac"/>
};

function Skills() {
  return (
    <div className="skills-section">
      <div className="section-title-box">Skills & Expertise</div>
      <div className="skills-container">
        {data.skills.map((skill, index) => (
          <div key={index} className="skill-box">
            <div className="skill-header">
              {skillIcons[skill.name]} <h3>{skill.name}</h3>
            </div>

            <div className="progress-number">{skill.percent}%</div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${skill.percent}%` }}
              ></div>
            </div>

            <p className="skill-exp">{skill.experience}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
