import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Service from "@/components/Service";
import Project from "@/components/Project";

const HomePage = () => {
	return (
		<main className="min-h-screen bg-[#0b0b0b] text-white">
			<Hero />
			<Project />
			<Service />
			<About />
			<Contact />
		</main>
	);
};
export default HomePage;
