import { motion } from 'framer-motion';

const stats = [
  { label: 'Monthly Active Users', value: '82.4k', delta: '+12%' },
  { label: 'Conversion Rate', value: '6.8%', delta: '+1.1%' },
  { label: 'Revenue', value: '$214k', delta: '+9%' },
];

function MiniBar({ height }) {
  return <div style={{ height }} className="w-6 rounded-t bg-gradient-to-t from-accentPurple to-accentBlue" />;
}

function DashboardPreviewSection() {
  return (
    <section className="section py-20">
      <h2 className="mb-10 text-3xl font-semibold md:text-4xl">Dashboard Preview</h2>
      <motion.div
        className="card grid gap-6 p-6 md:grid-cols-2"
        initial={{ opacity: 0, rotateX: 8 }}
        whileInView={{ opacity: 1, rotateX: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        viewport={{ once: true }}
      >
        <div className="grid gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border bg-bg/50 p-4">
              <p className="text-xs text-zinc-400">{stat.label}</p>
              <p className="text-2xl font-semibold">{stat.value}</p>
              <p className="text-xs text-accentBlue">{stat.delta}</p>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-border bg-bg/50 p-4">
          <p className="mb-4 text-sm text-zinc-400">Weekly Performance</p>
          <div className="flex h-40 items-end gap-3">
            {[60, 90, 65, 120, 80, 140, 110].map((height, i) => (
              <MiniBar key={i} height={`${height}px`} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default DashboardPreviewSection;
