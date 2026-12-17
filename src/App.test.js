// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AINFTScorer title', () => {
    render(<App />);
    const titleElement = screen.getByText(/AINFTScorer/i);
    expect(titleElement).toBeInTheDocument();
});
