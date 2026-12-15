import { useEffect, useState } from 'react';
import './App.css';
import Projects from './pages/Projects';
import About from './pages/About';
import Art3D from './pages/Art3D';

function App() {
  const [optionsVisible, setOptionsVisible] = useState(false);
  const [activePage, setActivePage] = useState(
    window.location.hash.replace('#/', '')
  );

  useEffect(() => {
    const handleHashChange = () => {
      const page = window.location.hash.replace('#/', '');
      setActivePage(page);
      setOptionsVisible(false);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (activePage === 'projects') {
    return <Projects />;
  }

  if (activePage === 'about') {
    return <About />;
  }

  if (activePage === 'art') {
    return <Art3D />;
  }

  return (
    <div className="App">
      <header className="App-header">
        <div className="logo">
          <button
            type="button"
            className="logo-button"
            aria-label="Show navigation options"
            aria-expanded={optionsVisible}
            onClick={() => setOptionsVisible(true)}
          >
            <img src="wanwanBannerpx.png" alt="Wanwan" className="App-logo" />
          </button>
        </div>
        {optionsVisible && (
          <div className="main">
            <table>
              <tbody>
                <tr>
                  <th><a href="#/projects" className="projects">My Projects</a></th>
                  <th><a href="#/about" className="about">About Me</a></th>
                  <th><a href="#/art" className="art">3D Art</a></th>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </header>
    </div>
    
  );
}

export default App;
