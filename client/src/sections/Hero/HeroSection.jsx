import { lazy } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Button from '../../components/ui/Button';

const HeroScene = lazy(() => import('../../components/3d/HeroScene'));

function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="section relative grid min-h-[82vh] grid-cols-1 items-center gap-10 py-16 md:grid-cols-12">
      <div className="gradient-orb absolute inset-0 -z-10" />
      <motion.div
        className="space-y-6 md:col-span-7"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <p className="text-sm uppercase tracking-[0.18em] text-zinc-400">Product Design + Engineering</p>
        <h1 className="text-4xl font-semibold leading-tight md:text-6xl">{t('heroTitle')}</h1>
        <p className="max-w-xl text-zinc-400">{t('heroSubtitle')}</p>
        <div className="flex gap-3">
          <a href="#projects">
            <Button>{t('viewProjects')}</Button>
          </a>
          <a href="#contact">
            <Button variant="secondary">{t('contact')}</Button>
          </a>
        </div>
      </motion.div>
      <div className="md:col-span-5 md:block">
        <HeroScene />
      </div>
    </section>
  );
}

export default HeroSection;
