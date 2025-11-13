import {render, screen} from '@testing-library/react';
import {describe, expect, it} from 'vitest';
import Photo from './Photo';


describe('Photo component', () => {
    it('renders image with correct src and alt', () => {
        render(<Photo/>);

        const img = screen.getByRole('img');

        expect(img).toBeInTheDocument();
        expect(img).toHaveAttribute('src', 'src/assets/at_photo1.jpg');
        expect(img).toHaveAttribute('alt', '...');
    });
});
