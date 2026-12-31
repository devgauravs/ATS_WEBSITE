export const SITE_CONFIG = {
  name: "Arthtech Supports",
  shortName: "ATS",
  tagline: "Building innovative digital solutions for a better tomorrow.",
  url: "https://arthtechsupports.com",
  email: "info@arthtechsupports.com",
  hrEmail: "hr@arthtechsupports.com",
  phone: "+91 70829 62689",
  phoneHref: "tel:+917082962689",
  address: "Phase-8, Sector 73, Mohali, Punjab 160071",
  fullAddress:
    "Plot No. D-160, Ground Floor, Phase-8, Industrial Area, Sector 73, Sahibzada Ajit Singh Nagar (Mohali), Punjab 160071, India",
  socials: {
    upwork: "https://www.upwork.com/agencies/1240171266135953408/",
    whatsapp: "https://wa.link/nd4o1b",
    linkedin: "https://www.linkedin.com/company/arthtechsupports1/home/",
    instagram: "https://www.instagram.com/arthtechsupports/",
    facebook: "https://www.facebook.com/arthtechsupports",
    youtube: "https://www.youtube.com/@ArthtechSupports",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Mobile App Development", href: "/services/mobile-development" },
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      { label: "Cloud Solutions", href: "/services/cloud-solutions" },
      { label: "IT Consulting", href: "/services/it-consulting" },
    ],
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Internship", href: "/internship" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_SERVICES = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "Mobile App Development", href: "/services/mobile-development" },
  { label: "UI/UX Design", href: "/services/ui-ux-design" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
] as const;
