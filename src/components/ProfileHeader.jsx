import React from 'react';
import '../profile.css';
import foto from '../assets/foto-arya.jpg';
import GlassBox from '../ui/GlassBox';
import SectionTitle from '../ui/SectionTitle';
import { FiExternalLink, FiMapPin, FiBook } from 'react-icons/fi';

function ProfileHeader() {
  return (
    <div className="profile-section">
      <SectionTitle title="Profile" />
      <GlassBox>
        <div className="profile-content">
          <img src={foto} alt="Arya Surya Pratama" className="profile-pic" />
          <div className="profile-info">
            <h2 className="profile-name">Arya Surya Pratama</h2>

            <div className="info-box-row">
              <div className="info-box">L200230211</div>
              <div className="info-box">Teknik Informatika</div>
              <div className="info-box">Angkatan 2023</div>
            </div>

            <p className="normal-info">
              <FiMapPin className="icon-location" /> Karanganyar, Jawa Tengah
            </p>
            <p className="normal-info">
              <FiBook className="icon-university" /> Universitas Muhammadiyah Surakarta
            </p>
            <p className="normal-info">Web Developer | ReactJS Enthusiast</p>

            <div className="portfolio-button">
              Visit Portfolio <FiExternalLink className="portfolio-icon" />
            </div>
          </div>
        </div>
      </GlassBox>
    </div>
  );
}

export default ProfileHeader;
