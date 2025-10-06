// src/components/ProjectCard.tsx
type Props = {
  title: string;
  description: string;
};

const ProjectCard = ({ title, description }: Props) => {
  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-lg transition">
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-gray-600 mt-2">{description}</p>
    </div>
  );
};

export default ProjectCard;
