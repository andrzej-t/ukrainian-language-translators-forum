import React from 'react';
import {render, screen, waitFor} from '@testing-library/react';
import {vi} from 'vitest';
import CommentsDetails from './CommentsDetails';


function withTableWrapper(children) {
    return <table>
        <tbody>{children}</tbody>
    </table>;
}

describe('CommentsDetails', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
        global.fetch = vi.fn();
    });

    it('shows loading initially', () => {
        delete window.location;
        window.location = new URL('http://localhost/?postId=123');

        fetch.mockReturnValue(new Promise(() => {
        }));

        render(withTableWrapper(<CommentsDetails/>));
        expect(screen.getByText(/Ładowanie komentarzy.../i)).toBeInTheDocument();
    });

    it('shows error if no postId in URL', () => {
        delete window.location;
        window.location = new URL('http://localhost/');

        render(withTableWrapper(<CommentsDetails/>));
        expect(screen.getByText(/Brak identyfikatora posta./i)).toBeInTheDocument();
    });

    it('shows error message on fetch failure', async () => {
        delete window.location;
        window.location = new URL('http://localhost/?postId=123');

        fetch.mockRejectedValueOnce(new Error('Network failure'));

        render(withTableWrapper(<CommentsDetails/>));

        await waitFor(() => {
            expect(screen.getByText(/Network failure/i)).toBeInTheDocument();
        });
    });

    it('shows no comments message when empty array', async () => {
        delete window.location;
        window.location = new URL('http://localhost/?postId=123');

        fetch.mockResolvedValueOnce({
            json: async () => [],
        });

        render(withTableWrapper(<CommentsDetails/>));

        await waitFor(() => {
            expect(screen.getByText(/Brak komentarzy./i)).toBeInTheDocument();
        });
    });

    it('renders comments rows when data is returned', async () => {
        delete window.location;
        window.location = new URL('http://localhost/?postId=123');

        const comments = [
            {id: 1, nickname: 'Jan', content: 'Test comment', createdAt: '01.01.2022 12:00:00'}
        ];

        fetch.mockResolvedValueOnce({
            json: async () => comments,
        });

        render(withTableWrapper(<CommentsDetails/>));

        await waitFor(() => {
            expect(screen.getByText('Jan')).toBeInTheDocument();
            expect(screen.getByText('Test comment')).toBeInTheDocument();
            expect(screen.getByText(/2022/)).toBeInTheDocument();
        });
    });
});
