import {beforeEach, describe, expect, it, vi} from 'vitest';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import ConversationContent from './ConversationContent';


vi.mock('../components/PostDetails.jsx', () => ({
    default: () => <div data-testid="post-details">PostDetails</div>
}));

vi.mock('./CommentsDetails.jsx', () => ({
    default: () => (
        <tr data-testid="comments-details">
            <td>Comments</td>
        </tr>
    )
}));

beforeEach(() => {
    vi.clearAllMocks();
    window.history.pushState({}, '', '/?postId=123');
});

describe('ConversationContent', () => {
    it('renders correctly', () => {
        render(<ConversationContent />);
        expect(screen.getByText('WYBRANA KONWERSACJA')).toBeInTheDocument();
        expect(screen.getByRole('button', {name: /skom/i})).toBeInTheDocument();
        expect(screen.getByTestId('post-details')).toBeInTheDocument();
        expect(screen.getByTestId('comments-details')).toBeInTheDocument();
    });

    it('shows toast for empty comment', async () => {
        render(<ConversationContent />);
        fireEvent.click(screen.getByRole('button', {name: /skom/i}));

        await waitFor(() => {
            expect(screen.getByText('Komentarz nie może być pusty.')).toBeInTheDocument();
        });
    });

    it('submits comment and reloads on success', async () => {
        vi.stubGlobal('fetch', vi.fn(() =>
            Promise.resolve({
                ok: true,
                json: () => Promise.resolve({}),
            })
        ));

        const originalLocation = window.location;
        delete window.location;
        window.location = {
            ...originalLocation,
            search: '?postId=123',
            reload: vi.fn(),
        };

        render(<ConversationContent />);

        fireEvent.change(screen.getByRole('textbox'), {
            target: {value: 'Testowy komentarz'},
        });

        fireEvent.click(screen.getByRole('button', {name: /skom/i}));

        await waitFor(() => {
            expect(fetch).toHaveBeenCalled();
            expect(screen.getByText('Komentarz został dodany')).toBeInTheDocument();
            expect(window.location.reload).toHaveBeenCalled();
        });

        window.location = originalLocation;
    });

    it('shows backend error message from response', async () => {
        vi.stubGlobal('fetch', vi.fn(() =>
            Promise.resolve({
                ok: false,
                json: () => Promise.resolve({message: 'Błąd backendu'}),
            })
        ));

        render(<ConversationContent />);
        fireEvent.change(screen.getByRole('textbox'), {target: {value: 'Niepoprawny komentarz'}});
        fireEvent.click(screen.getByRole('button', {name: /skom/i}));

        await waitFor(() => {
            expect(screen.getByText('Błąd backendu')).toBeInTheDocument();
        });
    });

    it('shows toast when postId is missing', async () => {
        window.history.pushState({}, '', '/');
        render(<ConversationContent />);
        fireEvent.change(screen.getByRole('textbox'), {target: {value: 'Test'}});
        fireEvent.click(screen.getByRole('button', {name: /skom/i}));

        await waitFor(() => {
            expect(screen.getByText('Brak identyfikatora posta.')).toBeInTheDocument();
        });
    });

    it('shows toast on fetch/network error', async () => {
        vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('Sieć padła'))));

        render(<ConversationContent />);
        fireEvent.change(screen.getByRole('textbox'), {target: {value: 'Test'}});
        fireEvent.click(screen.getByRole('button', {name: /skom/i}));

        await waitFor(() => {
            expect(screen.getByText('Wystąpił błąd.')).toBeInTheDocument();
        });
    });
});
