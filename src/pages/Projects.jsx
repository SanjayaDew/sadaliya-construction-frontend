import { useState } from 'react';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CTA from '../components/CTA';
import ProjectCard from '../components/ProjectCard';
import ProjectGallery from '../components/ProjectGallery';

import { projects } from '../data/projects';

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar />

      {/* Projects Page */}
      <section className="bg-brand-orange/10 px-4 pt-32 pb-20 sm:px-6 lg:px-8 lg:pt-40">
        <div className="mx-auto max-w-[1240px]">
          {/* Page Heading */}
          <div className="mb-14 text-center">
            <p className="text-brand-orange mb-4 text-sm font-bold tracking-[0.2em] uppercase">
              Our Work
            </p>

            <h1 className="text-brand-dark text-3xl font-bold sm:text-4xl lg:text-5xl">
              Our Construction Projects
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
              Explore our completed and ongoing construction projects. Every
              project represents our commitment to quality, reliability and
              customer satisfaction.
            </p>
          </div>

          {/* Project Cards */}
          <div className="space-y-8">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenGallery={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <CTA />

      {/* Footer */}
      <Footer />

      <ProjectGallery
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}

export default Projects;
