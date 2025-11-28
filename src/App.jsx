import React from 'react';
import ProfileHeader from './components/ProfileHeader';
import Skills from './components/Skills';
import Experience from './components/Experience';
import './profile.css';
import './skills.css';
import './experience.css';
import './theme.css';

function App() {
  return (
    <div className="app" style={{ maxWidth: '900px', margin: '30px auto', padding: '0 15px' }}>
      <ProfileHeader />
      <Skills />
      <Experience />
    </div>
  );
}

export default App;
