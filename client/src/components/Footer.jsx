import React from "react";

const Footer = () => {
  return (
    <footer className="p-4 text-center bg-[#f8fafc] border-t border-[#e2e8f0] text-[#64748b] text-sm flex-shrink-0">
      &copy; {new Date().getFullYear()} HireMe. All rights reserved.
    </footer>
  );
};

export default Footer;
