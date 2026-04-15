import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';

function ProjectsSection() {
  return (
    <section id="projects" className="section py-20">
      <h2 className="mb-10 text-3xl font-semibold md:text-4xl">Selected Projects</h2>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <motion.article
            key={project.slug}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="card overflow-hidden"
          >
            <div className="h-44 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>
            <div className="space-y-3 p-5">
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="text-sm text-zinc-400">{project.description}</p>
              <div className="flex flex-wrap gap-2 text-xs text-zinc-300">
                {project.tech.map((tag) => (
                  <span key={tag} className="rounded-full border border-border px-2 py-1">
                    {tag}
                  </span>
                ))}
              </div>
              <Link to={`/projects/${project.slug}`} className="inline-block text-sm text-accentBlue">
                View Case Study →
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
