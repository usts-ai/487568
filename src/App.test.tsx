import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche TalentIA', () => {
  render(<App />);
  expect(screen.getAllByText(/TalentIA/i).length).toBeGreaterThan(0);
});
