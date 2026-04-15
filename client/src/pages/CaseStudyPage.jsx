import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { projects } from '../data/projects';

function CaseStudyPage() {
  const { slug } = useParams();

  const project = useMemo(() => projects.find((item) => item.slug === slug), [slug]);

  if (!project) {
    return <div className="section py-20">Project not found.</div>;
  }

  return (
    <main className="section py-16">
      <img src={project.image} alt={project.title} className="mb-8 h-72 w-full rounded-2xl object-cover" />
      <h1 className="mb-8 text-4xl font-semibold">{project.title}</h1>
      <div className="grid gap-5">
        <article className="card p-6"><h2 className="mb-2 text-xl">Problem</h2><p className="text-zinc-400">{project.problem}</p></article>
        <article className="card p-6"><h2 className="mb-2 text-xl">Approach</h2><p className="text-zinc-400">{project.approach}</p></article>
        <article className="card p-6"><h2 className="mb-2 text-xl">Tech Stack</h2><p className="text-zinc-400">{project.stack}</p></article>
        <article className="card p-6"><h2 className="mb-2 text-xl">Screenshots</h2><p className="text-zinc-400">Product imagery and workflows documented in presentation deck.</p></article>
        <article className="card p-6"><h2 className="mb-2 text-xl">Results</h2><p className="text-zinc-400">{project.results}</p></article>
      </div>
    </main>
  );
}

export default CaseStudyPage;
