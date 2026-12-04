export const selectedProjects = [
	{
		number: "01",
		name: "BerryLizzy",
		category: "E-commerce · Mobile application",
		description:
			"A kidswear shopping experience with product discovery, cart management, authentication, and real-time customer support.",
		technologies: ["React Native", "Expo", "Redux Toolkit", "Express"],
		status: "In development",
		slug: "berrylizzy",
	},
	{
		number: "02",
		name: "Stockit",
		category: "Inventory · Full-stack application",
		description:
			"An inventory management application focused on product organisation, secure authentication, and efficient stock operations.",
		technologies: ["React", "JavaScript", "Postgresql", "Prisma"],
		status: "Completed",
		slug: "stockit",
	},
	{
		number: "03",
		name: "Real Estate Platform",
		category: "Web application · SEO",
		description:
			"A property discovery platform concept with location-based pages, search filters, and a focus on search engine visibility.",
		technologies: ["Next.js", "TypeScript", "SEO"],
		status: "Completed",
		slug: "real-estate",
	},
];

export const services = [
	{
		number: "01",
		title: "Web development",
		description:
			"Responsive websites and web applications built around your business goals.",
	},
	{
		number: "02",
		title: "E-commerce",
		description:
			"Online stores with product catalogues, shopping carts, and secure user experiences.",
	},
	{
		number: "03",
		title: "Full-stack development",
		description:
			"Frontend interfaces, backend APIs, databases, and application integrations.",
	},
	{
		number: "04",
		title: "Mobile Application development",
		description:
			"Native and cross-platform mobile applications with intuitive user interfaces and seamless performance.",
	},
];

export const technologies = [
	"JavaScript",
	"TypeScript",
	"React",
	"Next.js",
	"React Native",
	"Node.js",
	"Express",
	"MongoDB",
	"Redux Toolkit",
	"Tailwind CSS",
];
type ProjectScreenshot = {
	src: string;
	alt: string;
	title: string;
};

type Project = {
	slug: string;
	name: string;
	category: string;
	status: string;
	summary: string;
	overview: string;
	problem: string;
	solution: string;
	demoUrl: string;
	screenshots: ProjectScreenshot[];
	features: string[];
	technologies: string[];
	challenges: string[];
	nextSteps: string[];
};

const projects: Project[] = [
	{
		slug: "berrylizzy",
		name: "BerryLizzy",
		demoUrl: "/",
		category: "E-commerce · Mobile application",
		status: "In development",
		screenshots: [
			{
				src: "/projects/berrylizzy/dashboard.jpeg",
				alt: "BerryLizzy admin dashboard",
				title: "Dashboard",
			},
			{
				src: "/projects/berrylizzy/homepage.jpeg",
				alt: "BerryLizzy home page",
				title: "Shop homepage",
			},
			{
				src: "/projects/berrylizzy/profilepage.jpeg",
				alt: "BerryLizzyUser profile page",
				title: "Account Management ",
			},
		],
		summary:
			"A kidswear shopping experience designed to make browsing and purchasing products simple.",
		overview:
			"BerryLizzy is a kidswear e-commerce application. The project explores how a mobile shopping experience can connect product discovery, cart management, authentication, and customer communication.",
		problem:
			"An online store needs more than a product listing. Customers need a clear shopping journey, reliable cart state, secure authentication, and a way to communicate when they need help.",
		solution:
			"The application is being developed with a React Native frontend and a backend API. Redux Toolkit manages application state, while the backend is responsible for data and business logic.",
		features: [
			"Built in admin panel for shop management e.g product, orders, users and messages",
			"Product browsing and category navigation",
			"Shopping cart and wishlist",
			"Authentication and user profile",
			"Secure payment system using paystack",
			"Backend API integration",
			"Real-time customer chat with ai assistant and human support",
		],
		technologies: [
			"React Native",
			"Expo",
			"Expo Router",
			"TypeScript",
			"NativeWind",
			"Redux Toolkit",
			"Paystack Payment Gateway",
			"Express",
			"MongoDB",
			"Mongoose",
			"Clerk",
			"Socket.IO",
		],
		challenges: [
			"Organising shared application state",
			"Separating UI components from business logic",
			"Managing authentication state",
			"Integrating mobile navigation and backend services",
		],
		nextSteps: [
			"Improve automated test coverage",
			"Live customer purchase and real-time customer chat support testings",
			"Prepare a production deployment",
			"Publish to appstore and playstore",
		],
	},
	{
		slug: "stockit",
		name: "Stockit",
		demoUrl: "https://inventoryapp-smoky.vercel.app/",
		screenshots: [
			{
				src: "/projects/stockit/dashboard.png",
				alt: "Stockit inventory dashboard",
				title: "Dashboard",
			},
			{
				src: "/projects/stockit/inventory.png",
				alt: "Stockit product inventory",
				title: "Product details",
			},
			{
				src: "/projects/stockit/product-details.png",
				alt: "Stockit product details",
				title: "Product details",
			},
		],
		category: "Inventory · Full-stack application",
		status: "Completed",
		summary:
			"An inventory management application focused on organising products and managing stock operations.",
		overview:
			"Stockit is a full-stack application built to explore inventory management, data modelling, authentication, and reliable API design.",
		problem:
			"Businesses need a clear way to organise inventory and perform stock operations without losing track of product information.",
		solution:
			"The project uses Next.js and TypeScript with Postresql and prisma ORM for data persistence. The application is being structured around reusable components and well-defined data operations.",
		features: [
			"Product and inventory management",
			"Database-backed product records",
			"Authentication integration",
			"Typed application interfaces",
			"Inventory dashboard development",
		],
		technologies: [
			"Next.js",
			"TypeScript",
			"Clerk",
			"Postgresql",
			"prisma ORM",
			"Tailwind CSS",
			"Vercel services",
		],
		challenges: [
			"Working with strict TypeScript types",
			"Designing Prisma schemas",
			"Handling asynchronous database operations",
			"Keeping server and client responsibilities clear",
		],
		nextSteps: [
			"Complete core inventory workflows such excel report download",
			"Add automated tests",
			"Improve error handling",
		],
	},
	{
		slug: "real-estate",
		name: "Real Estate Platform",
		demoUrl: "https://realing.vercel.app/",
		category: "Web application · SEO",
		status: "Completed",
		screenshots: [
			{
				src: "/projects/real-estate/homepage.png",
				alt: "Real Estate platform homepage",
				title: "Homepage",
			},
			{
				src: "/projects/real-estate/property-listings.png",
				alt: "Real Estate property listings",
				title: "Property listings",
			},
			{
				src: "/projects/real-estate/property-details.png",
				alt: "Real Estate property details",
				title: "Property details",
			},
		],
		summary:
			"A property discovery platform concept built around location-based search and useful property filters.",
		overview:
			"This project is planned as a real estate website that helps visitors discover properties through location pages, search, and filtering.",
		problem:
			"Property websites need to make it easy for visitors to find relevant listings while also providing search engines with clear, useful page content.",
		solution:
			"The planned solution combines a responsive property search experience with location-focused pages and structured property information.",
		features: [
			"Property search and filtering",
			"Location-based landing pages",
			"Responsive property listings",
			"SEO-focused page structure",
		],
		technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
		challenges: [
			"Designing useful search filters",
			"Structuring location-based content",
			"Planning scalable property data",
		],
		nextSteps: [
			"Define the property data model",
			"Build the listing and detail pages",
			"Implement search and filters",
			"Add metadata and sitemap generation",
		],
	},
];

export const getProject = (slug: string) =>
	projects.find((project) => project.slug === slug);

export const generateStaticParams = () =>
	projects.map((project) => ({
		slug: project.slug,
	}));
