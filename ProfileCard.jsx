import React from 'react';

// Child Component
function ProfileCard({ name, role, image, about }) {
  return (
    <div className="max-w-sm mx-auto bg-white shadow-lg rounded-2xl p-4 text-center">
      <img
        src={image}
        alt={name}
        className="w-24 h-24 rounded-full mx-auto object-cover"
      />
      <h2 className="text-xl font-semibold mt-3">{name}</h2>
      <p className="text-gray-500">{role}</p>
      <p className="mt-2 text-sm text-gray-700">{about}</p>
    </div>
  );
}

export default ProfileCard;