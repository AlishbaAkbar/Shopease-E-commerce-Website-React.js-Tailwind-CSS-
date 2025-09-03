 import React from 'react';

function Footer() {
  return (
    <footer className="bg-indigo-600 text-white py-6 mt-12">
      <div className="container mx-auto text-center">
        <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;