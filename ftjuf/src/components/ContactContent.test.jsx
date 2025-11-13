import {render, screen} from '@testing-library/react';
import ContactContent from './ContactContent.jsx';


vi.mock('./ContactForm.jsx', () => ({
    default: () => <div data-testid="mock-contact-form"/>
}));

describe('ContactContent', () => {
    test('renders ContactForm inside wrapper', () => {
        render(<ContactContent/>);
        const wrapper = screen.getByTestId('contact-content');
        const form = screen.getByTestId('mock-contact-form');

        expect(wrapper).toBeInTheDocument();
        expect(form).toBeInTheDocument();
    });
});
