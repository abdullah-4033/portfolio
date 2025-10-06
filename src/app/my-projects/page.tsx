// src/app/my-projects/page.tsx
import ProjectCard from '../../components/ProjectCard';

const projects = [
  {
    title: 'Portfolio Website',
    description: 'A clean portfolio using Next.js 15 and Tailwind.',
  },
  {
    title: 'Todo App',
    description: 'Simple todo app with add/delete functionality.',
  },
];

const Projects = () => {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">My Projects</h2>
      <div className="grid gap-4">
        {projects.map((project, idx) => (
          <ProjectCard key={idx} title={project.title} description={project.description} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
