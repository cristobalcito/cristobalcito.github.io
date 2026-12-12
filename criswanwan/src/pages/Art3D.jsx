import React from 'react';

function Art3D() {
  return (
    <main className="page-template">
      <h1>3D Art</h1>
      <h3>Made in Blender</h3>
      
      <h4>Spider-Man</h4>
      <div className="art-subcat">
        <img src="art/spider1.jpg" alt="Black Suit Spider-Man" className="art-image" />
        <img src="art/spider2.jpg" alt="Black Suit Spider-Man" className="art-image" />
        <img src="art/spider3.jpg" alt="Black Suit Spider-Man" className="art-image" />
      </div>
      <a className="page-back-link" href="#/">Back to home</a>
    </main>
  );
}

export default Art3D;
