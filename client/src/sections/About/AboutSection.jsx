import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const skills = ['Product Strategy', 'UX Systems', 'React Ecosystems', 'Node APIs', '3D Web Experiences', 'Design Ops'];
const timeline = [
  '2020 — Led digital transformation for a logistics SaaS',
  '2022 — Built design system used across 5 products',
  '2024 — Shipped immersive 3D storefront for DTC brand',
  '2026 — Focused on AI-assisted productivity interfaces',
];

function AboutSection() {
  useScrollReveal('.about-reveal');

  return (
    <section id="about" className="section py-20">
      <div className="mb-10">
        <h2 className="about-reveal text-3xl font-semibold md:text-4xl">About</h2>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <p className="about-reveal text-zinc-300">
          I partner with ambitious teams to transform ideas into reliable products. My process combines user-centered
          design, scalable architecture, and motion that communicates purpose.
        </p>
        <div className="about-reveal grid grid-cols-2 gap-3">
          {skills.map((skill) => (
            <div key={skill} className="card p-4 text-sm text-zinc-200">
              {skill}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-12 border-l border-border pl-5">
        {timeline.map((item) => (
          <motion.div
            key={item}
            className="about-reveal mb-6 text-zinc-400"
            initial={{ opacity: 0, x: -20, z: -10 }}
            whileInView={{ opacity: 1, x: 0, z: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.4 }}
          >
            {item}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default AboutSection;
