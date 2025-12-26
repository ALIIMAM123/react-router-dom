import React from 'react';
import { useParams } from 'react-router-dom';

const RoleClaritySection = () => {
  const { sectionId } = useParams();
  return (
    <div className="p-4">
      <h3 className="text-xl text-white">You are viewing Role Clarity Section {sectionId}</h3>
    </div>
  );
};

export default RoleClaritySection;
