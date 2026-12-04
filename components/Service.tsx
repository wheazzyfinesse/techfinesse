import { services } from "@/data/data";

const Service = () => {
	return (
		<section id="services" className="px-6 py-24 lg:px-10">
			<div className="mx-auto max-w-7xl">
				<p className="mb-3 text-sm uppercase tracking-[0.2em] text-lime-400">
					What I do
				</p>

				<h2 className="mb-14 text-4xl font-semibold tracking-tight sm:text-5xl">
					Development services.
				</h2>

				<div className="divide-y divide-white/10 border-y border-white/10">
					{services.map((service) => (
						<div
							key={service.number}
							className="grid gap-4 py-8 sm:grid-cols-[80px_1fr_1fr] sm:items-center"
						>
							<span className="text-sm text-gray-500">{service.number}</span>

							<h3 className="text-2xl font-medium">{service.title}</h3>

							<p className="max-w-md leading-7 text-gray-400">
								{service.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};
export default Service;
