import type { ServiceCatalogItem } from "@/data/services-data";

export const SERVICE_CATALOG_MORE: ServiceCatalogItem[] = [
  {
    id: "digital-marketing-seo",
    number: "05",
    title: "Digital Marketing & SEO",
    description:
      "We help the right people find you online and turn that attention into business enquiries, using data to guide each campaign.",
    bullets: [
      "Search Engine Optimization (SEO)",
      "Technical & On-Page SEO",
      "Keyword Research & Competitor Analysis",
      "Search Engine Marketing (SEM)",
      "Social Media Marketing",
      "Online Brand Visibility & Growth",
      "Performance Tracking & Analytics",
    ],
    href: "/services/digital-marketing",
    ctaLabel: "Learn More",
    icon: "megaphone",
  },
  {
    id: "cloud-solutions-devops",
    number: "06",
    title: "Cloud Solutions & DevOps",
    description:
      "We set up cloud hosting and automated release pipelines so your application stays fast, secure and available.",
    bullets: [
      "Amazon Web Services (AWS)",
      "Google Cloud Platform (GCP)",
      "Microsoft Azure",
      "Cloud Hosting & Infrastructure Management",
      "CI/CD Pipeline Implementation",
      "Automated Build & Deployment",
      "Application Monitoring & Performance Optimization",
      "Cloud Storage & Database Management",
    ],
    href: "/services/cloud-solutions",
    ctaLabel: "Learn More",
    icon: "cloud",
  },
  {
    id: "qa-software-testing",
    number: "07",
    title: "Quality Assurance & Software Testing",
    description:
      "We test your web and mobile products thoroughly, so problems are caught before your users meet them.",
    bullets: [
      "Manual & Functional Testing",
      "Android & iOS Application Testing",
      "Automation Testing",
      "API & Integration Testing",
      "Regression & Compatibility Testing",
      "Performance & Usability Testing",
      "Bug Tracking & Quality Management",
    ],
    href: "/contact",
    ctaLabel: "Discuss QA",
    icon: "shield",
  },
];
