import Link from "next/dist/client/link";

const Header = () => {
	return (
		<header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b0b]/90 backdrop-blur-md">
			<nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
				<Link
					href="/#home"
					className="text-xl font-bold tracking-tight"
					aria-label="Home"
				>
					TechFinesse<span className="text-lime-400">.</span>
				</Link>

				<div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
					<Link href="/#projects" className="transition hover:text-white">
						Projects
					</Link>
					<Link href="/#services" className="transition hover:text-white">
						Services
					</Link>
					<Link href="/#about" className="transition hover:text-white">
						About
					</Link>
				</div>

				<a
					href="#contact"
					className="rounded-full border border-white/20 px-5 py-2.5 text-sm transition hover:border-lime-400 hover:bg-lime-400 hover:text-black"
				>
					Let&apos;s talk <span aria-hidden="true">↗</span>
				</a>
			</nav>
		</header>
	);
};
export default Header;
