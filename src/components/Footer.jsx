import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      backgroundColor: '#808080',
      color: 'white',
      textAlign: 'center',
      padding: '10px',
      position: 'fixed',
      bottom: 0,
      width: '100%'
    }}>
      © {currentYear} My First React App <br /> Created by: James Carlo
    </footer>
  );
}

export default Footer;