import React from 'react';

function Projects() {
  return (
    <main className="page-template">
      <h1>My Projects</h1>
      <h2>County's Numberhouse</h2>
      <h2>Neveris</h2>
      <h2>It's Wanwan</h2>
      <a href="#/projects/itswanwan" className="project-link">
        <img src="projects/itswanwan.png" alt="It's Wanwan" className="project-image" />
      </a>
      <a className="page-back-link" href="#/">Back to home</a>
    </main>
  );
}

export default Projects;
