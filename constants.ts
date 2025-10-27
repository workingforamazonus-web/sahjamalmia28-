
import { Service, TeamMember, Project, FAQ, Testimonial, ProjectCategory } from './types';
import { WordPressIcon, FigmaIcon, BookOpenIcon, ImageIcon } from './components/IconComponents';

export const SERVICES: Service[] = [
  { id: 'wp', title: 'WordPress Development', description: 'Robust, scalable, and responsive websites built with WordPress & Elementor, tailored for your unique vision.', icon: WordPressIcon, path: '/services/wordpress' },
  { id: 'ui', title: 'UI Design', description: 'Intuitive and aesthetically pleasing user interfaces crafted with precision using Figma & Canva.', icon: FigmaIcon, path: '/services/ui-design' },
  { id: 'kdp', title: 'Amazon KDP', description: 'Seamless self-publishing for authors, from meticulous formatting to strategic book launch.', icon: BookOpenIcon, path: '/services/kdp' },
  { id: 'cover', title: 'Amazon Book Cover Design', description: 'Eye-catching and market-ready covers that capture attention and drive sales.', icon: ImageIcon, path: '/services/cover-design' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  { name: 'Alex Visionary', role: 'Founder & Lead Web Developer', bio: 'With over a decade of experience in web technologies, Alex leads MiyaziVision with a passion for clean code and client success.', imageUrl: 'https://picsum.photos/seed/alex/400/400', socials: { linkedin: '#', portfolio: '#' } },
  { name: 'Bella Creativa', role: 'Lead UI/UX Designer', bio: 'Bella translates complex ideas into beautiful, intuitive designs. Her expertise in Figma and user-centric approach is the heart of our UI projects.', imageUrl: 'https://picsum.photos/seed/bella/400/400', socials: { linkedin: '#', portfolio: '#' } },
  { name: 'Chris Publisher', role: 'KDP & Publishing Specialist', bio: 'Chris is a master of the Amazon KDP ecosystem, helping authors navigate the path to publishing with strategic insight and meticulous care.', imageUrl: 'https://picsum.photos/seed/chris/400/400', socials: { linkedin: '#' } },
  { name: 'Diana Artista', role: 'Book Cover Artist & Illustrator', bio: 'Diana crafts compelling visual narratives that make books fly off the virtual shelves. Her artistic flair and market awareness are unmatched.', imageUrl: 'https://picsum.photos/seed/diana/400/400', socials: { portfolio: '#' } },
];

export const PROJECTS: Project[] = [
  { id: 1, title: 'Corporate Website for Innovate Inc.', category: ProjectCategory.WEBSITE, imageUrl: 'https://picsum.photos/seed/proj1/600/400', description: 'A complete redesign of a corporate website to enhance user engagement and lead generation.', client: 'Innovate Inc.', technologies: 'WordPress, Elementor Pro, Custom JS', liveUrl: '#' },
  { id: 2, title: 'Mobile App UI for FinTech Startup', category: ProjectCategory.UI_DESIGN, imageUrl: 'https://picsum.photos/seed/proj2/600/400', description: 'Designed an intuitive and secure mobile banking application interface from scratch.', client: 'FinFlow', technologies: 'Figma, Canva', liveUrl: '#' },
  { id: 3, title: 'Sci-Fi Novel "Quantum Echo"', category: ProjectCategory.KDP, imageUrl: 'https://picsum.photos/seed/proj3/600/400', description: 'Managed the end-to-end KDP launch, achieving "Bestseller" status in two categories.', client: 'Author Jane Doe', technologies: 'KDP, Kindle Create' },
  { id: 4, title: 'Fantasy Book Cover "The Last Rune"', category: ProjectCategory.COVER_DESIGN, imageUrl: 'https://picsum.photos/seed/proj4/600/400', description: 'Created a captivating cover that reflects the epic scale of the fantasy novel.', client: 'Author John Smith', technologies: 'Canva, Photoshop' },
  { id: 5, title: 'E-commerce Platform for "Artisan Goods"', category: ProjectCategory.WEBSITE, imageUrl: 'https://picsum.photos/seed/proj5/600/400', description: 'Built a full-featured e-commerce site with WooCommerce integration.', client: 'Artisan Goods Co.', technologies: 'WordPress, WooCommerce, Elementor', liveUrl: '#' },
  { id: 6, title: 'Dashboard UI for SaaS Product', category: ProjectCategory.UI_DESIGN, imageUrl: 'https://picsum.photos/seed/proj6/600/400', description: 'Designed a data-rich and user-friendly dashboard for a B2B SaaS platform.', client: 'DataTrack', technologies: 'Figma' },
  { id: 7, title: 'Non-Fiction Guide "Mindful Living"', category: ProjectCategory.KDP, imageUrl: 'https://picsum.photos/seed/proj7/600/400', description: 'Formatted and published a complex non-fiction book with numerous charts and images.', client: 'Wellness Guru', technologies: 'KDP, Vellum' },
  { id: 8, title: 'Thriller Cover "Shadows of Deceit"', category: ProjectCategory.COVER_DESIGN, imageUrl: 'https://picsum.photos/seed/proj8/600/400', description: 'Designed a dark and mysterious cover that perfectly captures the book\'s tone.', client: 'Mystery Writer', technologies: 'Canva' },
];

export const FAQS: FAQ[] = [
  { category: 'General', question: "What makes MiyaziVision unique?", answer: "We combine top-tier technical and creative skills with a client-centric approach. We don't just build or design; we partner with you to bring your vision to life, ensuring quality and satisfaction at every step." },
  { category: 'General', question: "What's your typical project timeline?", answer: "Timelines vary based on project complexity. A standard WordPress site might take 4-6 weeks, while a UI design project could be 2-4 weeks. We provide a detailed timeline after our initial discovery call." },
  { category: 'WordPress', question: "Can you migrate my existing website to WordPress?", answer: "Absolutely. We offer comprehensive migration services to move your site to WordPress from various platforms, ensuring a seamless transition with minimal downtime." },
  { category: 'UI Design', question: "What's the difference between UI and UX?", answer: "UI (User Interface) is about the visual design and interactive elements of a product. UX (User Experience) is the overall feeling a user has while interacting with it. We focus on UI, but our designs are always informed by UX principles to ensure they are not just beautiful but also intuitive and easy to use." },
  { category: 'KDP', question: "Do you help with ISBNs?", answer: "Yes, we can guide you through the process. Amazon provides a free ASIN for ebooks, but for broader distribution or if you want to be the official publisher, you'll need your own ISBN. We can advise on the best option for you." },
  { category: 'Book Cover', question: "What if I don't like the initial cover designs?", answer: "Our process is collaborative and includes revision rounds. We work closely with you to understand your vision, and we'll iterate on the designs based on your feedback until you are completely satisfied with the final cover." },
];

export const TESTIMONIALS: Testimonial[] = [
  { quote: "MiyaziVision transformed our outdated website into a modern, high-performing marketing tool. The process was smooth, and the team was incredibly responsive. Our leads have increased by 40%!", name: "John Carter", company: "Innovate Inc.", imageUrl: "https://picsum.photos/seed/carter/100/100", service: "WordPress Development" },
  { quote: "The UI design for our app was simply stunning. Bella at MiyaziVision has a real talent for creating interfaces that are both beautiful and incredibly user-friendly. Our user engagement is through the roof.", name: "Emily White", company: "FinFlow App", imageUrl: "https://picsum.photos/seed/white/100/100", service: "UI Design" },
  { quote: "Publishing my book felt overwhelming until I found MiyaziVision. They handled everything with such professionalism, from formatting to launch strategy. Seeing my book become a bestseller was a dream come true.", name: "Sarah Chen", company: "Author of 'Quantum Echo'", imageUrl: "https://picsum.photos/seed/chen/100/100", service: "Amazon KDP" },
];
