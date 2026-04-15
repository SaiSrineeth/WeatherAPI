import { render, screen } from '@testing-library/react';
import App from './App';

test('renders sidebar links', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /Dashboard/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Forecast/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Hourly/i })).toBeInTheDocument();
});
