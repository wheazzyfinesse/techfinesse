const Hero = () => {
	return (
		<section
			id="home"
			className="mx-auto grid min-h-[85vh] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.3fr_0.7fr] lg:px-10"
		>
			<div>
				<p className="mb-6 flex items-center gap-3 text-sm text-gray-400">
					<span className="h-2 w-2 rounded-full bg-lime-400" />
					Full-stack developer
				</p>

				<h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
					I build digital
					<br />
					products that
					<br />
					<span className="text-lime-400">solve problems.</span>
				</h1>

				<p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
					I&apos;m a developer focused on building practical web and mobile
					applications—from intuitive interfaces to reliable backend systems.
				</p>

				<div className="mt-10 flex flex-wrap gap-4">
					<a
						href="#projects"
						className="rounded-full bg-lime-400 px-7 py-3.5 font-medium text-black transition hover:bg-lime-300"
					>
						Explore my work <span aria-hidden="true">↘</span>
					</a>

					<a
						href="#contact"
						className="rounded-full border border-white/20 px-7 py-3.5 font-medium transition hover:border-white"
					>
						Contact me
					</a>
				</div>

				<div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 text-sm text-gray-500">
					<span>Web applications</span>
					<span>Mobile applications</span>
					<span>Backend systems</span>
				</div>
			</div>

			{/* Decorative code panel */}
			<div className="hidden lg:block">
				<div className="rounded-2xl border border-white/10 bg-[#111111] p-6 shadow-2xl">
					<div className="mb-8 flex gap-2">
						<span className="h-3 w-3 rounded-full bg-red-400/70" />
						<span className="h-3 w-3 rounded-full bg-yellow-400/70" />
						<span className="h-3 w-3 rounded-full bg-green-400/70" />
					</div>

					<div className="space-y-4 font-mono text-sm leading-7">
						<p className="text-gray-500">// Building useful things</p>
						<p>
							<span className="text-purple-400">const</span>{" "}
							<span className="text-white">developer</span> = {"{"}
						</p>
						<p className="pl-5">
							<span className="text-sky-300">focus</span>:{" "}
							<span className="text-lime-300">&quot;Full-stack&quot;</span>,
						</p>
						<p className="pl-5">
							<span className="text-sky-300">frontend</span>:{" "}
							<span className="text-lime-300">&quot;React&quot;</span>,
						</p>
						<p className="pl-5">
							<span className="text-sky-300">backend</span>:{" "}
							<span className="text-lime-300">&quot;Node.js&quot;</span>,
						</p>
						<p className="pl-5">
							<span className="text-sky-300">mindset</span>:{" "}
							<span className="text-lime-300">&quot;Keep learning&quot;</span>
						</p>
						<p>{"};"}</p>
					</div>

					<div className="mt-8 border-t border-white/10 pt-5 text-xs text-gray-500">
						<span className="text-lime-400">●</span> Available for opportunities
					</div>
				</div>
			</div>
		</section>
	);
};
export default Hero;
