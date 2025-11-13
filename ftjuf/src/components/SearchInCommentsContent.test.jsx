import React from 'react';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import SearchInCommentsContent from './SearchInCommentsContent';
import {vi} from 'vitest';


const mockNavigate = vi.fn();
const mockSearchParamsGet = vi.fn();

vi.mock('react-router-dom', () => ({
    useNavigate: () => mockNavigate,
    useSearchParams: () => [
        {
            get: mockSearchParamsGet,
        },
    ],
}));

describe('SearchInCommentsContent', () => {
    beforeEach(() => {
        mockNavigate.mockClear();
        mockSearchParamsGet.mockClear();
        global.fetch = vi.fn();
    });

    it('fetches and displays comments', async () => {
        mockSearchParamsGet.mockReturnValue('test');

        const mockData = {
            content: [
                {
                    id: 1,
                    nickname: 'User1',
                    content: 'Comment <b>one</b>',
                    createdAt: '2025-08-14',
                    postId: 123,
                },
                {
                    id: 2,
                    nickname: 'User2',
                    content: 'Comment <i>two</i>',
                    createdAt: '2025-08-13',
                    postId: 456,
                },
            ],
            totalPages: 2,
        };

        global.fetch.mockResolvedValueOnce({
            json: () => Promise.resolve(mockData),
        });

        render(<SearchInCommentsContent/>);

        await waitFor(() => {
            expect(screen.getByText('User1')).toBeInTheDocument();
            expect(screen.getByText('User2')).toBeInTheDocument();
            expect(screen.getByText('2025-08-14')).toBeInTheDocument();
            expect(screen.getByText('2025-08-13')).toBeInTheDocument();
            expect(screen.getByText(/Stron z wynikami: 2/i)).toBeInTheDocument();

            const tdElements = screen.getAllByRole('cell');

            const commentOneCell = tdElements.find(td =>
                td.innerHTML.includes('Comment <b>one</b>')
            );
            expect(commentOneCell).toBeInTheDocument();

            const commentTwoCell = tdElements.find(td =>
                td.innerHTML.includes('Comment <i>two</i>')
            );
            expect(commentTwoCell).toBeInTheDocument();
        });
    });


    it('navigates to post on row click', async () => {
        mockSearchParamsGet.mockReturnValue('test');

        const mockData = {
            content: [
                {
                    id: 1,
                    nickname: 'User1',
                    content: 'Comment one',
                    createdAt: '2025-08-14',
                    postId: 123,
                },
            ],
            totalPages: 1,
        };

        global.fetch.mockResolvedValueOnce({
            json: () => Promise.resolve(mockData),
        });

        render(<SearchInCommentsContent/>);

        await waitFor(() => {
            expect(screen.getByText('User1')).toBeInTheDocument();
        });

        const userCell = screen.getByText('User1');
        const row = userCell.closest('tr');
        fireEvent.click(row);

        expect(mockNavigate).toHaveBeenCalledWith('/konwersacja?postId=123');
    });

    it('shows error message from API', async () => {
        mockSearchParamsGet.mockReturnValue('test');

        global.fetch.mockResolvedValueOnce({
            json: () => Promise.resolve({message: 'Błąd serwera'}),
        });

        render(<SearchInCommentsContent/>);

        await waitFor(() => {
            expect(screen.getByText('Błąd serwera')).toBeInTheDocument();
        });
    });

    it('shows generic error message on fetch failure', async () => {
        mockSearchParamsGet.mockReturnValue('test');

        global.fetch.mockRejectedValueOnce(new Error('Network error'));

        render(<SearchInCommentsContent/>);

        await waitFor(() => {
            expect(
                screen.getByText('Wystąpił błąd podczas pobierania danych.')
            ).toBeInTheDocument();
        });
    });

    it('shows no results message if empty content', async () => {
        mockSearchParamsGet.mockReturnValue('test');

        global.fetch.mockResolvedValueOnce({
            json: () => Promise.resolve({content: [], totalPages: 0}),
        });

        render(<SearchInCommentsContent/>);

        await waitFor(() => {
            expect(screen.getByText('Brak wyników wyszukiwania.')).toBeInTheDocument();
        });
    });

    it('does not fetch if no search text', () => {
        mockSearchParamsGet.mockReturnValue(null);

        render(<SearchInCommentsContent/>);

        expect(global.fetch).not.toHaveBeenCalled();
    });
});
