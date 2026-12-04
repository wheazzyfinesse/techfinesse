import { selectedProjects } from "@/data/data";
import Link from "next/link";
const Project = () => {
	return (
		<section
			id="projects"
			className="border-t border-white/10 bg-[#101010] px-6 py-24 lg:px-10"
		>
			<div className="mx-auto max-w-7xl">
				<div className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
					<div>
						<p className="mb-3 text-sm uppercase tracking-[0.2em] text-lime-400">
							Selected Projects
						</p>
						<h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
							Projects I&apos;m building.
						</h2>
					</div>

					<p className="max-w-md leading-7 text-gray-400">
						Real projects that help me apply engineering principles and build
						useful digital experiences.
					</p>
				</div>

				<div className="grid gap-6 md:grid-cols-2">
					{selectedProjects.map((project) => (
						<article
							key={project.number}
							className="group rounded-2xl border border-white/10 bg-[#151515] p-6 transition hover:border-lime-400/40 sm:p-8"
						>
							<div className="mb-8 flex items-center justify-between">
								<span className="text-sm text-gray-500">{project.number}</span>
								<span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
									{project.status}
								</span>
							</div>

							<p className="mb-3 text-sm text-lime-400">{project.category}</p>

							<h3 className="text-3xl font-semibold tracking-tight">
								{project.name}
							</h3>

							<p className="mt-4 min-h-20 leading-7 text-gray-400">
								{project.description}
							</p>

							<div className="mt-6 flex flex-wrap gap-2">
								{project.technologies.map((technology) => (
									<span
										key={technology}
										className="rounded-md bg-white/5 px-3 py-1.5 text-xs text-gray-300"
									>
										{technology}
									</span>
								))}
							</div>

							<Link
								href={`/projects/${project.slug}`}
								className="mt-8 inline-flex items-center gap-2 text-sm text-lime-400 transition hover:text-lime-300"
							>
								View case study <span aria-hidden="true">↗</span>
							</Link>
						</article>
					))}
				</div>
			</div>
		</section>
	);
};
export default Project;
