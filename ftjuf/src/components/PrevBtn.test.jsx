import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import {MemoryRouter, useNavigate} from 'react-router-dom';
import {vi} from 'vitest';
import PrevBtn from './PrevBtn';


vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: vi.fn(),
    };
});

test('renders PrevBtn and triggers navigate on click', () => {
    const mockNavigate = vi.fn();
    useNavigate.mockReturnValue(mockNavigate);

    render(
        <MemoryRouter>
            <PrevBtn/>
        </MemoryRouter>
    );

    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass('btn');

    fireEvent.click(button);
    expect(mockNavigate).toHaveBeenCalledWith(-1);
});
