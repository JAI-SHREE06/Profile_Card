import React from 'react';
import ProfileCard from './ProfileCard';

function App() {
  return (
    <div className="min-h-screen flex flex-col gap-6 items-center justify-center bg-gray-100">
      <h1 className="text-2xl font-bold">Profile Cards</h1>

      <ProfileCard
        name="JAI SHREE R"
        role="Computer Science Engineer"
        image="https://via.placeholder.com/100"
        about="Loves coding, cricket, and learning new tech!"
      />

      <ProfileCard
        name="Usha Devi"
        role="Software Developer"
        image="https://via.placeholder.com/100"
        about="Passionate about AI and problem-solving."
      />
    </div>
  );
}

export default App;