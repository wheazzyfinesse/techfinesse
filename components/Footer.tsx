import CurrentYear from "./CurrentYear";

const Footer = () => {
	return (
		<footer className="border-t border-white/10 px-6 py-7 lg:px-10">
			<div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-gray-500 sm:flex-row">
				<p>
					© <CurrentYear /> TechFinesse. All rights reserved.
				</p>

				<div className="flex gap-6">
					<a
						href="https://github.com/wheazzyfinesse"
						target="_blank"
						rel="noreferrer"
						className="transition hover:text-white"
					>
						GitHub ↗
					</a>
					<a
						href="https://www.instagram.com/wheazzyfinesse"
						target="_blank"
						rel="noreferrer"
						className="transition hover:text-white"
					>
						Instagram ↗
					</a>
				</div>
			</div>
		</footer>
	);
};
export default Footer;
