import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import React from 'react';
import NewsContent from './NewsContent';


vi.mock('./Stats.jsx', () => ({
    default: () => <div>Mocked Stats</div>,
}));

describe('NewsContent', () => {
    let alertMock;

    const mockNewsResponse = {
        number: 0,
        totalPages: 2,
        content: [
            {
                picturePath: '/images/news1.jpg',
                content: '<p>Test content for news 1</p>',
            },
            {
                picturePath: '/images/news2.jpg',
                content: '<p>Test content for news 2</p>',
            },
        ],
    };

    beforeEach(() => {
        alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {
        });
        global.fetch = vi.fn();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('fetches and displays news items on mount', async () => {
        fetch.mockResolvedValueOnce({
            json: () => Promise.resolve(mockNewsResponse),
        });

        render(<NewsContent/>);

        await waitFor(() => {
            expect(fetch).toHaveBeenCalledWith(
                'http://localhost:8080/api/v1/news/all',
                expect.objectContaining({
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({pageNo: 0, pageSize: 6}),
                })
            );
        });

        expect(await screen.findByText(/Test content for news 1/)).toBeInTheDocument();
        expect(await screen.findByText(/Test content for news 2/)).toBeInTheDocument();

        const images = screen.getAllByRole('img');
        expect(images[0].src).toBe('http://localhost:8080/images/news1.jpg');
        expect(images[1].src).toBe('http://localhost:8080/images/news2.jpg');
    });

    it('displays alert if response has message', async () => {
        fetch.mockResolvedValueOnce({
            json: () => Promise.resolve({message: 'Brak wiadomości'}),
        });

        render(<NewsContent/>);

        await waitFor(() => {
            expect(alertMock).toHaveBeenCalledWith('Brak wiadomości');
        });
    });

    it('displays alert if fetch fails', async () => {
        fetch.mockRejectedValueOnce(new Error('Network error'));

        render(<NewsContent/>);

        await waitFor(() => {
            expect(alertMock).toHaveBeenCalledWith('Nie udało się pobrać wiadomości.');
        });
    });

    it('pagination buttons work correctly', async () => {
        fetch
            .mockResolvedValueOnce({
                json: () => Promise.resolve(mockNewsResponse),
            })
            .mockResolvedValueOnce({
                json: () =>
                    Promise.resolve({
                        ...mockNewsResponse,
                        number: 1,
                        content: [
                            {
                                picturePath: '/images/news3.jpg',
                                content: '<p>Test content for news 3</p>',
                            },
                        ],
                    }),
            });

        render(<NewsContent/>);

        await screen.findByText(/Test content for news 1/);

        fireEvent.click(screen.getByText(/Następna/));

        await waitFor(() => {
            expect(fetch).toHaveBeenCalledTimes(2);
            expect(fetch).toHaveBeenLastCalledWith(
                'http://localhost:8080/api/v1/news/all',
                expect.objectContaining({
                    body: JSON.stringify({pageNo: 1, pageSize: 6}),
                })
            );
        });

        expect(await screen.findByText(/Test content for news 3/)).toBeInTheDocument();
    });
});
