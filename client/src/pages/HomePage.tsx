import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  },
  viewport: { once: true }
};

const navigationItems = [
  { label: "Process", href: "#process" },
  { label: "Benefits", href: "#benefits" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "FAQ", href: "#faq" },
];

const processSteps = [
  {
    title: "Onboard with Hiredesk",
    description:
      "Submit your hiring requirements and we'll start finding the perfect talent for your team.",
    icon: "/figmaAssets/mask-group.png",
  },
  {
    title: "Vetted Professionals",
    description:
      "We source, interview, and vet top-tier candidates specifically for your company's needs.",
    icon: "/figmaAssets/mask-group-1.png",
  },
  {
    title: "Seamless Payroll",
    description:
      "We manage payroll, compliance, and benefits so you can focus on growing your business.",
    icon: "/figmaAssets/mask-group-2.png",
  },
];

const portfolioImages = [
  { src: "/figmaAssets/edo-square-02-jpg.png", alt: "Team Collaboration" },
  { src: "/figmaAssets/dfat-poster-jpg.png", alt: "Office Workspace" },
  { src: "/figmaAssets/key-insights-jpg.png", alt: "Professional Meeting" },
  {
    src: "/figmaAssets/oxfam-appeal-square-jpg.png",
    alt: "Corporate Success",
  },
  { src: "/figmaAssets/cvgt-square-jpg.png", alt: "Growth Strategy" },
  { src: "/figmaAssets/dropbottle-square-jpg.png", alt: "Talent Management" },
  { src: "/figmaAssets/map-square-jpg.png", alt: "Global Reach" },
  {
    src: "/figmaAssets/unwrapped-animated-thumbnail-poster-jpg.png",
    alt: "Employee Excellence",
  },
  { src: "/figmaAssets/rwh-square-04-jpg.png", alt: "Team Culture" },
  { src: "/figmaAssets/ader-square-jpg.png", alt: "Leadership" },
  {
    src: "/figmaAssets/welcome-home-project-square-jpg.png",
    alt: "Future of Work",
  },
  { src: "/figmaAssets/bluegreen-square-jpg.png", alt: "Business Innovation" },
];

const capabilityTags = [
  "Global Payroll",
  "Talent Acquisition",
  "Compliance Management",
  "Employee Benefits",
  "Legal EOR",
  "Contractor Management",
  "HR Operations",
  "Visa Sponsorship",
  "Background Checks",
  "Equity Admin",
  "Remote Hiring",
  "Onboarding",
  "Local Tax Compliance",
];

const benefits = [
  {
    icon: "/figmaAssets/mask-group-13.svg",
    title: "Flexible Hiring",
    description:
      "Hire from anywhere in the world without worrying about local legal entities or regulations.",
  },
  {
    icon: "/figmaAssets/mask-group-6.png",
    title: "Compliance First",
    description:
      "Our team of legal experts ensures 100% compliance with local labor laws in every country.",
  },
  {
    icon: "/figmaAssets/group-427320479.png",
    title: "Integrated Payroll",
    description:
      "Automated payroll systems that handle multi-currency payments and local tax withholdings.",
  },
  {
    icon: "/figmaAssets/mask-group-4.png",
    title: "Fast Onboarding",
    description:
      "Get your new hires up and running in as little as 48 hours with our streamlined process.",
  },
  {
    icon: "/figmaAssets/mask-group-7.png",
    title: "No Lock in contracts",
    description:
      "Pay the same every month, no surprises. You can use it for as long as you want and cancel anytime.",
  },
  {
    icon: "/figmaAssets/mask-group-9.png",
    title: "Great value for money",
    description:
      "Save up to 60% compared to setting up your own entities and local HR departments.",
  },
  {
    icon: "/figmaAssets/mask-group-8.png",
    title: "Customized Benefits",
    description:
      "Provide premium health, insurance, and retirement plans tailored to each local market.",
  },
  {
    icon: "/figmaAssets/mask-group-5.png",
    title: "Scalable HR",
    description:
      "From one contractor to a hundred full-time employees, we scale as your business grows.",
  },
  {
    icon: "/figmaAssets/mask-group-10.png",
    title: "Expert Support",
    description:
      "Dedicated account managers with years of EOR and payroll experience at your service.",
  },
];

const brandLogos = [
  {
    logomark: "/figmaAssets/logomark.svg",
    logotype: "/figmaAssets/logotype-1.svg",
  },
  {
    logomark: "/figmaAssets/logomark-2.svg",
    logotype: "/figmaAssets/logotype-4.svg",
  },
  {
    logomark: "/figmaAssets/logomark-1.svg",
    logotype: "/figmaAssets/logotype-2.svg",
  },
  {
    logomark: "/figmaAssets/logomark-4.svg",
    logotype: "/figmaAssets/logotype.svg",
  },
  {
    logomark: "/figmaAssets/logomark-3.svg",
    logotype: "/figmaAssets/logotype-3.svg",
  },
];

const pricingPlans = [
  {
    name: "Standard",
    price: "$599/m",
    description:
      "Essential EOR services for startups hiring their first international employees.",
    badge: "Most Popular",
    badgeColor: "bg-[#b9fd50]",
    features: [
      "Full local compliance",
      "Automated payroll",
      "Standard benefits package",
      "Email support",
      "Contract management",
      "Multi-currency payments",
      "Tax filing",
    ],
  },
  {
    name: "Growth",
    price: "$999/m",
    description:
      "Comprehensive HR and payroll solution for rapidly scaling global teams.",
    badge: "Best value",
    badgeColor: "bg-white",
    features: [
      { text: "Priority Onboarding", highlight: true },
      "Global equity admin",
      "Dedicated manager",
      "Custom benefits plans",
      "Advanced reporting",
      "Visa support services",
      "24/7 Premium support",
    ],
  },
  {
    name: "Contractor",
    price: "$49/m",
    description:
      "Simple and secure contractor management and payments globally.",
    features: [
      "Invoicing automation",
      "Global payments",
      "Compliance checks",
      "Self-serve portal",
      "Document storage",
      "Tax form collection",
      "Instant transfers",
    ],
  },
];

const blogPosts = [
  {
    image: "/figmaAssets/place-image-here.png",
    category: "GLOBAL HIRING",
    title: "How EOR is shaping the future of remote work",
    excerpt: "Discover how Employer of Record services are enabling companies to hire anywhere...",
  },
  {
    image: "/figmaAssets/place-image-here-1.png",
    category: "COMPLIANCE",
    title: "Navigating international labor laws in 2026",
    excerpt: "Stay ahead of changing regulations with our comprehensive global compliance guide...",
  },
  {
    image: "/figmaAssets/place-image-here-2.png",
    category: "PAYROLL",
    title: "Multi-currency payroll: Challenges and solutions",
    excerpt: "Managing payments across borders doesn't have to be complicated. Here's how...",
  },
  {
    image: "/figmaAssets/place-image-here-3.png",
    category: "CULTURE",
    title: "Building team culture in a distributed world",
    excerpt: "Tips and strategies for maintaining engagement with your international team...",
  },
  {
    image: "/figmaAssets/place-image-here-4.png",
    category: "ECONOMICS",
    title: "The cost-benefit analysis of global expansion",
    excerpt: "Is your company ready to go global? We break down the numbers for 2026...",
  },
  {
    image: "/figmaAssets/place-image-here-5.png",
    category: "TECH",
    title: "Modern HR stacks for international companies",
    excerpt: "The essential tools every global operations leader needs in their arsenal...",
  },
];

const faqItems = [
  {
    question: "What exactly is an EOR?",
    answer: "An Employer of Record (EOR) is a third-party organization that takes on the legal responsibilities of employing workers on behalf of another company. We handle payroll, taxes, benefits, and compliance, while you manage the employee's day-to-day work.",
  },
  {
    question: "How fast can you hire someone through Hiredesk?",
    answer:
      "In most countries, we can have your new team member officially onboarded and ready to start in as little as 2 to 5 business days, provided all documentation is ready.",
  },
  {
    question: "Which countries do you support?",
    answer: "Hiredesk currently supports hiring and payroll in over 150 countries across North America, Europe, Asia-Pacific, Latin America, and Africa.",
  },
  {
    question: "Is my company data and employee information secure?",
    answer: "Absolutely. We employ enterprise-grade security protocols, are fully GDPR compliant, and maintain SOC2 Type II certification to ensure your data is always protected.",
  },
];

const footerLinks = [
  { label: "Process", href: "#process" },
  { label: "Benefits", href: "#benefits" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "FAQ", href: "#faq" },
];

const socialIcons = [
  { src: "/figmaAssets/frame.svg", alt: "Social 1" },
  { src: "/figmaAssets/frame-4.svg", alt: "Social 2" },
  { src: "/figmaAssets/frame-3.svg", alt: "Social 3" },
  { src: "/figmaAssets/frame-2.svg", alt: "Social 4" },
];

export const HomePage = (): JSX.Element => {
  return (
    <div className="bg-[#111204] overflow-hidden w-full min-w-[1440px] relative">
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#111204]/95 backdrop-blur-sm border-b border-white/5">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="[font-family:'Outfit',Helvetica] font-bold text-[32px] tracking-[0] leading-[44.8px]"
          >
            <span className="text-white">Hire</span>
            <span className="text-[#b9fd50]">desk</span>
          </motion.div>

          <nav className="flex items-center gap-8">
            {navigationItems.map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="[font-family:'Outfit',Helvetica] font-normal text-white text-base tracking-[0] leading-[26px] hover:text-[#b9fd50] transition-colors"
              >
                {item.label}
              </motion.a>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Button className="bg-[#b9fd50] text-[#111204] hover:bg-[#a8ec3f] h-14 px-4 [font-family:'Outfit',Helvetica] font-medium text-base hover-elevate active-elevate-2">
              Get Started
            </Button>
          </motion.div>
        </div>
      </header>

      <section className="relative pt-[166px] pb-[200px]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
          className="absolute top-[166px] left-[calc(50%_-_208px)] w-[416px] h-[309px] bg-[#b9fd5044] rounded-[208px/154.5px] blur-[174px]" 
        />

        <motion.img
          className="absolute top-44 right-[230px] w-[159px] h-[159px]"
          alt="Star"
          src="/figmaAssets/star.svg"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="[font-family:'Outfit',Helvetica] font-bold text-white text-8xl tracking-[-2.76px] leading-[103px] mb-6"
          >
            Hire Your Global&nbsp;&nbsp;
            <br />
            Team with{" "}
            <span className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-extrabold text-[#b9fd50]">
              Confidence
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="[font-family:'Outfit',Helvetica] font-normal text-[#ffffffcc] text-lg tracking-[0] leading-[25.2px] max-w-[580px] mx-auto mb-12"
          >
            Hiredesk simplifies global hiring, payroll, and compliance. 
            We hire the world's best talent for you and manage everything 
            from payroll to local taxes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Button className="bg-[#b9fd50] text-[#111204] hover:bg-[#a8ec3f] h-14 px-8 [font-family:'Outfit',Helvetica] font-medium text-lg hover-elevate active-elevate-2">
              Start Hiring Now
            </Button>
          </motion.div>
        </div>

        <motion.img
          className="absolute bottom-[100px] right-[370px] w-[34px] h-[34px]"
          alt="Star"
          src="/figmaAssets/star.svg"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        <motion.img
          className="absolute bottom-[119px] left-[363px] w-[23px] h-[23px]"
          alt="Star"
          src="/figmaAssets/star.svg"
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </section>

      <section className="py-12 bg-[#222222]">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-[39px] mb-8"
          >
            <div className="w-[50px] h-0.5 bg-[#b9fd50]" />
            <div className="[font-family:'Outfit',Helvetica] font-bold text-white text-[15px] tracking-[1.43px] leading-6">
              TRUSTED BY GLOBAL ENTERPRISES
            </div>
            <div className="w-[50px] h-0.5 bg-[#b9fd50]" />
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="flex items-center justify-center gap-[42px]"
          >
            {brandLogos.map((logo, index) => (
              <motion.div 
                key={index} 
                variants={fadeIn}
                whileHover={{ scale: 1.1 }}
                className="relative h-12 w-32 filter grayscale hover:grayscale-0 transition-all cursor-pointer"
              >
                <img
                  className="absolute top-[4.17%] left-0 h-[91.67%]"
                  alt="Logomark"
                  src={logo.logomark}
                />
                <img
                  className="absolute top-1/2 -translate-y-1/2 left-[35%]"
                  alt="Logotype"
                  src={logo.logotype}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="process" className="py-24 bg-[#111204]">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="[font-family:'Outfit',Helvetica] font-normal text-[#b9fd50] text-base tracking-[0] leading-[22.4px] mb-4"
            >
              HOW WE EMPOWER YOU
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="[font-family:'Outfit',Helvetica] font-semibold text-white text-[54px] tracking-[-0.81px] leading-[58px] max-w-[606px] mb-6"
            >
              The simple way to build your global workforce.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="[font-family:'Outfit',Helvetica] font-light text-[#ffffffcc] text-2xl tracking-[0] leading-[33.6px] max-w-[500px]"
            >
              From sourcing to payroll, we handle the complexity of local laws 
              and HR, so you can focus on building your world-class product.
            </motion.p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="flex justify-between items-start gap-12 mb-12"
          >
            {processSteps.map((step, index) => (
              <motion.div 
                key={index} 
                variants={fadeIn}
                whileHover={{ y: -10 }}
                className="flex-1 p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-[#b9fd50]/30 transition-all"
              >
                <div className="w-[93px] h-[93px] bg-[#b9fd50] rounded-full flex items-center justify-center mb-6 shadow-lg shadow-[#b9fd50]/20">
                  <img
                    className="w-[45px] h-[45px]"
                    alt={step.title}
                    src={step.icon}
                  />
                </div>
                <h3 className="[font-family:'Outfit',Helvetica] font-medium text-white text-[26px] tracking-[-0.26px] leading-[normal] mb-4">
                  {step.title}
                </h3>
                <p className="[font-family:'Outfit',Helvetica] font-light text-[#ffffffcc] text-lg tracking-[0] leading-[25.2px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-between items-center"
          >
            <img
              className="w-[330px] h-[15px]"
              alt="Vector"
              src="/figmaAssets/vector-292.svg"
            />
            <img
              className="w-[317px] h-[15px]"
              alt="Vector"
              src="/figmaAssets/vector-293.svg"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button className="bg-[#b9fd50] text-[#111204] hover:bg-[#a8ec3f] h-14 px-8 [font-family:'Outfit',Helvetica] font-medium text-base hover-elevate active-elevate-2">
              See Pricing
            </Button>
          </motion.div>
        </div>
      </section>

      <section id="portfolio" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="[font-family:'Outfit',Helvetica] font-bold text-[#111204] text-5xl tracking-[-2.64px] leading-[58px] mb-4"
            >
              Global Talent Success
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="[font-family:'Outfit',Helvetica] font-normal text-[#111204cc] text-lg tracking-[0] leading-[25.2px]"
            >
              We've helped hundreds of companies scale their teams across 150+ countries.
            </motion.p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-4 gap-[26px] mb-12"
          >
            {portfolioImages.map((image, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                className="aspect-square overflow-hidden rounded-lg shadow-md cursor-pointer"
              >
                <img
                  className="w-full h-full object-cover transition-transform duration-500"
                  alt={image.alt}
                  src={image.src}
                />
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <Button
              variant="outline"
              className="h-16 px-8 border-[#111204] text-[#111204] hover:bg-[#111204] hover:text-white [font-family:'Outfit',Helvetica] font-normal text-lg hover-elevate active-elevate-2"
            >
              <img
                className="w-[25px] h-[25px] mr-3"
                alt="Load more icon"
                src="/figmaAssets/mask-group-11.png"
              />
              View More Case Studies
            </Button>
          </motion.div>
        </div>
      </section>

      <section id="services" className="py-24 bg-[#111204]">
        <div className="container mx-auto px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="[font-family:'Outfit',Helvetica] font-normal text-[#b9fd50] text-base tracking-[0] leading-[22.4px] mb-4"
          >
            END-TO-END EOR SERVICES
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="[font-family:'Outfit',Helvetica] font-semibold text-white text-[54px] tracking-[-0.81px] leading-[58px] mb-16"
          >
            Everything you need to hire globally
          </motion.h2>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {capabilityTags.map((tag, index) => (
              <motion.div key={index} variants={fadeIn}>
                <Badge
                  className="bg-[#b9fd50] text-[#111204] hover:bg-white hover:text-[#111204] px-6 py-3 [font-family:'Outfit',Helvetica] font-light text-[17px] h-auto cursor-default transition-all duration-300"
                >
                  {tag}
                </Badge>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <Button
              variant="ghost"
              className="text-white hover:text-[#b9fd50] [font-family:'Inter',Helvetica] font-light text-lg"
            >
              <img
                className="w-[25px] h-[25px] mr-3"
                alt="Load more icon"
                src="/figmaAssets/mask-group-3.png"
              />
              View All Services
            </Button>
          </motion.div>
        </div>
      </section>

      <section id="benefits" className="py-24 bg-[#111204] relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="[font-family:'Outfit',Helvetica] font-normal text-[#b9fd50] text-base tracking-[0] leading-[22.4px] mb-4"
            >
              WHY CHOOSE HIREDESK
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="[font-family:'Outfit',Helvetica] font-semibold text-white text-[54px] tracking-[-0.81px] leading-[58px] max-w-[700px] mb-6"
            >
              The global employment platform built for modern business
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="[font-family:'Outfit',Helvetica] font-light text-[#ffffffcc] text-2xl tracking-[0] leading-[33.6px] max-w-[600px]"
            >
              Eliminate the stress of international regulations. We partner 
              with you to ensure your global expansion is fast, secure, 
              and compliant.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12 mb-16"
          >
            <Button className="bg-[#b9fd50] text-[#111204] hover:bg-[#a8ec3f] h-14 px-8 [font-family:'Outfit',Helvetica] font-medium text-base hover-elevate active-elevate-2">
              See Pricing
            </Button>
          </motion.div>

          <div className="relative">
            <img
              className="absolute inset-0 w-full h-full opacity-20"
              alt="Background grid"
              src="/figmaAssets/group-427320530.png"
            />

            <div className="grid grid-cols-3 gap-x-[100px] gap-y-[80px] relative z-10">
              {benefits.map((benefit, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="group"
                >
                  <div className="w-12 h-12 mb-6 bg-[#b9fd50]/10 rounded-xl flex items-center justify-center group-hover:bg-[#b9fd50] transition-colors">
                    <img
                      className="w-6 h-6 filter invert group-hover:invert-0 transition-all"
                      alt={benefit.title}
                      src={benefit.icon}
                    />
                  </div>
                  <h3 className="[font-family:'Outfit',Helvetica] font-medium text-white text-xl tracking-[-0.20px] leading-[normal] mb-3">
                    {benefit.title}
                  </h3>
                  <p className="[font-family:'Outfit',Helvetica] font-normal text-[#9593a4] text-base tracking-[-0.16px] leading-[23px]">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="[font-family:'Outfit',Helvetica] font-normal text-[#111204] text-base tracking-[0] leading-[22.4px] mb-4">
              TESTIMONIALS
            </div>
            <h2 className="[font-family:'Outfit',Helvetica] font-bold text-[#111204] text-5xl tracking-[-0.72px] leading-[58px] mb-4">
              Trusted by the world's best companies
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative max-w-[1000px] mx-auto"
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-[-130px] top-1/2 -translate-y-1/2 w-[104px] h-[104px]"
            >
              <ChevronLeftIcon className="w-12 h-12" />
            </Button>

            <Card className="bg-[#f8f8f8] border-[#d9d9d9] shadow-[0px_6px_12px_#0000000d] rounded-[40px]">
              <CardContent className="p-16 flex items-center gap-12">
                <div className="flex-1">
                  <img
                    className="w-[159px] h-8 mb-8"
                    alt="Rating"
                    src="/figmaAssets/mask-group-12.png"
                  />
                  <h3 className="[font-family:'Outfit',Helvetica] font-bold text-s-2 text-[26px] tracking-[0] leading-[31px] mb-6">
                    Hiredesk made our global expansion effortless!
                  </h3>
                  <p className="[font-family:'Outfit',Helvetica] font-normal text-[#111203c7] text-lg tracking-[0] leading-[26px] mb-8">
                    "Expanding into 12 new markets seemed impossible until we 
                    found Hiredesk. They handled everything from local payroll to 
                    complex tax compliance, allowing our team to focus 100% on 
                    product growth. Truly a game-changer for remote companies."
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-[#b9fd50] rounded-full overflow-hidden">
                      <img src="/figmaAssets/place-image-here.png" alt="Sarah J." className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="[font-family:'Outfit',Helvetica] font-bold text-[#111204] text-xl">Sarah Jenkins</div>
                      <div className="[font-family:'Outfit',Helvetica] font-normal text-[#111204cc] text-base">VP of Operations, GlobalTech</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-[-130px] top-1/2 -translate-y-1/2 w-[104px] h-[104px]"
            >
              <ChevronRightIcon className="w-12 h-12" />
            </Button>
          </motion.div>
        </div>
      </section>

      <section id="pricing" className="py-24 bg-[#111204]">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="[font-family:'Outfit',Helvetica] font-semibold text-white text-[54px] tracking-[-0.81px] leading-[58px] mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-[#ffffffcc] text-xl">No setup fees. No hidden costs. Cancel anytime.</p>
          </motion.div>

          <div className="grid grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card className={`h-full border-white/10 ${index === 1 ? 'bg-white/10 ring-2 ring-[#b9fd50]' : 'bg-white/5'}`}>
                  <CardContent className="p-8">
                    {plan.badge && (
                      <Badge className={`${plan.badgeColor} text-[#111204] mb-4`}>{plan.badge}</Badge>
                    )}
                    <h3 className="text-white text-2xl font-bold mb-2">{plan.name}</h3>
                    <div className="text-[#b9fd50] text-4xl font-bold mb-4">{plan.price}</div>
                    <p className="text-[#ffffff99] mb-8">{plan.description}</p>
                    <div className="space-y-4 mb-8">
                      {plan.features.map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-center gap-3 text-white/80">
                          <div className="w-5 h-5 rounded-full bg-[#b9fd50]/20 flex items-center justify-center">
                            <ArrowRightIcon className="w-3 h-3 text-[#b9fd50]" />
                          </div>
                          <span className={typeof feature === 'object' && feature.highlight ? 'text-[#b9fd50] font-bold' : ''}>
                            {typeof feature === 'object' ? feature.text : feature}
                          </span>
                        </div>
                      ))}
                    </div>
                    <Button className={`w-full h-12 ${index === 1 ? 'bg-[#b9fd50] text-[#111204]' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                      Select Plan
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#111204]">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="text-[#b9fd50] font-bold tracking-widest mb-4">OUR BLOG</div>
            <h2 className="text-white text-5xl font-bold">Latest from Hiredesk</h2>
          </motion.div>

          <div className="grid grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.div 
                key={index}
                variants={fadeIn}
                whileHover={{ y: -10 }}
                className="bg-white/5 rounded-3xl overflow-hidden border border-white/10"
              >
                <div className="aspect-[1.5] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                </div>
                <div className="p-8">
                  <div className="text-[#b9fd50] font-bold text-sm mb-4">{post.category}</div>
                  <h3 className="text-white text-2xl font-bold mb-4">{post.title}</h3>
                  <p className="text-white/60 mb-6">{post.excerpt}</p>
                  <Button variant="ghost" className="text-white p-0 hover:text-[#b9fd50]">
                    Read More <ArrowRightIcon className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#111204] text-5xl font-bold text-center mb-16"
          >
            Frequently Asked Questions
          </motion.h2>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <AccordionItem value={`item-${index}`} className="border-b border-[#111204]/10">
                  <AccordionTrigger className="text-[#111204] text-xl font-medium py-6 hover:text-[#b9fd50] transition-colors">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#111204cc] text-lg pb-6">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </section>

      <footer className="py-24 bg-[#111204] border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-start mb-24">
            <div className="max-w-xs">
              <div className="[font-family:'Outfit',Helvetica] font-bold text-[32px] mb-6">
                <span className="text-white">Hire</span>
                <span className="text-[#b9fd50]">desk</span>
              </div>
              <p className="text-[#ffffff99] text-lg mb-8">
                The leading global employment platform for modern companies.
              </p>
              <div className="flex gap-4">
                {socialIcons.map((icon, index) => (
                  <motion.a 
                    key={index} 
                    href="#" 
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-[#b9fd50]/20"
                  >
                    <img src={icon.src} alt={icon.alt} className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="flex gap-24">
              <div>
                <h4 className="text-white font-bold mb-6">Company</h4>
                <div className="space-y-4">
                  {footerLinks.map((link, index) => (
                    <a key={index} href={link.href} className="block text-[#ffffff99] hover:text-[#b9fd50] transition-colors">
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-white font-bold mb-6">Legal</h4>
                <div className="space-y-4">
                  <a href="#" className="block text-[#ffffff99] hover:text-[#b9fd50] transition-colors">Privacy Policy</a>
                  <a href="#" className="block text-[#ffffff99] hover:text-[#b9fd50] transition-colors">Terms of Service</a>
                  <a href="#" className="block text-[#ffffff99] hover:text-[#b9fd50] transition-colors">Cookie Policy</a>
                </div>
              </div>
            </div>

            <div className="max-w-sm">
              <h4 className="text-white font-bold mb-6">Subscribe to our newsletter</h4>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white flex-1 focus:outline-none focus:border-[#b9fd50]"
                />
                <Button className="bg-[#b9fd50] text-[#111204]">Subscribe</Button>
              </div>
            </div>
          </div>
          
          <div className="text-center pt-8 border-t border-white/5 text-[#ffffff66]">
            © 2026 Hiredesk Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};