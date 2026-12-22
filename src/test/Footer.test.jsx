import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Footer from '../landing/Footer';
import { goToApp } from '../utils/appNav';

vi.mock('../utils/appNav', async (importOriginal) => ({
  ...(await importOriginal()),
  goToApp: vi.fn(),
}));

const renderFooter = () =>
  render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>
  );

describe('Footer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('renders the brand logo and description', () => {
    renderFooter();
    expect(screen.getByAltText('Kopkad')).toBeInTheDocument();
    expect(screen.getByText(/Financial intelligence and wealth growth for Nigeria/i)).toBeInTheDocument();
  });

  it('renders exactly four social icon links pointing to "#"', () => {
    renderFooter();
    const socialLinks = screen.getAllByRole('link').filter((a) => a.getAttribute('href') === '#');
    expect(socialLinks).toHaveLength(4);
  });

  it('renders the Product, Platform, Account and Contact column headings', () => {
    renderFooter();
    ['Product', 'Platform', 'Account', 'Contact'].forEach((heading) => {
      expect(screen.getByText(heading)).toBeInTheDocument();
    });
  });

  it('scrolls smoothly to the FAQ from the Product column', () => {
    renderFooter();
    const el = document.createElement('div');
    el.id = 'faq';
    el.scrollIntoView = vi.fn();
    document.body.appendChild(el);

    fireEvent.click(screen.getByRole('button', { name: 'FAQ' }));

    expect(el.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
  });

  it('does not throw when the target section is missing from the DOM', () => {
    renderFooter();
    expect(() => fireEvent.click(screen.getByRole('button', { name: 'FAQ' }))).not.toThrow();
  });

  it('lists every product in the suite under Platform and scrolls to its section', () => {
    renderFooter();
    const el = document.createElement('div');
    el.id = 'runns';
    el.scrollIntoView = vi.fn();
    document.body.appendChild(el);
    ['The Kopkad Suite', 'Kopkad Wealth', 'CoopX', 'Dosebooks'].forEach((name) => {
      expect(screen.getByRole('button', { name })).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: 'Runns' }));
    expect(el.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
  });

  it('calls goToApp with "/signup" when Sign Up is clicked', () => {
    renderFooter();
    fireEvent.click(screen.getByRole('button', { name: 'Sign Up' }));
    expect(goToApp).toHaveBeenCalledTimes(1);
    expect(goToApp).toHaveBeenCalledWith('/signup');
  });

  it('calls goToApp with "/login" when Log In is clicked', () => {
    renderFooter();
    fireEvent.click(screen.getByRole('button', { name: 'Log In' }));
    expect(goToApp).toHaveBeenCalledWith('/login');
  });

  it('renders the physical address text', () => {
    renderFooter();
    // The Contact column and the legal line both carry the registered address.
    expect(screen.getAllByText(/4A Akpabio Street/)).toHaveLength(2);
    expect(screen.getAllByText(/Uyo, Akwa Ibom State 520221/)).toHaveLength(2);
  });

  it('renders a working tel: link for the phone number', () => {
    renderFooter();
    const phoneLink = screen.getByText('09079095259').closest('a');
    expect(phoneLink).toHaveAttribute('href', 'tel:+2349079095259');
  });

  it('renders a working mailto: link for the support email', () => {
    renderFooter();
    const emailLink = screen.getByText('support@kopkad.ng').closest('a');
    expect(emailLink).toHaveAttribute('href', 'mailto:support@kopkad.ng');
  });

  it('renders all legal links with the correct hrefs', () => {
    renderFooter();
    expect(screen.getByRole('link', { name: 'Terms of Use' })).toHaveAttribute('href', '/terms');
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '/privacy');
    expect(screen.getByRole('link', { name: 'Data Deletion' })).toHaveAttribute('href', '/data-deletion');
    expect(screen.getByText(/Kopkad Technology Systems Ltd\. All rights reserved/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Cooperative Member Terms' })).toHaveAttribute(
      'href',
      '/coop-member-terms'
    );
    expect(screen.getByRole('link', { name: 'Platform Operator Terms' })).toHaveAttribute(
      'href',
      '/coop-platform-terms'
    );
    expect(screen.getByRole('link', { name: 'Cooperative Bye-Laws' })).toHaveAttribute('href', '/bylaws');
  });

  it('renders the current year in the copyright notice', () => {
    renderFooter();
    const year = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`© ${year} Kopkad`))).toBeInTheDocument();
  });

  it('shows the legal name, RC number and registered address as on the CAC documents', () => {
    renderFooter();
    expect(
      screen.getByText(/KOPKAD TECHNOLOGY SYSTEMS LTD · RC 9920179 · .*4A Akpabio Street, Uyo, Akwa Ibom State 520221, Nigeria/)
    ).toBeInTheDocument();
  });

  it('names no other company in the footer', () => {
    renderFooter();
    expect(screen.queryByText(/Ofektom/)).not.toBeInTheDocument();
  });

  it('renders a working mailto: link for the company email', () => {
    renderFooter();
    expect(screen.getByText('info@kopkad.ng').closest('a')).toHaveAttribute('href', 'mailto:info@kopkad.ng');
  });
});
