import { render, screen } from '@testing-library/react';
import App from './App';

test('shows navigation options after clicking the logo', () => {
  window.location.hash = '';
  render(<App />);

  expect(screen.queryByText('My Projects')).not.toBeInTheDocument();

  screen.getByRole('button', { name: 'Show navigation options' }).click();

  expect(screen.getByText('My Projects')).toBeInTheDocument();
  expect(screen.getByText('About Me')).toBeInTheDocument();
  expect(screen.getByText('3D Art')).toBeInTheDocument();
});

test('renders the projects page route', () => {
  window.location.hash = '#/projects';
  render(<App />);

  expect(screen.getByRole('heading', { name: 'My Projects' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '#/');
});

test('renders the about page route', () => {
  window.location.hash = '#/about';
  render(<App />);

  expect(screen.getByRole('heading', { name: 'About Me' })).toBeInTheDocument();
});

test('renders the 3D art page route', () => {
  window.location.hash = '#/art';
  render(<App />);

  expect(screen.getByRole('heading', { name: '3D Art' })).toBeInTheDocument();
});
