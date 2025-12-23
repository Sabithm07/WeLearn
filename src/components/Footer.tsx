import React from 'react';
import { Linkedin, Twitter, Github } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass border-t mt-auto" style={{ borderColor: 'var(--color-glass-border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold text-lg mb-4" style={{ color: '#1f7135' }}>
              WeConnect
            </h4>
            <p className="text-sm mb-4" style={{ color: 'var(--color-text-secondary)' }}>
              Your complete learning-to-employment platform
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                <Github size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              <li>
                <button onClick={() => onNavigate('/welearn')} className="hover:underline">
                  WeLearn
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/weemploy')} className="hover:underline">
                  WeEmploy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/weeducate')} className="hover:underline">
                  WeEducate
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/blog')} className="hover:underline">
                  Blog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/help')} className="hover:underline">
                  Help Center
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              <li>
                <button onClick={() => onNavigate('/about')} className="hover:underline">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/contact')} className="hover:underline">
                  Contact Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/careers')} className="hover:underline">
                  Careers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/press')} className="hover:underline">
                  Press Kit
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              <li>
                <button onClick={() => onNavigate('/privacy')} className="hover:underline">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/terms')} className="hover:underline">
                  Terms of Service
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/cookies')} className="hover:underline">
                  Cookie Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/accessibility')} className="hover:underline">
                  Accessibility
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderColor: 'var(--color-glass-border)' }}>
          <p className="text-sm" style={{ color: 'var(--color-text-tertiary)' }}>
            © {currentYear} WeConnect. All rights reserved.
          </p>
          <p className="text-sm" style={{ color: 'var(--color-text-tertiary)' }}>
            Made with ❤️ in UAE
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
