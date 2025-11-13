import React from 'react';
import {render, screen, waitFor} from '@testing-library/react';
import {vi} from 'vitest';
import AboutSite from './AboutSite';


describe('AboutSite', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
        global.fetch = vi.fn();
    });

    it('renders HTML fetched from the API', async () => {
        const mockHtml = `<h2>About site</h2><p>This is example content.</p>`;

        fetch.mockResolvedValueOnce({
            ok: true,
            text: async () => mockHtml,
        });

        render(<AboutSite/>);
        const content = await screen.findByTestId('about-site-content');

        expect(content.innerHTML).toContain('<h2>About site</h2>');
    });

    it('logs error if fetch fails', async () => {
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {
        });
        fetch.mockRejectedValueOnce(new Error('Network error'));

        render(<AboutSite/>);

        await waitFor(() => {
            expect(consoleSpy).toHaveBeenCalledWith('Fetch error: ', expect.any(Error));
        });

        consoleSpy.mockRestore();
    });
});
