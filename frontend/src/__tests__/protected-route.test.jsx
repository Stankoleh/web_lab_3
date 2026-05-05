import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import ProtectedRoute from '../components/ProtectedRoute.jsx';

describe('ProtectedRoute', () => {
    it('renders children when access allowed', () => {
        render(
            <MemoryRouter>
                <ProtectedRoute isAllowed>
                    <div>private page</div>
                </ProtectedRoute>
            </MemoryRouter>,
        );
        expect(screen.getByText('private page')).toBeInTheDocument();
    });
});
