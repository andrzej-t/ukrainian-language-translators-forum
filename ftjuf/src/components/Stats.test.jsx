import {render, screen, waitFor} from '@testing-library/react';
import Stats from './Stats.jsx';


global.fetch = vi.fn();

describe('Stats', () => {
    beforeEach(() => {
        fetch.mockReset();
    });

    test('fetches and renders HTML content', async () => {
        const fakeHtml = '<table><tbody><tr><td>Stat 1</td></tr></tbody></table>';

        fetch.mockResolvedValueOnce({
            text: vi.fn().mockResolvedValueOnce(fakeHtml)
        });

        render(<Stats/>);

        await waitFor(() => {
            expect(screen.getByText('Stat 1')).toBeInTheDocument();
        });

        expect(fetch).toHaveBeenCalledWith("http://localhost:8080/api/v1/stat", {
            method: 'GET',
            headers: {
                'Content-Type': 'text/html'
            }
        });
    });

    test('logs error when fetch fails', async () => {
        const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {
        });

        fetch.mockRejectedValueOnce(new Error('Network error'));

        render(<Stats/>);

        await waitFor(() => {
            expect(consoleErrorSpy).toHaveBeenCalledWith(
                expect.stringContaining("Błąd podczas pobierania HTML:"),
                expect.any(Error)
            );
        });

        consoleErrorSpy.mockRestore();
    });
});
