import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import Navbar from './Navbar';
import {MemoryRouter} from 'react-router-dom';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';


const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

beforeEach(() => {
    global.fetch = vi.fn();
    localStorage.clear();
    mockNavigate.mockReset();
});

afterEach(() => {
    vi.clearAllMocks();
});

describe('Navbar', () => {
    it('renders nav links', () => {
        render(
            <MemoryRouter>
                <Navbar/>
            </MemoryRouter>
        );
        expect(screen.getByText('Wyloguj się')).toBeInTheDocument();
    });

    it('shows "Nie jesteś zalogowany." when not logged in', async () => {
        render(
            <MemoryRouter>
                <Navbar/>
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText('Wyloguj się'));
        expect(await screen.findByText('Nie jesteś zalogowany.')).toBeInTheDocument();
    });

    it('logs out successfully with JWT and shows message', async () => {
        localStorage.setItem('jwt', 'token123');
        fetch.mockResolvedValueOnce({
            text: () => Promise.resolve(JSON.stringify({message: 'Success message'})),
        });

        render(
            <MemoryRouter>
                <Navbar/>
            </MemoryRouter>
        );
        fireEvent.click(screen.getByText('Wyloguj się'));
        expect(await screen.findByText('Success message')).toBeInTheDocument();
        expect(localStorage.getItem('jwt')).toBeNull();
        expect(mockNavigate).not.toHaveBeenCalled(); // navigation actual test may depend on timeout
    });

    it('falls back to fallback message on non-JSON', async () => {
        localStorage.setItem('jwt', 'tokenXYZ');
        fetch.mockResolvedValueOnce({
            text: () => Promise.resolve('not JSON'),
        });

        render(
            <MemoryRouter>
                <Navbar/>
            </MemoryRouter>
        );
        fireEvent.click(screen.getByText('Wyloguj się'));
        expect(await screen.findByText('Jesteś wylogowany.')).toBeInTheDocument();
    });

    it('shows error message if fetch fails', async () => {
        localStorage.setItem('jwt', 'tokenErr');
        fetch.mockRejectedValueOnce(new Error('Network failure'));

        render(
            <MemoryRouter>
                <Navbar/>
            </MemoryRouter>
        );
        fireEvent.click(screen.getByText('Wyloguj się'));
        expect(await screen.findByText('Wystąpił błąd przy wylogowywaniu.')).toBeInTheDocument();
        expect(localStorage.getItem('jwt')).toBe('tokenErr');
    });
});
