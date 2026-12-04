const Contact = () => {
	return (
		<section id="contact" className="px-6 py-28 lg:px-10">
			<div className="mx-auto max-w-7xl">
				<p className="mb-4 text-sm uppercase tracking-[0.2em] text-lime-400">
					Contact
				</p>

				<h2 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">
					Have a project
					<br />
					<span className="text-lime-400">in mind?</span>
				</h2>

				<p className="mt-8 max-w-xl leading-7 text-gray-400">
					I&apos;m interested in meaningful projects, development opportunities,
					and collaborations.
				</p>

				<a
					href="mailto:wheazzyfinesse@gmail.com"
					className="mt-10 inline-flex items-center gap-3 rounded-full bg-lime-400 px-7 py-4 font-medium text-black transition hover:bg-lime-300"
				>
					email me<span aria-hidden="true">↗</span>
				</a>
			</div>
		</section>
	);
};
export default Contact;
