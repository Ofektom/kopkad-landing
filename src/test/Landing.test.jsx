import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import Landing from '../landing/Landing';
import { COOP_URL, RUNNS_URL } from '../content/suite';

describe('Landing', () => {
  let onStartClick;
  let onCoopClick;
  let onMerchantClick;

  beforeEach(() => {
    onStartClick = vi.fn();
    onCoopClick = vi.fn();
    onMerchantClick = vi.fn();
  });

  it('opens with the Kopkad Suite, then the Kopkad section with its headline and highlight stats', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Kopkad Suite');
    const kopkad = document.getElementById('kopkad');
    expect(within(kopkad).getByRole('heading', { level: 2 })).toHaveTextContent('Know your money. Grow your wealth.');
    expect(screen.getByText('Financial Intelligence · Wealth Growth')).toBeInTheDocument();
    expect(screen.getByText('₦2.4T+')).toBeInTheDocument();
    expect(screen.getByText('40,000+')).toBeInTheDocument();
    expect(screen.getByText('80M+')).toBeInTheDocument();
  });

  it('calls onStartClick when a "Start Building Wealth" button is clicked', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} />);
    const buttons = screen.getAllByRole('button', { name: /Start Building Wealth/i });
    expect(buttons.length).toBeGreaterThanOrEqual(2);
    fireEvent.click(buttons[0]);
    expect(onStartClick).toHaveBeenCalledTimes(1);
    expect(onCoopClick).not.toHaveBeenCalled();
  });

  it('calls onCoopClick when a "Run a Cooperative" button is clicked', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} />);
    const buttons = screen.getAllByRole('button', { name: /Run a Cooperative/i });
    expect(buttons.length).toBeGreaterThanOrEqual(2);
    fireEvent.click(buttons[0]);
    expect(onCoopClick).toHaveBeenCalledTimes(1);
    expect(onStartClick).not.toHaveBeenCalled();
  });

  it('renders the CoopX by Kopkad section with its three core pillars', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} />);
    expect(screen.getByRole('heading', { level: 2, name: /CoopX by Kopkad/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Member Savings Wallet' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Thrift Contribution' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Loans' })).toBeInTheDocument();
  });

  it('calls onCoopClick when "Explore Cooperative by Kopkad" is clicked', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} />);
    fireEvent.click(screen.getByRole('button', { name: /Explore Cooperative by Kopkad/i }));
    expect(onCoopClick).toHaveBeenCalledTimes(1);
  });

  it('gives only an overview of the wider catalogue and points to the coop site', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} />);
    // The detailed 8-item service grid moved to cooperative.kopkad.ng — the
    // landing page keeps a one-line summary and a link instead.
    expect(screen.queryByText('KYC Enablement')).not.toBeInTheDocument();
    expect(screen.queryByText('Directory Listing')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'cooperative.kopkad.ng' }));
    expect(onCoopClick).toHaveBeenCalledTimes(1);
  });

  it('renders the main app feature grid', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} />);
    [
      'AJO Daily Card Marking',
      'QR Physical Card System',
      'Wallet & Account Number',
      'Merchant POS',
      'Pay Without Data',
      'SMS & Email Notifications',
      'Expense Tracking',
      'Financial Awareness',
    ].forEach((title) => {
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument();
    });
    // Sold as a wealth-growth toolkit: the wealth tools lead the grid.
    const grid = screen.getByRole('heading', { level: 3, name: 'AJO Daily Card Marking' }).closest('.grid');
    expect(grid.querySelector('h3')).toHaveTextContent('Wealth Builder');
    expect(screen.getByText('Your Wealth Toolkit')).toBeInTheDocument();
    // Wealth Builder (which replaced the old cash flow / budget / expense
    // tracker) and Thrift are advertised; the old tools by name and the
    // sub-agent network are not.
    expect(screen.getByRole('heading', { level: 3, name: 'Wealth Builder' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Thrift (Ajo/Esusu) Groups' })).toBeInTheDocument();
    ['Cash Flow Monitoring', 'Budget Planner', 'Daily Expense Tracker', 'Agent & Sub-Agent Network'].forEach((title) => {
      expect(screen.queryByText(title)).not.toBeInTheDocument();
    });
    expect(screen.queryByRole('button', { name: /Start Tracking/i })).not.toBeInTheDocument();
    // "Locked Savings" is also used as a badge label in the spotlight section above,
    // so the feature-grid card heading is the second occurrence.
    expect(screen.getAllByText("Locked Savings").length).toBeGreaterThanOrEqual(2);
  });

  it('renders the merchant POS spotlight with its three POS actions and the QR account', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} onMerchantClick={onMerchantClick} />);
    expect(document.getElementById('merchants')).toBeInTheDocument();
    expect(screen.getByText(/Your phone is the POS\. Your customer doesn.t need one\./)).toBeInTheDocument();
    ['Charge Customer', 'To Kopkad', 'To Bank', 'One account, one QR'].forEach((title) => {
      expect(screen.getByText(title, { selector: 'p' })).toBeInTheDocument();
    });
  });

  it('renders the field agent section: register, mark, platform-paid commission, and Thrift groups', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} onMerchantClick={onMerchantClick} />);
    expect(document.getElementById('field-agents')).toBeInTheDocument();
    ['Register customers', 'Mark savings in seconds', 'Earn commission, paid by Kopkad', 'Grow your rank', 'Run Thrift groups', 'Invite with one link'].forEach((title) => {
      expect(screen.getByText(title, { selector: 'p' })).toBeInTheDocument();
    });
    expect(screen.getByText(/your customers never pay commission/i)).toBeInTheDocument();
    // Only the suite section announces something that is not live yet; the field agent section must not.
    expect(within(document.getElementById('field-agents')).queryByText('Coming soon')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Become a Field Agent/i }));
    expect(onMerchantClick).toHaveBeenCalledTimes(1);
  });

  it('renders the Wealth Builder section: tiers, five tools, lessons and a sign-up call to action', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} onMerchantClick={onMerchantClick} />);
    const section = document.getElementById('wealth-builder');
    expect(section).toBeInTheDocument();
    ['Seed', 'Grow', 'Harvest'].forEach((tier) => expect(within(section).getAllByText(tier).length).toBeGreaterThan(0));
    ['Plan', 'Track', 'Budget', 'Insights'].forEach((tool) => expect(within(section).getByText(tool, { selector: 'p' })).toBeInTheDocument());
    expect(within(section).getByText('The pie: pay yourself first').closest('a')).toHaveAttribute('href', '/blog/the-pie-pay-yourself-first');
    expect(within(section).getByRole('link', { name: /Read the money lessons/i })).toHaveAttribute('href', '/blog');
    expect(within(section).getByText(/education only, not financial advice/i)).toBeInTheDocument();
  });

  it('calls onMerchantClick from "Become a Merchant" and onStartClick from "Start Investing"', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} onMerchantClick={onMerchantClick} />);
    fireEvent.click(screen.getByRole('button', { name: 'Become a Merchant' }));
    expect(onMerchantClick).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: /Start Investing/i }));
    expect(onStartClick).toHaveBeenCalledTimes(1);
  });

  it('renders the "How It Works" steps in order', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} />);
    expect(screen.getByText('Know Your Money')).toBeInTheDocument();
    expect(screen.getByText('Plan & Save First')).toBeInTheDocument();
    expect(screen.getByText('Grow & Keep Learning')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('calls the correct handler for the "How It Works" CTA buttons', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} />);
    fireEvent.click(screen.getAllByRole('button', { name: /Start Building Wealth/i })[1]);
    expect(onStartClick).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Launch a Cooperative/i }));
    expect(onCoopClick).toHaveBeenCalledTimes(1);
  });

  it('renders all three testimonials', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} />);
    expect(screen.getByText('Amaka O.')).toBeInTheDocument();
    expect(screen.getByText('Chukwudi E.')).toBeInTheDocument();
    expect(screen.getByText('Fatima B.')).toBeInTheDocument();
    expect(screen.getByText(/I used to carry exercise books/i)).toBeInTheDocument();
  });

  it('FAQ answers are hidden until their question is clicked, and toggle closed again', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} />);
    const question = screen.getByText('What is Kopkad?');
    expect(screen.queryByText(/financial intelligence and wealth growth app/i)).not.toBeInTheDocument();

    fireEvent.click(question);
    expect(screen.getByText(/financial intelligence and wealth growth app/i)).toBeInTheDocument();

    fireEvent.click(question);
    expect(screen.queryByText(/financial intelligence and wealth growth app/i)).not.toBeInTheDocument();
  });

  it('each FAQ item toggles independently', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} />);
    fireEvent.click(screen.getByText('What is Kopkad?'));
    fireEvent.click(screen.getByText("What is Locked Savings?"));

    expect(screen.getByText(/financial intelligence and wealth growth app/i)).toBeInTheDocument();
    expect(screen.getByText(/lock a sum for 3 to 12 months/i)).toBeInTheDocument();
  });

  it('answers the merchant FAQs and no longer has the Cash Flow Monitor FAQ', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} />);
    expect(screen.queryByText('How does the Cash Flow Monitor work?')).not.toBeInTheDocument();
    fireEvent.click(screen.getByText('How does a merchant charge a customer?'));
    expect(screen.getByText(/6-digit code that expires in 3 minutes/i)).toBeInTheDocument();
    fireEvent.click(screen.getByText('Do my customers need the Kopkad app, a smartphone, or data?'));
    expect(screen.getByText(/even a basic phone works/i)).toBeInTheDocument();
  });

  it('renders the final CTA section and wires both buttons to their handlers', () => {
    render(<Landing onStartClick={onStartClick} onCoopClick={onCoopClick} />);
    expect(screen.getByText('Ready to grow your wealth?')).toBeInTheDocument();

    const startButtons = screen.getAllByRole('button', { name: /Start Building Wealth/i });
    const coopButtons = screen.getAllByRole('button', { name: /Run a Cooperative/i });

    fireEvent.click(startButtons[startButtons.length - 1]);
    fireEvent.click(coopButtons[coopButtons.length - 1]);

    expect(onStartClick).toHaveBeenCalled();
    expect(onCoopClick).toHaveBeenCalled();
  });

  it('renders without crashing and without invoking handlers when props are omitted', () => {
    expect(() => render(<Landing />)).not.toThrow();
    const buttons = screen.getAllByRole('button', { name: /Start Building Wealth/i });
    expect(() => fireEvent.click(buttons[0])).not.toThrow();
  });
});

describe('Kopkad Suite', () => {
  it('lists every product in the hero with its status and home page', () => {
    render(<Landing />);
    const tile = (id) => screen.getByTestId(`suite-${id}`);
    expect(within(tile('kopkad')).getByText('Live')).toBeInTheDocument();
    expect(within(tile('coopx')).getByText('Live')).toBeInTheDocument();
    expect(within(tile('runns')).getByText('Launching in Uyo')).toBeInTheDocument();
    expect(within(tile('dosebooks')).getByText('Coming soon')).toBeInTheDocument();
    expect(within(tile('coopx')).getByRole('link', { name: 'CoopX' })).toHaveAttribute('href', COOP_URL);
    expect(within(tile('runns')).getByRole('link', { name: 'Runns' })).toHaveAttribute('href', RUNNS_URL);
    // Products whose home is this page scroll to their section.
    expect(within(tile('kopkad')).getByRole('link', { name: 'Kopkad' })).toHaveAttribute('href', '#kopkad');
    expect(within(tile('dosebooks')).getByRole('link', { name: 'Dosebooks' })).toHaveAttribute('href', '#dosebooks');
  });

  it('scrolls to a product section from its tile or its Overview link', () => {
    render(<Landing />);
    const runns = document.getElementById('runns');
    runns.scrollIntoView = vi.fn();
    fireEvent.click(within(screen.getByTestId('suite-runns')).getByRole('link', { name: /Overview/ }));
    expect(runns.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    const kopkad = document.getElementById('kopkad');
    kopkad.scrollIntoView = vi.fn();
    fireEvent.click(within(screen.getByTestId('suite-kopkad')).getByRole('link', { name: 'Kopkad' }));
    expect(kopkad.scrollIntoView).toHaveBeenCalled();
  });

  it('gives every product its own section', () => {
    render(<Landing />);
    ['kopkad', 'coopx', 'runns', 'dosebooks'].forEach((id) => expect(document.getElementById(id)).toBeInTheDocument());
  });

  it('describes Runns with its offerings and links to its site and agent sign-up', () => {
    render(<Landing />);
    const section = document.getElementById('runns');
    expect(within(section).getByRole('heading', { level: 2 })).toHaveTextContent('Your market runs, done for you.');
    ['Send your list your way', 'A verified agent near you', 'You approve every change', 'Money held safe', 'Live tracking and chat', 'A PIN at your gate']
      .forEach((t) => expect(within(section).getByRole('heading', { level: 3, name: t })).toBeInTheDocument());
    expect(within(section).getByRole('link', { name: /Visit Runns/ })).toHaveAttribute('href', RUNNS_URL);
    expect(within(section).getByRole('link', { name: 'Become an agent' })).toHaveAttribute('href', `${RUNNS_URL}/become-an-agent`);
    // Runns copy never calls held money "escrow".
    expect(section.textContent).not.toMatch(/escrow/i);
  });

  it('keeps the pharmacy product as coming soon, with an email to join the pilot', () => {
    render(<Landing />);
    const section = document.getElementById('dosebooks');
    expect(within(section).getByText('Coming soon')).toBeInTheDocument();
    expect(within(section).getByRole('button', { name: /Ask to be a pilot shop/ })).toBeInTheDocument();
  });
});
