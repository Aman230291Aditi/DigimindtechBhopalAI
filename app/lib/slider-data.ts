export interface SlideType {
  id: number;
  title: string;
  description: string;
  image: string;
  alt: string;
  url: string;
}

export const slides: SlideType[] = [
  {
    id: 1,
    title: "DIGIMING AI",
    description:
      "Transforming businesses through Artificial Intelligence, automation, predictive analytics, and intelligent decision-making systems.",
    image: "/images/banner/bg_6.jpg",
    alt: "Futuristic AI technology and neural networks",
    url: "/products/speech-to-text",
  },
  {
    id: 2,
    title: "RESEARCH AND INNOVATION",
    description: "KEY TO THE NEXT GENERATION OF BIG BUSINESSES",
    image: "/images/banner/bg_my2.jpg",
    alt: "Innovation lab with engineers collaborating",
    url: "/products/speech-to-text",
  },
  {
    id: 3,
    title: "TECHNOLOGY CONSULTING",
    description: "INFORMATION DRIVEN BUSINESSES",
    image: "/images/banner/bg_my4.jpg",
    alt: "Business analytics dashboard and consulting meeting",
    url: "/services/technical-consulting",
  },
  {
    id: 4,
    title: "ENTERPRISE SOLUTIONS",
    description: "CUSTOMIZED SOLUTIONS TO CUSTOMERS",
    image: "/images/banner/research.jpg",
    alt: "Enterprise software architecture and cloud infrastructure",
    url: "/products/erp",
  },
  {
    id: 5,
    title: "IT SOLUTIONS & OUTSOURCING",
    description: "PERFECT FITNESS SOLUTION",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1920&q=80",
    alt: "Global IT operations center and managed services",
    url: "/products/speech-to-text",
  },
];
