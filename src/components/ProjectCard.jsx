function ProjectCard({ project, onOpenGallery }) {
  const hasImages = project.images && project.images.length > 0;

  return (
    <article className="border-brand-orange/30 overflow-hidden rounded-xl border bg-white shadow-md transition-shadow duration-300 hover:shadow-xl">
      {/* Image and Main Details */}
      <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[300px_1fr]">
        {/* Project Thumbnail */}
        <button
          type="button"
          onClick={() => hasImages && onOpenGallery(project)}
          disabled={!hasImages}
          aria-label={`View gallery for ${project.title}`}
          className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-gray-100 text-left lg:aspect-[4/3]"
        >
          {hasImages ? (
            <>
              <img
                src={project.images[0]}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/55">
                <span className="rounded-full border border-white px-4 py-2 text-sm font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Click to View
                </span>
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-gray-500">
              <span className="text-4xl">🏗️</span>
              <span className="text-sm font-medium">Images Coming Soon</span>
            </div>
          )}

          {/* Category */}
          <span className="bg-brand-orange absolute top-3 left-3 rounded px-3 py-1.5 text-xs font-bold text-white uppercase">
            {project.category}
          </span>

          {/* Status */}
          <span
            className={`absolute right-3 bottom-3 rounded-full border px-3 py-1.5 text-xs font-bold uppercase ${
              project.status === 'Completed'
                ? 'border-white bg-black/70 text-white'
                : 'border-green-500 bg-green-500/90 text-white'
            }`}
          >
            {project.status === 'Ongoing' ? 'On Going' : project.status}
          </span>
        </button>

        {/* Project Information */}
        <div className="min-w-0">
          <h2 className="text-brand-dark text-xl font-bold sm:text-2xl">
            {project.title}
          </h2>

          <div className="mt-3 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-2">
            <p>
              <span className="font-semibold">Client:</span> {project.client}
            </p>

            <p>
              <span className="font-semibold">Construction Site:</span>{' '}
              {project.location}
            </p>

            <p className="sm:col-span-2">
              <span className="font-semibold">Completion:</span>{' '}
              {project.completion}
            </p>
          </div>

          {project.services.length > 0 && (
            <div className="mt-4">
              <h3 className="text-sm font-bold uppercase">Services Provided</h3>

              <ul className="mt-2 grid gap-1 text-sm text-gray-700 sm:grid-cols-2">
                {project.services.map((service) => (
                  <li key={service} className="flex gap-2">
                    <span className="text-brand-orange">•</span>
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Project Description */}
      <div className="border-t border-gray-200 px-4 py-4 sm:px-5">
        <h3 className="text-brand-dark text-sm font-bold uppercase">
          Project Description
        </h3>

        <div className="mt-2 space-y-2 text-sm leading-relaxed text-gray-700">
          {project.description.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
