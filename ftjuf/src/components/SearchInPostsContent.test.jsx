import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import SearchInPostsContent from './SearchInPostsContent';


const mockNavigate = vi.fn();
const mockSearchParams = {
    get: vi.fn(() => 'test'),
};

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
        useSearchParams: () => [mockSearchParams],
    };
});

const mockFetch = (data, ok = true) => {
    global.fetch = vi.fn(() =>
        Promise.resolve({
            ok,
            json: () => Promise.resolve(data),
        })
    );
};

describe('SearchInPostsContent', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    test('renders fetched posts', async () => {
        const fakePosts = {
            content: [
                {
                    postId: 1,
                    nickname: 'Jaś',
                    content: '<p>Hello World</p>',
                    createdAt: '2023-09-01T12:34:56Z',
                    numberOfComments: 5,
                },
            ],
            number: 0,
            totalPages: 1,
        };

        mockFetch(fakePosts);

        render(<SearchInPostsContent/>, {wrapper: MemoryRouter});

        expect(await screen.findByText('Jaś')).toBeInTheDocument();
        expect(screen.getByText('Hello World')).toBeInTheDocument();
        expect(screen.getByText('5')).toBeInTheDocument();
    });

    test('displays error message from API', async () => {
        mockFetch({message: 'Błąd API'});

        render(<SearchInPostsContent/>, {wrapper: MemoryRouter});

        const errorAlert = await screen.findByText('Błąd API');
        expect(errorAlert).toBeInTheDocument();
    });

    test('navigates on row click', async () => {
        const fakePosts = {
            content: [
                {
                    postId: 99,
                    nickname: 'Małgosia',
                    content: '<p>Example</p>',
                    createdAt: '2023-09-01T12:34:56Z',
                    numberOfComments: 1,
                },
            ],
            number: 0,
            totalPages: 1,
        };

        mockFetch(fakePosts);

        render(<SearchInPostsContent/>, {wrapper: MemoryRouter});

        const row = await screen.findByText('Małgosia');
        fireEvent.click(row);

        expect(mockNavigate).toHaveBeenCalledWith('/konwersacja?postId=99');
    });
});
