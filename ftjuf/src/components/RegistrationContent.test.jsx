import React from 'react';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import RegistrationContent from './RegistrationContent';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';


beforeEach(() => {
    global.fetch = vi.fn();
});

afterEach(() => {
    vi.clearAllMocks();
    vi.resetAllMocks();
});

const fillForm = () => {
    fireEvent.change(screen.getByLabelText(/nazwa użytkownika/i), {
        target: {value: 'TestUser', name: 'nickname'},
    });
    fireEvent.change(screen.getByLabelText(/adres e-mail/i), {
        target: {value: 'test@example.com', name: 'email'},
    });
    fireEvent.change(screen.getByLabelText(/hasło/i), {
        target: {value: 'securepassword', name: 'password'},
    });
};

describe('RegistrationContent', () => {
    it('renders form fields and submit button', () => {
        render(<RegistrationContent/>);
        expect(screen.getByLabelText(/nazwa użytkownika/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/adres e-mail/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/hasło/i)).toBeInTheDocument();
        expect(screen.getByRole('button', {name: /zarejestruj się/i})).toBeInTheDocument();
    });

    it('shows toast if any field is empty on submit', async () => {
        render(<RegistrationContent/>);
        fireEvent.click(screen.getByRole('button', {name: /zarejestruj się/i}));

        expect(await screen.findByText('Wszystkie pola są wymagane.')).toBeInTheDocument();
    });

    it('calls API and shows success message on successful registration', async () => {
        global.fetch.mockResolvedValueOnce({
            json: () => Promise.resolve({message: 'Użytkownik zarejestrowany pomyślnie'}),
        });

        render(<RegistrationContent/>);
        fillForm();
        fireEvent.click(screen.getByRole('button', {name: /zarejestruj się/i}));

        await waitFor(() => {
            expect(global.fetch).toHaveBeenCalledWith(
                'http://localhost:8080/auth/register',
                expect.objectContaining({
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({
                        nickname: 'TestUser',
                        email: 'test@example.com',
                        password: 'securepassword',
                    }),
                })
            );
        });

        expect(await screen.findByText('Użytkownik zarejestrowany pomyślnie')).toBeInTheDocument();
    });

    it('shows fallback message if API returns no message', async () => {
        global.fetch.mockResolvedValueOnce({
            json: () => Promise.resolve({}),
        });

        render(<RegistrationContent/>);
        fillForm();
        fireEvent.click(screen.getByRole('button', {name: /zarejestruj się/i}));

        expect(await screen.findByText('Rejestracja zakończona.')).toBeInTheDocument();
    });

    it('shows error toast if fetch fails', async () => {
        global.fetch.mockRejectedValueOnce(new Error('Network error'));

        render(<RegistrationContent/>);
        fillForm();
        fireEvent.click(screen.getByRole('button', {name: /zarejestruj się/i}));

        expect(await screen.findByText('Wystąpił błąd w rejestracji.')).toBeInTheDocument();
    });

    it('disables button while loading', async () => {
        let resolveFetch;

        global.fetch.mockImplementationOnce(() =>
            new Promise((resolve) => {
                resolveFetch = () =>
                    resolve({
                        json: () => Promise.resolve({message: 'Done'}),
                    });
            })
        );

        render(<RegistrationContent/>);
        fillForm();
        fireEvent.click(screen.getByRole('button', {name: /zarejestruj się/i}));

        expect(screen.getByRole('button', {name: /rejestrowanie/i})).toBeDisabled();

        resolveFetch();

        expect(await screen.findByText('Done')).toBeInTheDocument();

        expect(screen.getByRole('button', {name: /zarejestruj się/i})).not.toBeDisabled();
    });
});
