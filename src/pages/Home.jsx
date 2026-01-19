import React from 'react';
import './Home.css';
import myImage from '../assets/רקע.jpg';

const Home = () => {
  return (
    <div 
      className="home-container" 
      style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${myImage})` }}
    >
      <h1 className="home-title">המתכונים שלי</h1>
      <p className="home-subtitle">ברוכים הבאים לעולם של טעמים</p>
    </div>
  );
};

export default Home;