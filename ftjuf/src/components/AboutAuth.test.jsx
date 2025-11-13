import {render, screen, waitFor} from '@testing-library/react';
import AboutAuth from './AboutAuth';


beforeEach(() => {
    global.fetch = vi.fn();
});

afterEach(() => {
    vi.resetAllMocks();
});

describe('AboutAuth', () => {
    it('renders HTML fetched from the API', async () => {
        const mockHtml = `<h2>Title</h2><p>This is my test content.</p>`;

        fetch.mockResolvedValueOnce({
            ok: true,
            text: async () => mockHtml,
        });

        render(<AboutAuth/>);

        const content = await screen.findByTestId('about-content');

        expect(content.innerHTML).toContain('<h2>Title</h2>');
        expect(content.innerHTML).toContain('This is my test content.');
    });

    it('logs error if fetch fails', async () => {
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {
        });
        fetch.mockRejectedValueOnce(new Error('Network error'));

        render(<AboutAuth/>);

        await waitFor(() => {
            expect(consoleSpy).toHaveBeenCalledWith('Fetch error: ', expect.any(Error));
        });

        consoleSpy.mockRestore();
    });
});
