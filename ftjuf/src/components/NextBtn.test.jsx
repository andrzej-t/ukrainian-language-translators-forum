import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import {vi} from 'vitest';
import {MemoryRouter, useNavigate} from 'react-router-dom';
import NextBtn from './NextBtn';


vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: vi.fn(),
    };
});

test('renders NextBtn and triggers navigate on click', () => {
    const mockNavigate = vi.fn();
    useNavigate.mockReturnValue(mockNavigate);

    render(
        <MemoryRouter>
            <NextBtn/>
        </MemoryRouter>
    );

    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass('btn');

    fireEvent.click(button);
    expect(mockNavigate).toHaveBeenCalledWith(+1);
});
