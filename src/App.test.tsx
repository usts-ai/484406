import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le tableau de bord EduMind IA', () => {
  render(<App />);
  const titles = screen.getAllByText(/EduMind IA/i);
  expect(titles.length).toBeGreaterThan(0);
});
