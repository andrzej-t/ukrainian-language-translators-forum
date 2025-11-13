import React from 'react';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import LogForm from './LogForm';
import {MemoryRouter} from 'react-router-dom';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';


beforeEach(() => {
    global.fetch = vi.fn();
    localStorage.clear();
});

afterEach(() => {
    vi.clearAllMocks();
    vi.resetAllMocks();
});

describe('LogForm', () => {
    it('logs in successfully and sets JWT', async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({jwt: 'test-jwt-token'}),
        });

        render(
            <MemoryRouter>
                <LogForm/>
            </MemoryRouter>
        );

        fireEvent.change(screen.getByLabelText(/Adres e-mail/i), {
            target: {value: 'user@example.com', name: 'email'},
        });

        fireEvent.change(screen.getByLabelText(/Hasło/i), {
            target: {value: 'password123', name: 'password'},
        });

        fireEvent.click(screen.getByRole('button', {name: /Zaloguj się/i}));

        await waitFor(() => {
            expect(localStorage.getItem('jwt')).toBe('test-jwt-token');
        });

        expect(await screen.findByText('Jesteś zalogowany')).toBeInTheDocument();
    });

    it('shows toast with backend error message', async () => {
        fetch.mockResolvedValueOnce({
            ok: false,
            json: async () => ({message: 'Nieprawidłowe dane logowania'}),
        });

        render(
            <MemoryRouter>
                <LogForm/>
            </MemoryRouter>
        );

        fireEvent.change(screen.getByLabelText(/Adres e-mail/i), {
            target: {value: 'wrong@example.com', name: 'email'},
        });

        fireEvent.change(screen.getByLabelText(/Hasło/i), {
            target: {value: 'wrongpass', name: 'password'},
        });

        fireEvent.click(screen.getByRole('button', {name: /Zaloguj się/i}));

        expect(await screen.findByText('Nieprawidłowe dane logowania')).toBeInTheDocument();
    });

    it('shows toast on network error', async () => {
        fetch.mockRejectedValueOnce(new Error('Network Error'));

        render(
            <MemoryRouter>
                <LogForm/>
            </MemoryRouter>
        );

        fireEvent.change(screen.getByLabelText(/Adres e-mail/i), {
            target: {value: 'user@example.com', name: 'email'},
        });

        fireEvent.change(screen.getByLabelText(/Hasło/i), {
            target: {value: 'password123', name: 'password'},
        });

        fireEvent.click(screen.getByRole('button', {name: /Zaloguj się/i}));

        expect(await screen.findByText('Wystąpił błąd logowania.')).toBeInTheDocument();
    });
});
