import { technologies } from "@/data/data";

const About = () => {
	return (
		<section
			id="about"
			className="border-y border-white/10 bg-[#101010] px-6 py-24 lg:px-10"
		>
			<div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
				<div>
					<p className="mb-3 text-sm uppercase tracking-[0.2em] text-lime-400">
						About me
					</p>

					<h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
						Developer by practice.
						<br />
						Engineer by mindset.
					</h2>
				</div>

				<div>
					<p className="leading-8 text-gray-400">
						I enjoy understanding how applications work from the user interface
						to the database. My focus is writing maintainable code, solving
						problems carefully, and continuously improving my engineering
						skills.
					</p>

					<h3 className="mb-5 mt-10 text-sm font-medium uppercase tracking-wider text-white">
						Technologies I work with
					</h3>

					<div className="flex flex-wrap gap-2">
						{technologies.map((technology) => (
							<span
								key={technology}
								className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-400"
							>
								{technology}
							</span>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};
export default About;
