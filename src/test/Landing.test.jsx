import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within, act } from '@testing-library/react';
import Landing from '../landing/Landing';
import { APP_URL, COOP_URL, RUNNS_URL, SUITE_PRODUCTS } from '../content/suite';

describe('kopkad.ng home: the Kopkad Suite', () => {
  it('opens with the suite as the page heading', () => {
    render(<Landing />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Kopkad Suite');
  });

  it('shows every product as a card, linking to its home page', () => {
    render(<Landing />);
    const tile = (id) => screen.getByTestId(`suite-${id}`);
    expect(within(tile('kopkad')).getByRole('link', { name: 'Kopkad Wealth' })).toHaveAttribute('href', APP_URL);
    expect(within(tile('coopx')).getByRole('link', { name: 'CoopX' })).toHaveAttribute('href', COOP_URL);
    expect(within(tile('runns')).getByRole('link', { name: 'Runns' })).toHaveAttribute('href', RUNNS_URL);
    // No site yet: the pharmacy product scrolls to its section.
    expect(within(tile('dosebooks')).getByRole('link', { name: 'Dosebooks' })).toHaveAttribute('href', '#dosebooks');
  });

  it('labels only the products that are not open yet', () => {
    render(<Landing />);
    expect(within(screen.getByTestId('suite-runns')).getByText('Launching in Uyo')).toBeInTheDocument();
    expect(within(screen.getByTestId('suite-dosebooks')).getByText('Coming soon')).toBeInTheDocument();
    expect(within(screen.getByTestId('suite-kopkad')).queryByText(/coming soon|launching/i)).not.toBeInTheDocument();
  });

  it('gives every product a section with its offerings and a way in', () => {
    render(<Landing />);
    SUITE_PRODUCTS.forEach((p) => {
      const section = document.getElementById(p.section);
      expect(section).toBeInTheDocument();
      expect(within(section).getByRole('heading', { level: 2 })).toHaveTextContent(p.tagline);
      p.offerings.forEach(({ title }) => expect(within(section).getByText(title)).toBeInTheDocument());
    });
    expect(within(document.getElementById('kopkad')).getByRole('link', { name: 'Open Kopkad Wealth' })).toHaveAttribute('href', APP_URL);
    expect(within(document.getElementById('runns')).getByRole('link', { name: 'Become an agent' })).toHaveAttribute('href', `${RUNNS_URL}/become-an-agent`);
    expect(within(document.getElementById('dosebooks')).getByRole('button', { name: 'Ask to be a pilot shop' })).toBeInTheDocument();
  });

  it('keeps Kopkad Wealth short here: its detail lives on the app home page', () => {
    render(<Landing />);
    const section = document.getElementById('kopkad');
    expect(within(section).getAllByRole('term')).toHaveLength(3);
    expect(within(section).getByRole('link', { name: 'See everything it does' })).toHaveAttribute('href', `${APP_URL}/#features`);
    ['features', 'wealth-builder', 'field-agents', 'how-it-works', 'merchants'].forEach((id) => {
      expect(document.getElementById(id)).not.toBeInTheDocument();
    });
  });

  it('never calls held money "escrow"', () => {
    render(<Landing />);
    expect(document.body.textContent).not.toMatch(/escrow/i);
  });

  it('scrolls to the pharmacy section from its panel', () => {
    render(<Landing />);
    const section = document.getElementById('dosebooks');
    section.scrollIntoView = vi.fn();
    fireEvent.click(within(screen.getByTestId('suite-dosebooks')).getByRole('link', { name: 'Dosebooks' }));
    expect(section.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
  });

  it('answers suite questions one at a time', () => {
    render(<Landing />);
    const q = screen.getByRole('button', { name: 'What is Runns?' });
    expect(q).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(q);
    expect(q).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/launching in Uyo/i, { selector: 'p' })).toBeInTheDocument();
    fireEvent.click(q);
    expect(q).toHaveAttribute('aria-expanded', 'false');
  });

  it('shows all four products at once on wider screens, with nothing hidden', () => {
    render(<Landing />);
    const cards = document.querySelectorAll('.suite-card');
    expect(cards).toHaveLength(SUITE_PRODUCTS.length);
    cards.forEach((li) => expect(li).not.toHaveAttribute('aria-hidden'));
  });

  it('on phones shows one product at a time, moves on every few seconds, and lets people pick or pause', () => {
    const original = window.matchMedia;
    window.matchMedia = (q) => ({ matches: q.includes('max-width: 767px'), addEventListener() {}, removeEventListener() {} });
    vi.useFakeTimers();
    try {
      render(<Landing />);
      const shown = () => [...document.querySelectorAll('.suite-card')].filter((li) => !li.hasAttribute('aria-hidden'));
      expect(shown()).toHaveLength(1);
      expect(shown()[0]).toHaveAttribute('data-testid', `suite-${SUITE_PRODUCTS[0].id}`);
      act(() => { vi.advanceTimersByTime(5000); });
      expect(shown()[0]).toHaveAttribute('data-testid', `suite-${SUITE_PRODUCTS[1].id}`);
      fireEvent.click(screen.getByRole('button', { name: `Show ${SUITE_PRODUCTS[3].name}` }));
      expect(shown()[0]).toHaveAttribute('data-testid', `suite-${SUITE_PRODUCTS[3].id}`);
      fireEvent.click(screen.getByRole('button', { name: 'Pause the products' }));
      expect(screen.getByRole('button', { name: 'Play the products' })).toHaveAttribute('aria-pressed', 'true');
      act(() => { vi.advanceTimersByTime(20000); });
      expect(shown()[0]).toHaveAttribute('data-testid', `suite-${SUITE_PRODUCTS[3].id}`);
      shown().length && document.querySelectorAll('.suite-card[aria-hidden="true"]').forEach((li) => expect(li).toHaveAttribute('inert'));
    } finally {
      vi.useRealTimers();
      window.matchMedia = original;
    }
  });
});
