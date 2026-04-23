import { render, screen } from '@testing-library/react';
import App from './App';

test('renders main sections of the storefront', () => {
  render(<App />);
  expect(screen.getByText(/Сезонные/i)).toBeInTheDocument();
  expect(screen.getByText(/Акции/i)).toBeInTheDocument();
});
