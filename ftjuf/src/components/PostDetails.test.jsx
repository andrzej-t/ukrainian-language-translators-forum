import {render, screen, waitFor} from '@testing-library/react';
import {afterEach, beforeEach, describe, it, vi} from 'vitest';
import {MemoryRouter, Route, Routes} from 'react-router-dom';
import PostDetails from './PostDetails';


describe('PostDetails', () => {
    const mockFetch = vi.fn();

    beforeEach(() => {
        vi.stubGlobal('fetch', mockFetch);
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    const renderWithRoute = (postId) => {
        return render(
            <MemoryRouter initialEntries={[`/test?postId=${postId}`]}>
                <Routes>
                    <Route path="/test" element={<PostDetails/>}/>
                </Routes>
            </MemoryRouter>
        );
    };

    it('shows loading initially', async () => {
        mockFetch.mockResolvedValueOnce({
            json: () => Promise.resolve({nickname: 'User', content: 'Test content', createdAt: '01.01.2023 12:00:00'}),
        });

        renderWithRoute('123');

        expect(screen.getByText(/ładowanie/i)).toBeInTheDocument();
        await waitFor(() => screen.getByText('User'));
    });

    it('shows error if no postId is present', () => {
        render(
            <MemoryRouter initialEntries={['/test']}>
                <Routes>
                    <Route path="/test" element={<PostDetails/>}/>
                </Routes>
            </MemoryRouter>
        );

        expect(screen.getByText(/brak identyfikatora posta/i)).toBeInTheDocument();
    });

    it('shows error if fetch fails', async () => {
        mockFetch.mockRejectedValueOnce(new Error('Fetch failed'));

        renderWithRoute('123');

        await waitFor(() =>
            expect(screen.getByText(/błąd podczas pobierania posta/i)).toBeInTheDocument()
        );
    });

    it('shows error message if API returns one', async () => {
        mockFetch.mockResolvedValueOnce({
            json: () => Promise.resolve({message: 'Nie znaleziono posta'}),
        });

        renderWithRoute('123');

        await waitFor(() =>
            expect(screen.getByText(/nie znaleziono posta/i)).toBeInTheDocument()
        );
    });

    it('renders post details when data is available', async () => {
        const mockPost = {
            nickname: 'Anna',
            content: 'To jest testowy post',
            createdAt: '14.08.2025 15:30:00',
        };

        mockFetch.mockResolvedValueOnce({
            json: () => Promise.resolve(mockPost),
        });

        renderWithRoute('999');

        await waitFor(() => {
            expect(screen.getByText('Anna')).toBeInTheDocument();
            expect(screen.getByText('To jest testowy post')).toBeInTheDocument();
            expect(screen.getByText(new Date('2025-08-14T15:30:00').toLocaleString())).toBeInTheDocument();
        });
    });
});
