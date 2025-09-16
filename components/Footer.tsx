
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-gray-900 py-6">
      <div className="container mx-auto px-6 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} VFX Studio. All Rights Reserved.</p>
        <p className="mt-2 text-sm">Crafted with passion by filmmakers for filmmakers.</p>
      </div>
    </footer>
  );
};

export default Footer;
