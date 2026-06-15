// app/projects/page.tsx
import Image from 'next/image';

const projects = [
  {
    title: "Project 1",
    description: "A simple todo app built with React",
    image: "/project1.jpg", // We'll add images later
    link: "#"
  },
  {
    title: "Project 2",
    description: "Weather app using public API",
    image: "/project2.jpg",
    link: "#"
  }
];

export default function Projects() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold mb-12">My Projects</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg">
            <div className="relative h-64">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <a href={project.link} className="text-blue-600 hover:underline">
                View Project →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}