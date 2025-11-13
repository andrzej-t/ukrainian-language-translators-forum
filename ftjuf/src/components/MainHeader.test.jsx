import {render, screen} from '@testing-library/react';
import MainHeader from './MainHeader';
import {describe, expect, it} from 'vitest';


describe('MainHeader', () => {
    it('renders static header text', () => {
        render(<MainHeader/>);
        expect(
            screen.getByText('FORUM TŁUMACZY JĘZYKA UKRAIŃSKIEGO')
        ).toBeInTheDocument();
    });
});
