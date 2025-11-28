import React from 'react';
import '../experience.css';
import data from '../dataMahasiswa.json';
import GlassBox from '../ui/GlassBox';
import SectionTitle from '../ui/SectionTitle';

function Experience() {
  return (
    <div className="experience-section">
      <SectionTitle title="Experience" />
      <GlassBox>
        <div className="experience-container">
          {data.experience.map((exp, index) => (
            <div key={index} className="exp-card">
              <h3>{exp.title}</h3>
              <span className="company">{exp.company}</span>
              <span className="period">{exp.period}</span>
              <p>{exp.desc}</p>
            </div>
          ))}
        </div>
      </GlassBox>
    </div>
  );
}

export default Experience;
