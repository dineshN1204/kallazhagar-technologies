import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AdminNav } from './admin-nav';
import { useAuth } from '@/context/AuthContext';

vi.mock('@/context/AuthContext', () => ({ useAuth: vi.fn() }));

const useAuthMocked = vi.mocked(useAuth);

function authOverrides(partial: Partial<{ user: unknown; isAdmin: () => boolean }> = {}) {
  return {
    user: { email: 'admin@example.com' },
    loading: false,
    signIn: vi.fn(),
    signOut: vi.fn(),
    isAdmin: () => true,
    ...partial,
  } as unknown as ReturnType<typeof useAuth>;
}

describe('AdminNav mobile menu', () => {
  beforeEach(() => useAuthMocked.mockReset());

  it('renders the md:hidden hamburger and toggles the section list', () => {
    useAuthMocked.mockReturnValue(authOverrides());
    render(
      <MemoryRouter>
        <AdminNav />
      </MemoryRouter>,
    );

    const toggle = screen.getByRole('button', { name: 'Open menu' });
    expect(toggle.className).toContain('md:hidden');
    expect(screen.queryByRole('button', { name: 'Close menu' })).toBeNull();

    fireEvent.click(toggle);

    expect(screen.getByRole('button', { name: 'Close menu' })).toBeInTheDocument();
    // the mobile list exposes every section that was only visible on desktop
    expect(screen.getAllByText('Invite Admin').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Enquiries').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Settings').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Sign out \(admin@example\.com\)/).length).toBe(2);
  });

  it('hides Invite Admin from non-owners in both menus', () => {
    useAuthMocked.mockReturnValue(authOverrides({ isAdmin: () => false }));
    render(
      <MemoryRouter>
        <AdminNav />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));

    expect(screen.queryAllByText('Invite Admin')).toHaveLength(0);
    expect(screen.getAllByText('Enquiries').length).toBeGreaterThan(0);
  });
});
