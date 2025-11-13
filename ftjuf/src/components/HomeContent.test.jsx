import {render, screen} from '@testing-library/react';
import HomeContent from './HomeContent.jsx';


vi.mock('./AboutSite.jsx', () => ({default: () => <div data-testid="about-site"/>}));
vi.mock('./Photo.jsx', () => ({default: () => <div data-testid="photo"/>}));
vi.mock('./AboutAuth.jsx', () => ({default: () => <div data-testid="about-auth"/>}));
vi.mock('./Stats.jsx', () => ({default: () => <div data-testid="stats"/>}));

describe('HomeContent', () => {
    test('renders all child components inside correct structure', () => {
        render(<HomeContent/>);

        const homeContent = document.querySelector('.home-content');
        expect(homeContent).toBeInTheDocument();

        const containerContent = document.querySelector('.home-container-content');
        expect(containerContent).toBeInTheDocument();

        expect(screen.getByTestId('about-site')).toBeInTheDocument();

        const photoWrapper = document.querySelector('.photo-wrapper');
        expect(photoWrapper).toBeInTheDocument();
        expect(screen.getByTestId('photo')).toBeInTheDocument();

        expect(screen.getByTestId('about-auth')).toBeInTheDocument();

        expect(screen.getByTestId('stats')).toBeInTheDocument();
    });
});
