import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import ForumContent from './ForumContent';
import { vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';


const mockNavigate = vi.fn();

vi.mock('react-router-dom', async (importOriginal) => {
    const actual = await importOriginal();
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

describe('ForumContent', () => {
    beforeEach(() => {
        vi.resetAllMocks();
        vi.stubGlobal('fetch', vi.fn());
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('fetches posts on load', async () => {
        fetch.mockResolvedValueOnce({
            json: () => Promise.resolve({
                number: 0,
                totalPages: 1,
                content: [
                    {
                        postId: 1,
                        nickname: 'User1',
                        content: 'Test post',
                        createdAt: '2025-01-01',
                        numberOfComments: 2
                    }
                ]
            })
        });

        render(
            <MemoryRouter>
                <ForumContent />
            </MemoryRouter>
        );

        expect(fetch).toHaveBeenCalledWith(
            'http://localhost:8080/api/v1/post/getAll',
            expect.any(Object)
        );

        expect(await screen.findByText('Test post')).toBeInTheDocument();
    });

    it('shows toast if input is empty on post submit', async () => {
        fetch.mockResolvedValueOnce({
            json: () => Promise.resolve({
                number: 0,
                totalPages: 1,
                content: []
            })
        });

        render(
            <MemoryRouter>
                <ForumContent />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByRole('button', { name: /dodaj post/i }));

        await waitFor(() => {
            expect(screen.getByText('Treść posta nie może być pusta')).toBeInTheDocument();
        });
    });

    it('adds post and reloads posts on success', async () => {
        fetch
            .mockResolvedValueOnce({
                json: () => Promise.resolve({
                    number: 0,
                    totalPages: 1,
                    content: []
                })
            })
            .mockResolvedValueOnce({
                status: 200,
                json: () => Promise.resolve({})
            })
            .mockResolvedValueOnce({
                json: () => Promise.resolve({
                    number: 0,
                    totalPages: 1,
                    content: [
                        {
                            postId: 2,
                            nickname: 'User2',
                            content: 'Nowy post',
                            createdAt: '2025-01-02',
                            numberOfComments: 0
                        }
                    ]
                })
            });

        render(
            <MemoryRouter>
                <ForumContent />
            </MemoryRouter>
        );

        const textarea = screen.getByPlaceholderText('Wpisz treść posta');
        fireEvent.change(textarea, { target: { value: 'Nowy post' } });

        fireEvent.click(screen.getByRole('button', { name: /dodaj post/i }));

        await waitFor(() => {
            expect(fetch).toHaveBeenCalledTimes(3);
            expect(screen.getByText('Post został dodany')).toBeInTheDocument();
        });

        expect(await screen.findByText('Nowy post')).toBeInTheDocument();
    });
});
