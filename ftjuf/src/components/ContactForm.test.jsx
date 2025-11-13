import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import ContactForm from './ContactForm';


beforeEach(() => {
    global.fetch = vi.fn();
    localStorage.setItem('jwt', 'test-token');
});

afterEach(() => {
    vi.resetAllMocks();
});

describe('ContactForm', () => {
    it('submits the form and shows success message', async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({message: 'Success'})
        });

        render(<ContactForm/>);

        fireEvent.change(screen.getByPlaceholderText('Nazwa użytkownika'), {
            target: {value: 'Jasiek', name: 'name'}
        });

        fireEvent.change(screen.getByPlaceholderText('Adres e-mail'), {
            target: {value: 'jasiek@test.com', name: 'email'}
        });

        fireEvent.change(screen.getByPlaceholderText('Wiadomość'), {
            target: {value: 'Test message', name: 'content'}
        });

        fireEvent.click(screen.getByRole('button', {name: /Wyślij/i}));

        await waitFor(() => {
            expect(screen.getByText('Wiadomość została wysłana.')).toBeInTheDocument();
        });

        expect(fetch).toHaveBeenCalledWith(
            'http://localhost:8080/api/v1/mail/send',
            expect.objectContaining({
                method: 'POST',
                headers: expect.objectContaining({
                    'Authorization': 'Bearer test-token',
                    'Content-Type': 'application/json'
                }),
                body: JSON.stringify({
                    name: 'Jasiek',
                    email: 'jasiek@test.com',
                    content: 'Test message'
                })
            })
        );
    });

    it('shows backend error message on failed request', async () => {
        fetch.mockResolvedValueOnce({
            ok: false,
            json: async () => ({message: 'Błąd z backendu'})
        });

        render(<ContactForm/>);

        fireEvent.change(screen.getByPlaceholderText('Nazwa użytkownika'), {
            target: {value: 'Małgosia', name: 'name'}
        });
        fireEvent.change(screen.getByPlaceholderText('Adres e-mail'), {
            target: {value: 'malgosia@test.com', name: 'email'}
        });
        fireEvent.change(screen.getByPlaceholderText('Wiadomość'), {
            target: {value: 'Error message', name: 'content'}
        });

        fireEvent.click(screen.getByRole('button', {name: /Wyślij/i}));

        await waitFor(() => {
            expect(screen.getByText('Błąd z backendu')).toBeInTheDocument();
        });
    });

    it('shows network error message when fetch fails', async () => {
        fetch.mockRejectedValueOnce(new Error('Network error'));

        render(<ContactForm/>);

        fireEvent.change(screen.getByPlaceholderText('Nazwa użytkownika'), {
            target: {value: 'NetFail', name: 'name'}
        });
        fireEvent.change(screen.getByPlaceholderText('Adres e-mail'), {
            target: {value: 'fail@test.com', name: 'email'}
        });
        fireEvent.change(screen.getByPlaceholderText('Wiadomość'), {
            target: {value: 'This will fail', name: 'content'}
        });

        fireEvent.click(screen.getByRole('button', {name: /Wyślij/i}));

        await waitFor(() => {
            expect(screen.getByText('Błąd sieci podczas wysyłania wiadomości.')).toBeInTheDocument();
        });
    });
});
