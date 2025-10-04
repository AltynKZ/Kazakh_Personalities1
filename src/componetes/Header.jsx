// import React from 'react';
// import { Link } from 'react-router-dom';

// function Header() {
//   return (
//     <header style={{ padding: '10px', backgroundColor: '#f0f0f0' }}>
//       <nav style={{ display: 'flex', gap: '20px' }}>
//         <Link to="/"> Home</Link>
//         <Link to="/about">About</Link>
//         <Link to='/contact'>Contact</Link>
//       </nav>
//     </header>
//   );
// }

// export default Header;

import React from "react";
import { Link } from 'react-router-dom';

function Header() {
    return(
      <header style={{padding: '10px', backgroundColor: 'aqua'}}>
        <nav style={{display: 'flex', gap: '20px'}}>
            <Link to="/">Домой</Link>
         <Link to="/about">Обо всем</Link>
            <Link to="/contact">Контакт беті</Link>
            <Link to="/parents">Mama Papa</Link>
        </nav>
      </header>
    )
}

export default Header