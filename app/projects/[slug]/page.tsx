import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject } from "@/data/data";
import Image from "next/image";
import { Suspense } from "react";

type PageProps = {
	params: Promise<{ slug: string }>;
};
export const generateMetadata = async ({
	params,
}: PageProps): Promise<Metadata> => {
	const { slug } = await params;
	const project = getProject(slug);

	if (!project) {
		return {
			title: "Project not found",
		};
	}

	return {
		title: `${project.name} | TechFinesse`,
		description: project.summary,
	};
};

const ProjectDetailsPage = async ({ params }: PageProps) => {
	const { slug } = await params;
	const project = getProject(slug);

	if (!project) {
		notFound();
	}

	return (
		<Suspense fallback={<div>Loading project...</div>}>
			<section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
				<p className="mb-5 text-sm uppercase tracking-[0.2em] text-lime-400">
					{project.category}
				</p>

				<div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
					<h1 className="max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">
						{project.name}
					</h1>

					<span className="w-fit rounded-full border border-white/15 px-4 py-2 text-sm text-gray-400">
						{project.status}
					</span>
				</div>

				<p className="mt-8 max-w-3xl text-xl leading-9 text-gray-400">
					{project.summary}
				</p>
				{project.demoUrl && (
					<a
						href={project.demoUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime-400 px-6 py-3 font-medium text-black transition hover:bg-lime-300"
					>
						Visit live demo
						<span aria-hidden="true">↗</span>
					</a>
				)}
				{/* Project overview */}
				{project.screenshots && project.screenshots.length > 0 && (
					<section className="mt-20">
						<div className="mb-8">
							<p className="mb-3 text-sm uppercase tracking-[0.2em] text-lime-400">
								Application preview
							</p>

							<h2 className="text-3xl font-semibold">Inside the application</h2>
						</div>

						<div className="grid gap-6 md:grid-cols-2">
							{project.screenshots.map((screenshot) => (
								<figure
									key={screenshot.src}
									className="overflow-hidden rounded-2xl border border-white/10 bg-[#111111]"
								>
									<div className="relative aspect-video">
										<Image
											src={screenshot.src}
											alt={screenshot.alt}
											fill
											sizes="(max-width: 768px) 100vw, 50vw"
											className="object-cover"
										/>
									</div>

									<figcaption className="px-5 py-4 text-sm text-gray-400">
										{screenshot.title}
									</figcaption>
								</figure>
							))}
						</div>
					</section>
				)}

				<div className="mt-20 grid gap-12 border-t border-white/10 pt-12 md:grid-cols-[200px_1fr]">
					<h2 className="text-sm uppercase tracking-wider text-gray-500">
						Overview
					</h2>

					<p className="max-w-3xl text-lg leading-8 text-gray-300">
						{project.overview}
					</p>
				</div>
				{/* Problem and solution */}
				<div className="mt-16 grid gap-6 md:grid-cols-2">
					<article className="rounded-2xl border border-white/10 bg-[#111111] p-8">
						<h2 className="mb-5 text-2xl font-semibold">The problem</h2>
						<p className="leading-8 text-gray-400">{project.problem}</p>
					</article>

					<article className="rounded-2xl border border-white/10 bg-[#111111] p-8">
						<h2 className="mb-5 text-2xl font-semibold">The approach</h2>
						<p className="leading-8 text-gray-400">{project.solution}</p>
					</article>
				</div>

				{/* Features */}
				<section className="mt-20">
					<h2 className="mb-8 text-3xl font-semibold">Key features</h2>

					<ul className="grid gap-4 sm:grid-cols-2">
						{project.features.map((feature) => (
							<li
								key={feature}
								className="flex gap-3 rounded-xl border border-white/10 p-5 text-gray-300"
							>
								<span className="text-lime-400">↗</span>
								{feature}
							</li>
						))}
					</ul>
				</section>

				{/* Technologies */}
				<section className="mt-20 border-t border-white/10 pt-12">
					<h2 className="mb-8 text-3xl font-semibold">Technology stack</h2>

					<div className="flex flex-wrap gap-3">
						{project.technologies.map((technology) => (
							<span
								key={technology}
								className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-400"
							>
								{technology}
							</span>
						))}
					</div>
				</section>

				{/* Engineering challenges */}
				<section className="mt-20 grid gap-12 border-t border-white/10 pt-12 md:grid-cols-[200px_1fr]">
					<h2 className="text-sm uppercase tracking-wider text-gray-500">
						Engineering
					</h2>

					<div>
						<h3 className="mb-6 text-3xl font-semibold">
							Challenges and decisions
						</h3>

						<ul className="space-y-4">
							{project.challenges.map((challenge) => (
								<li
									key={challenge}
									className="border-b border-white/10 pb-4 leading-7 text-gray-400"
								>
									{challenge}
								</li>
							))}
						</ul>
					</div>
				</section>

				{/* Next steps */}
				<section className="mt-20 grid gap-12 border-t border-white/10 pt-12 md:grid-cols-[200px_1fr]">
					<h2 className="text-sm uppercase tracking-wider text-gray-500">
						What&apos;s next
					</h2>

					<div>
						<h3 className="mb-6 text-3xl font-semibold">Next steps</h3>

						<ul className="space-y-4">
							{project.nextSteps.map((step) => (
								<li key={step} className="flex gap-3 leading-7 text-gray-400">
									<span className="text-lime-400">→</span>
									{step}
								</li>
							))}
						</ul>
					</div>
				</section>

				{/* Contact CTA */}
				<section className="mt-24 rounded-2xl border border-white/10 bg-[#111111] p-8 sm:p-12">
					<p className="mb-4 text-sm uppercase tracking-wider text-lime-400">
						Have a project in mind?
					</p>

					<h2 className="max-w-2xl text-3xl font-semibold sm:text-4xl">
						Let&apos;s build something useful.
					</h2>

					<Link
						href="/#contact"
						className="mt-8 inline-flex rounded-full bg-lime-400 px-6 py-3 font-medium text-black transition hover:bg-lime-300"
					>
						Get in touch ↗
					</Link>
				</section>
			</section>
		</Suspense>
	);
};

export default ProjectDetailsPage;
