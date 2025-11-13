import {render, screen} from '@testing-library/react';
import Footer from './Footer';


describe('Footer', () => {
    test('renders with correct text and class', () => {
        render(<Footer/>);

        const footerElement = screen.getByText(/copyright 2025 ftju/i);

        expect(footerElement).toBeInTheDocument();
        expect(footerElement).toHaveClass('footer');
    });
});
