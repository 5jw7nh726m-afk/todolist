import { render, screen } from '@testing-library/react';
import App, { resolveApiBaseUrl } from './App';

describe('App', () => {
  it('renders scaffold title and api url', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /todolist web/i })).toBeInTheDocument();
    expect(screen.getByText(/api base url/i)).toBeInTheDocument();
  });

  it('falls back to the default api url when env is empty', () => {
    expect(resolveApiBaseUrl()).toBe('http://localhost:8080');
    expect(resolveApiBaseUrl('http://localhost:8080/api/v1')).toBe(
      'http://localhost:8080/api/v1'
    );
  });
});
