import {render, screen} from '@testing-library/react';
import LoggingContent from './LoggingContent.jsx';


vi.mock('./LogForm.jsx', () => ({
    default: () => <div data-testid="mock-log-form"/>
}));

describe('LoggingContent', () => {
    test('renders LogForm inside containers with correct classes', () => {
        render(<LoggingContent/>);

        const outerDiv = document.querySelector('.logging-content');
        expect(outerDiv).toBeInTheDocument();

        const innerDiv = document.querySelector('.log-form-container');
        expect(innerDiv).toBeInTheDocument();

        expect(screen.getByTestId('mock-log-form')).toBeInTheDocument();
    });
});
