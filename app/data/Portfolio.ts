/**
 * Portfolio Data
 * Single source of truth for all portfolio content
 */

import type {
  PersonalInfo,
  Experience,
  Education,
  SocialLink,
} from "@/types/portfolio";

// ===== Portfolio Data =====

export const personalInfo: PersonalInfo = {
  name: "Sarah Mitchell",
  title: "COO",
  location: { city: "San Francisco", country: "USA" },
  website: "www.sarahmitchell.com",
  email: "sarah.mitchell@executive.com",
  avatar: "/images/avatar.webp",
  bio: "Sarah Mitchell is a dynamic executive leader with over 15 years of experience driving operational excellence and strategic growth across technology and financial services sectors. Known for her data-driven approach and collaborative leadership style, she has successfully scaled operations for both Fortune 500 companies and high-growth startups. Sarah holds an MBA from Stanford Graduate School of Business and serves on the advisory boards of several emerging technology companies. Her expertise spans organizational transformation, revenue operations, and building high-performing teams.",
  skills: "Strategic Planning, Operational Excellence, P&L Management, Team Leadership, Business Development, Change Management, Process Optimization, Financial Analysis, Stakeholder Management, M&A Integration, SaaS Operations, Board Relations, Executive Coaching, Risk Management",
  address: "2847 Market Street, San Francisco, CA 94114",
  phone: "+1 (415) 555-0187",
  social: "@sarahmitchell",
};

export const experience: Experience[] = [
  {
    id: "exp-1",
    company: "TechVision Solutions",
    role: "Chief Operating Officer",
    location: "San Francisco, CA",
    startDate: "2019",
    endDate: "Present",
    description: "Leading operational strategy and execution for a $250M+ SaaS company serving enterprise clients. Oversee 200+ team members across product operations, customer success, finance, and business development. Spearheaded company-wide digital transformation initiative resulting in 40% improvement in operational efficiency and $15M in cost savings. Successfully integrated three strategic acquisitions while maintaining team culture and customer satisfaction scores above 95%.",
    current: true,
  },
  {
    id: "exp-2",
    company: "Meridian Financial Group",
    role: "Vice President of Operations",
    location: "New York, NY",
    startDate: "2014",
    endDate: "2019",
    description: "Directed operations for a multi-billion dollar investment firm managing institutional and private wealth portfolios. Built and led cross-functional teams totaling 85 professionals. Implemented process improvements that reduced operational risk by 60% and cut trade settlement times by half. Collaborated with C-suite on strategic planning and served as key liaison between operations, technology, and client-facing teams.",
    current: false,
  },
  {
    id: "exp-3",
    company: "Catalyst Consulting Partners",
    role: "Senior Strategy Consultant",
    location: "Boston, MA",
    startDate: "2010",
    endDate: "2014",
    description: "Advised Fortune 500 clients on operational excellence, organizational design, and performance improvement initiatives. Led engagements across healthcare, technology, and financial services sectors with total project value exceeding $50M. Developed data-driven recommendations that helped clients achieve measurable improvements in efficiency, revenue growth, and market positioning. Mentored junior consultants and contributed to firm's thought leadership in operations strategy.",
    current: false,
  },
];


export const education: Education[] = [
  {
    id: "edu-1",
    institution: "Stanford Graduate School of Business",
    degree: "Master of Business Administration (MBA)",
    field: "Strategy & Operations",
    startYear: "2008",
    endYear: "2010",
    location: "Stanford, CA",
    details: "Concentrated in Strategic Management and Operations. Arjay Miller Scholar (top 10% of class). Led student consulting projects for Silicon Valley startups. Active member of Women in Management and Technology Club. Completed international study program in Singapore focusing on Asia-Pacific business operations.",
  },
  {
    id: "edu-2",
    institution: "University of Pennsylvania",
    degree: "Bachelor of Science in Economics",
    field: "Finance & Management",
    startYear: "2004",
    endYear: "2008",
    location: "Philadelphia, PA",
    details: "Graduated summa cum laude with dual concentration in Finance and Operations Management. Dean's List all four years. Founded and led the Undergraduate Business Analytics Club. Completed honors thesis on operational efficiency in healthcare systems. Benjamin Franklin Scholar.",
  },
];

export const socialLinks: SocialLink[] = [
  {
    platform: "LinkedIn",
    username: "sarahmitchell",
    url: "https://linkedin.com/in/sarahmitchell",
  },
  {
    platform: "Twitter",
    username: "@sarahmitchell",
    url: "https://twitter.com/sarahmitchell",
  },
];