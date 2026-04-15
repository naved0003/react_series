import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const links = [
  { href: '#projects', key: 'navProjects' },
  { href: '#about', key: 'navAbout' },
  { href: '#contact', key: 'navContact' },
];

function Navbar() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const next = i18n.language === 'en' ? 'es' : 'en';
    i18n.changeLanguage(next);
    localStorage.setItem('lang', next);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-bg/85 backdrop-blur">
      <nav className="section flex h-16 items-center justify-between">
        <span className="font-semibold tracking-wide">A.Design</span>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.key} href={link.href} className="text-sm text-zinc-300 transition hover:text-white">
              {t(link.key)}
            </a>
          ))}
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={toggleLanguage}
          className="rounded-lg border border-border px-3 py-1 text-sm"
        >
          {i18n.language.toUpperCase()}
        </motion.button>
      </nav>
    </header>
  );
}

export default Navbar;
