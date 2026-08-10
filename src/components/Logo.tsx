import React from 'react';
import { Link } from 'react-router-dom';

export const Logo = () => {
  return (
    <Link to="/" className="flex items-center space-x-2">
      <span className="text-3xl font-bold font-devanagari text-amber-50">विश्वकृति</span>
      <span className="text-xl font-serif text-amber-50">Vishwakriti</span>
    </Link>
  );
};