import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-6 pb-6">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} Resume Revolution. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
