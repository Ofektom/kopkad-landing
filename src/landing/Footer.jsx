import React from 'react';
import { Link } from 'react-router-dom';
import { FaTwitter, FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { MapPin, Phone, Mail } from 'lucide-react';
import { APP_URL, goToApp, goToSection } from '../utils/appNav';
import { SUITE_PRODUCTS } from '../content/suite';

const Footer = () => {

  const links = {
    Product: [
      { label: 'Kopkad Wealth features',      action: () => window.location.assign(`${APP_URL}/#features`) },
      { label: 'Wealth Builder',       action: () => window.location.assign(`${APP_URL}/#wealth-builder`) },
      { label: 'Money Lessons (Blog)', action: () => window.location.assign('/blog') },
      { label: 'Free resources',       action: () => window.location.assign('/resources') },
      { label: 'FAQ',                  action: () => goToSection('faq') },
    ],
    Platform: [
      { label: 'The Kopkad Suite', action: () => goToSection('suite') },
      ...SUITE_PRODUCTS.map((p) => ({ label: p.name, action: () => goToSection(p.section) })),
    ],
    Account: [
      { label: 'Sign Up', action: () => goToApp('/signup') },
      { label: 'Log In',  action: () => goToApp('/login') },
    ],
    Contact: [
      { label: 'Address', action: () => {}, isAddress: true },
      { label: 'Phone',   action: () => {}, isPhone: true },
      { label: 'Email',   action: () => {}, isEmail: true },
    ],
  };

  const socials = [
    { icon: FaTwitter,    href: '#' },
    { icon: FaFacebookF,  href: '#' },
    { icon: FaInstagram,  href: '#' },
    { icon: FaLinkedinIn, href: '#' },
  ];

  const legal = [
    { label: 'Terms of Use',              to: '/terms' },
    { label: 'Privacy Policy',            to: '/privacy' },
    { label: 'Data Deletion',             to: '/data-deletion' },
    { label: 'Cooperative Member Terms',  to: '/coop-member-terms' },
    { label: 'Platform Operator Terms',   to: '/coop-platform-terms' },
    { label: 'Cooperative Bye-Laws',      to: '/bylaws' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl inline-block px-4 py-2.5 mb-4">
              <img
                src="/logo.svg"
                alt="Kopkad"
                style={{ width: '110px', height: '38px', objectFit: 'contain', objectPosition: 'center 48%' }}
              />
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Financial intelligence and wealth growth for Nigeria: plan every naira, save with interest, track your spending, and learn the habits that build wealth. Home of the Kopkad Suite: Kopkad Wealth, CoopX, Runns and more.
            </p>
            <div className="flex gap-3 mt-5">
              {socials.map(({ icon: Icon, href }, idx) => (
                <a key={idx} href={href} className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-cyan-700 flex items-center justify-center transition-colors">
                  <Icon size={14} className="text-gray-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-white text-sm font-semibold mb-4">{group}</h4>
              <ul className="space-y-2">
                {items.map(({ label, action, isAddress, isPhone, isEmail }) => (
                  <li key={label}>
                    {isAddress ? (
                      <div className="flex items-start gap-2 text-sm">
                        <MapPin className="text-cyan-400 mt-1 flex-shrink-0" size={12} />
                        <span className="leading-relaxed">
                          4A Akpabio Street,<br />
                          Uyo, Akwa Ibom State 520221,<br />
                          Nigeria
                        </span>
                      </div>
                    ) : isPhone ? (
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="text-cyan-400" size={12} />
                        <a href="tel:+2349079095259" className="hover:text-cyan-400 transition-colors">
                          09079095259
                        </a>
                      </div>
                    ) : isEmail ? (
                      <div className="flex flex-col gap-1 text-sm">
                        <span className="flex items-center gap-2">
                          <Mail className="text-cyan-400" size={12} />
                          <a href="mailto:support@kopkad.ng" className="hover:text-cyan-400 transition-colors">
                            support@kopkad.ng
                          </a>
                        </span>
                        <span className="flex items-center gap-2">
                          <Mail className="text-cyan-400" size={12} />
                          <a href="mailto:info@kopkad.ng" className="hover:text-cyan-400 transition-colors">
                            info@kopkad.ng
                          </a>
                        </span>
                      </div>
                    ) : (
                      <button onClick={action} className="text-sm hover:text-cyan-400 transition-colors text-left">
                        {label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal links */}
        <div className="border-t border-gray-800 pt-6 pb-4">
          <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-3">Legal</h4>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map(({ label, to }) => (
              <Link key={to} to={to} className="text-xs text-gray-500 hover:text-cyan-400 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Legal identity: exactly as on the CAC certificate and status report (business verification
            checks that the website names the same company, number and address as the documents). */}
        <div className="border-t border-gray-800 pt-5 flex flex-col gap-1.5 text-xs text-center sm:text-left">
          <p>© {new Date().getFullYear()} Kopkad Technology Systems Ltd. All rights reserved.</p>
          <p>
            KOPKAD TECHNOLOGY SYSTEMS LTD · RC 9920179 · A private company limited by shares, registered with the
            Corporate Affairs Commission of Nigeria · 4A Akpabio Street, Uyo, Akwa Ibom State 520221, Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
