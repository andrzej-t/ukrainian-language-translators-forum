import {fireEvent, render, screen} from '@testing-library/react';
import RestoreContent from './RestoreContent';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {MemoryRouter} from 'react-router-dom';


const mockNavigate = vi.fn();

vi.mock('react-router-dom', async (importOriginal) => {
    const actual = await importOriginal();
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

describe('RestoreContent', () => {
    beforeEach(() => {
        global.fetch = vi.fn();
        mockNavigate.mockClear();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    const fillForm = () => {
        fireEvent.change(screen.getByLabelText(/adres e-mail/i), {
            target: {value: 'test@example.com', name: 'email'},
        });
        fireEvent.change(screen.getByLabelText(/nowe hasło/i), {
            target: {value: 'newpassword', name: 'password'},
        });
    };

    it('renders inputs and submit button', () => {
        render(<RestoreContent/>, {wrapper: MemoryRouter});
        expect(screen.getByLabelText(/adres e-mail/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/nowe hasło/i)).toBeInTheDocument();
        expect(screen.getByRole('button', {name: /zmień hasło/i})).toBeInTheDocument();
    });

    it('shows toast if any field is empty on submit', async () => {
        render(<RestoreContent/>, {wrapper: MemoryRouter});
        fireEvent.click(screen.getByRole('button', {name: /zmień hasło/i}));

        expect(await screen.findByText('Uzupełnij wszystkie pola.')).toBeInTheDocument();
    });

    it('calls API, shows success toast and navigates on success', async () => {
        global.fetch.mockResolvedValueOnce({
            ok: true,
            json: () => Promise.resolve({}),
        });

        render(<RestoreContent/>, {wrapper: MemoryRouter});
        fillForm();
        fireEvent.click(screen.getByRole('button', {name: /zmień hasło/i}));

        expect(await screen.findByText(
            'Aby dokończyć zmianę hasła, kliknij w link aktywacyjny wysłany na podany e-mail.'
        )).toBeInTheDocument();

        expect(mockNavigate).toHaveBeenCalledWith('/logowanie');
    });

    it('shows API error toast on failure with message', async () => {
        global.fetch.mockResolvedValueOnce({
            ok: false,
            json: () => Promise.resolve({message: 'Błąd serwera'}),
        });

        render(<RestoreContent/>, {wrapper: MemoryRouter});
        fillForm();
        fireEvent.click(screen.getByRole('button', {name: /zmień hasło/i}));

        expect(await screen.findByText('Błąd serwera')).toBeInTheDocument();
        expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('shows generic error toast if no message returned', async () => {
        global.fetch.mockResolvedValueOnce({
            ok: false,
            json: () => Promise.resolve({}),
        });

        render(<RestoreContent/>, {wrapper: MemoryRouter});
        fillForm();
        fireEvent.click(screen.getByRole('button', {name: /zmień hasło/i}));

        expect(await screen.findByText('Wystąpił błąd.')).toBeInTheDocument();
        expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('shows toast on fetch (network) error', async () => {
        global.fetch.mockRejectedValueOnce(new Error('Network error'));

        render(<RestoreContent/>, {wrapper: MemoryRouter});
        fillForm();
        fireEvent.click(screen.getByRole('button', {name: /zmień hasło/i}));

        expect(await screen.findByText('Wystąpił błąd sieci.')).toBeInTheDocument();
        expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('disables button while loading and re-enables after', async () => {
        let resolveFetch;
        global.fetch.mockImplementationOnce(() =>
            new Promise((resolve) => {
                resolveFetch = () =>
                    resolve({
                        ok: true,
                        json: () => Promise.resolve({}),
                    });
            })
        );

        render(<RestoreContent/>, {wrapper: MemoryRouter});
        fillForm();
        fireEvent.click(screen.getByRole('button', {name: /zmień hasło/i}));

        expect(screen.getByRole('button', {name: /przetwarzanie/i})).toBeDisabled();

        resolveFetch();

        expect(await screen.findByText(
            'Aby dokończyć zmianę hasła, kliknij w link aktywacyjny wysłany na podany e-mail.'
        )).toBeInTheDocument();

        expect(screen.getByRole('button', {name: /zmień hasło/i})).not.toBeDisabled();
    });
});
