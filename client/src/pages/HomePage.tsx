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
import { Textarea } from "@/components/ui/textarea";

const navigationItems = [
  { label: "Process", href: "#process" },
  { label: "Benefits", href: "#benefits" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "FAQ", href: "#faq" },
];

const processSteps = [
  {
    title: "Subscribe & get started",
    description:
      "Submit as many design tasks as you need without worrying about individual project fees.",
    icon: "/figmaAssets/mask-group.png",
  },
  {
    title: "Polished designs - on time",
    description:
      "Our designers get to work to deliver your request. Receive your design within a few days.",
    icon: "/figmaAssets/mask-group-1.png",
  },
  {
    title: "Revisions made simple",
    description:
      "Custom designs, prompt replies and as many revisions as you need.",
    icon: "/figmaAssets/mask-group-2.png",
  },
];

const portfolioImages = [
  { src: "/figmaAssets/edo-square-02-jpg.png", alt: "Edo square jpg" },
  { src: "/figmaAssets/dfat-poster-jpg.png", alt: "Dfat poster jpg" },
  { src: "/figmaAssets/key-insights-jpg.png", alt: "Key insights jpg" },
  {
    src: "/figmaAssets/oxfam-appeal-square-jpg.png",
    alt: "Oxfam appeal square",
  },
  { src: "/figmaAssets/cvgt-square-jpg.png", alt: "Cvgt square jpg" },
  { src: "/figmaAssets/dropbottle-square-jpg.png", alt: "Dropbottle square" },
  { src: "/figmaAssets/map-square-jpg.png", alt: "Map square jpg" },
  {
    src: "/figmaAssets/unwrapped-animated-thumbnail-poster-jpg.png",
    alt: "Unwrapped animated",
  },
  { src: "/figmaAssets/rwh-square-04-jpg.png", alt: "Rwh square jpg" },
  { src: "/figmaAssets/ader-square-jpg.png", alt: "Ader square jpg" },
  {
    src: "/figmaAssets/welcome-home-project-square-jpg.png",
    alt: "Welcome home project",
  },
  { src: "/figmaAssets/bluegreen-square-jpg.png", alt: "Bluegreen square jpg" },
];

const capabilityTags = [
  "Web design & UI",
  "Social media visuals",
  "Infographics",
  "Design system",
  "Email design",
  "Stationery",
  "Icons",
  "Packaging & merch",
  "Signage",
  "Brochures",
  "Logos & branding",
  "Digital ads",
  "Wireframes",
];

const benefits = [
  {
    icon: "/figmaAssets/mask-group-13.svg",
    title: "On-demand requests",
    description:
      "Put all your requests in the design queue in Trello, and we'll knock them out 1 by 1.",
  },
  {
    icon: "/figmaAssets/mask-group-6.png",
    title: "Top-notch quality",
    description:
      "High-end work from a dedicated team of senior designers that's always available when you need it.",
  },
  {
    icon: "/figmaAssets/group-427320479.png",
    title: "Powered by - Webflow",
    description:
      "We build every site on Webflow, making them dynamic, accessible, and easily scalable. It's easy for you like Squarespace but better.",
  },
  {
    icon: "/figmaAssets/mask-group-4.png",
    title: "Fast. Responsive. Reliable.",
    description:
      "Get regular updates on your projects and can expect to receive your designs within 2-3 days.",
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
      "Get the power of dedicated design team at fraction of the cost of full-time employee. ($54k/yr vs. $112k/yr).",
  },
  {
    icon: "/figmaAssets/mask-group-8.png",
    title: "Customized for you",
    description:
      "We design and build custom for you. We're never starting from a template unless you want that? You don't, right?",
  },
  {
    icon: "/figmaAssets/mask-group-5.png",
    title: "Creative paying",
    description:
      "We're here when you need us and not on payroll when you don't.",
  },
  {
    icon: "/figmaAssets/mask-group-10.png",
    title: "Expert turnovers",
    description:
      "You're getting 10+ years of design experience with every request. No hand-holding required.",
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
    price: "$2,995/m",
    description:
      "One request at a time. For companies who need on-going design support.",
    badge: "Most Popular",
    badgeColor: "bg-[#b9fd50]",
    features: [
      "1x active task at a time",
      "Unlimited revisions",
      "Dedicated project manager",
      "Daily comms through Slack",
      "Work with senior designers",
      "2-3 days turn around time",
      "Top tier design",
    ],
  },
  {
    name: "Growth",
    price: "$4,795/m",
    description:
      "Double the requests. For companies with increasing design needs. Limited spots.",
    badge: "Best value",
    badgeColor: "bg-white",
    features: [
      { text: "2x active task", highlight: true },
      "Unlimited revisions",
      "Dedicated project manager",
      "Daily comms through Slack",
      "Work with senior designers",
      "2-3 days turn around time",
      "Top tier design",
    ],
  },
  {
    name: "Basic - Weekly",
    price: "$890/m",
    description:
      "Perfect if you want to try the subscription out or only have a few one-off tasks.",
    features: [
      "Fixed Scope of work",
      "2 rounds of revisions",
      "Dedicated project manager",
      "Daily comms through Slack",
      "1x designer",
      "2-5 days turn around time",
      "Top tier design",
    ],
  },
];

const blogPosts = [
  {
    image: "/figmaAssets/place-image-here.png",
    category: "BRANDING",
    title: "What is the branding, and what we need it?",
    excerpt: "On the other hand, we denounce with righteous indignation and…",
  },
  {
    image: "/figmaAssets/place-image-here-1.png",
    category: "LOGO DESIGN",
    title: "What is the branding, and what we need it?",
    excerpt: "On the other hand, we denounce with righteous indignation and…",
  },
  {
    image: "/figmaAssets/place-image-here-2.png",
    category: "AI",
    title: "What is the branding, and what we need it?",
    excerpt: "On the other hand, we denounce with righteous indignation and…",
  },
  {
    image: "/figmaAssets/place-image-here-3.png",
    category: "TIKTOK",
    title: "What is the branding, and what we need it?",
    excerpt: "On the other hand, we denounce with righteous indignation and…",
  },
  {
    image: "/figmaAssets/place-image-here-4.png",
    category: "FB",
    title: "What is the branding, and what we need it?",
    excerpt: "On the other hand, we denounce with righteous indignation and…",
  },
  {
    image: "/figmaAssets/place-image-here-5.png",
    category: "NFT",
    title: "What is the branding, and what we need it?",
    excerpt: "On the other hand, we denounce with righteous indignation and…",
  },
];

const faqItems = [
  {
    question: "Do you have specific princing plans to show?",
    answer: "",
  },
  {
    question: "How many years of experience do you have?",
    answer:
      "Donec rutrum, mauris at blandit convallis, orci nulla volutpat sapien, id pulvinar leo ligula eget nunc. In quis magna magna. Nullam mattis eget.",
  },
  {
    question: "What companies have you worked with?",
    answer: "",
  },
  {
    question: "Am I safe leaving my company in your hands?",
    answer: "",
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
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#111204]/95 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="[font-family:'Outfit',Helvetica] font-bold text-[32px] tracking-[0] leading-[44.8px]">
            <span className="text-white">Kro</span>
            <span className="text-[#b9fd50]">nix</span>
          </div>

          <nav className="flex items-center gap-8">
            {navigationItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="[font-family:'Outfit',Helvetica] font-normal text-white text-base tracking-[0] leading-[26px] hover:text-[#b9fd50] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Button className="bg-[#b9fd50] text-[#111204] hover:bg-[#a8ec3f] h-14 px-4 [font-family:'Outfit',Helvetica] font-medium text-base">
            Get Started
          </Button>
        </div>
      </header>

      <section className="relative pt-[166px] pb-[200px]">
        <div className="absolute top-[166px] left-[calc(50%_-_208px)] w-[416px] h-[309px] bg-[#b9fd5066] rounded-[208px/154.5px] blur-[174px]" />

        <img
          className="absolute top-44 right-[230px] w-[159px] h-[159px]"
          alt="Star"
          src="/figmaAssets/star.svg"
        />

        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="[font-family:'Outfit',Helvetica] font-bold text-white text-8xl tracking-[-2.76px] leading-[103px] mb-6">
            Bringing Your&nbsp;&nbsp;
            <br />
            dream Into{" "}
            <span className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-extrabold text-[#b9fd50]">
              Reality
            </span>
          </h1>

          <p className="[font-family:'Outfit',Helvetica] font-normal text-[#ffffffcc] text-lg tracking-[0] leading-[25.2px] max-w-[522px] mx-auto mb-12">
            We increase revenue and ensure sustainable long-term growth for your
            business through powerful Webflow websites.
          </p>

          <Button className="bg-[#b9fd50] text-[#111204] hover:bg-[#a8ec3f] h-14 px-6 [font-family:'Outfit',Helvetica] font-medium text-base">
            Book A Meeting
          </Button>
        </div>

        <img
          className="absolute bottom-[100px] right-[370px] w-[34px] h-[34px]"
          alt="Star"
          src="/figmaAssets/star.svg"
        />

        <img
          className="absolute bottom-[119px] left-[363px] w-[23px] h-[23px]"
          alt="Star"
          src="/figmaAssets/star.svg"
        />
      </section>

      <section className="py-12 bg-[#222222]">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-[39px] mb-8">
            <div className="w-[50px] h-0.5 bg-[#b9fd50]" />
            <div className="[font-family:'Outfit',Helvetica] font-bold text-white text-[15px] tracking-[1.43px] leading-6">
              TRUSTED BY AMAZING BRANDS
            </div>
            <div className="w-[50px] h-0.5 bg-[#b9fd50]" />
          </div>

          <div className="flex items-center justify-center gap-[42px]">
            {brandLogos.map((logo, index) => (
              <div key={index} className="relative h-12">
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
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="py-24 bg-[#111204]">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <div className="[font-family:'Outfit',Helvetica] font-normal text-[#b9fd50] text-base tracking-[0] leading-[22.4px] mb-4">
              HOW WE WORK
            </div>
            <h2 className="[font-family:'Outfit',Helvetica] font-semibold text-white text-[54px] tracking-[-0.81px] leading-[58px] max-w-[606px] mb-6">
              Get a dedicated design team at fraction of the cost.
            </h2>
            <p className="[font-family:'Outfit',Helvetica] font-light text-[#ffffffcc] text-2xl tracking-[0] leading-[33.6px] max-w-[500px]">
              Grow your brand with high-quality design for a flat monthly fee.
              Work with senior designers. Subscribe and make as many requests as
              you need - no limits.
            </p>
          </div>

          <div className="flex justify-between items-start gap-12 mb-12">
            {processSteps.map((step, index) => (
              <div key={index} className="flex-1">
                <div className="w-[93px] h-[93px] bg-[#b9fd50] rounded-full flex items-center justify-center mb-6">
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
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center">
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
          </div>

          <div className="text-center mt-12">
            <Button className="bg-[#b9fd50] text-[#111204] hover:bg-[#a8ec3f] h-14 px-6 [font-family:'Outfit',Helvetica] font-medium text-base">
              See Pricing
            </Button>
          </div>
        </div>
      </section>

      <section id="portfolio" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="[font-family:'Outfit',Helvetica] font-bold text-[#111204] text-5xl tracking-[-2.64px] leading-[58px] mb-4">
              Our Beautiful Works
            </h2>
            <p className="[font-family:'Outfit',Helvetica] font-normal text-[#111204cc] text-lg tracking-[0] leading-[25.2px]">
              We help our clients grow their bottom-line with clear and
              professional websites.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-[26px] mb-12">
            {portfolioImages.map((image, index) => (
              <div
                key={index}
                className="aspect-square overflow-hidden rounded-lg"
              >
                <img
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  alt={image.alt}
                  src={image.src}
                />
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <Button
              variant="outline"
              className="h-16 px-8 border-[#111204] text-[#111204] hover:bg-[#111204] hover:text-white [font-family:'Outfit',Helvetica] font-normal text-lg"
            >
              <img
                className="w-[25px] h-[25px] mr-3"
                alt="Load more icon"
                src="/figmaAssets/mask-group-11.png"
              />
              Load More
            </Button>
          </div>
        </div>
      </section>

      <section id="services" className="py-24 bg-[#111204]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="[font-family:'Outfit',Helvetica] font-normal text-[#b9fd50] text-base tracking-[0] leading-[22.4px] mb-4">
              OUR CAPABILITIES
            </div>
            <h2 className="[font-family:'Outfit',Helvetica] font-semibold text-white text-[54px] tracking-[-0.81px] leading-[58px]">
              We can help you with...
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {capabilityTags.map((tag, index) => (
              <Badge
                key={index}
                className="bg-[#b9fd50] text-[#111204] hover:bg-[#a8ec3f] px-6 py-3 [font-family:'Outfit',Helvetica] font-light text-[17px] h-auto"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex justify-center">
            <Button
              variant="ghost"
              className="text-white hover:text-[#b9fd50] [font-family:'Inter',Helvetica] font-light text-lg"
            >
              <img
                className="w-[25px] h-[25px] mr-3"
                alt="Load more icon"
                src="/figmaAssets/mask-group-3.png"
              />
              Load More
            </Button>
          </div>
        </div>
      </section>

      <section id="benefits" className="py-24 bg-[#111204]">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <div className="[font-family:'Outfit',Helvetica] font-normal text-[#b9fd50] text-base tracking-[0] leading-[22.4px] mb-4">
              BENEFITS
            </div>
            <h2 className="[font-family:'Outfit',Helvetica] font-semibold text-white text-[54px] tracking-[-0.81px] leading-[58px] max-w-[606px] mb-6">
              The design subscription that connects you to your dream team
            </h2>
            <p className="[font-family:'Outfit',Helvetica] font-light text-[#ffffffcc] text-2xl tracking-[0] leading-[33.6px] max-w-[536px]">
              A subscription can alleviate the stress of staffing, managing
              expenses, or make design calls like a Creative Director. We
              partner with you to ensure that your design elevates your brand to
              new levels.
            </p>
          </div>

          <div className="text-center mt-12 mb-16">
            <Button className="bg-[#b9fd50] text-[#111204] hover:bg-[#a8ec3f] h-14 px-6 [font-family:'Outfit',Helvetica] font-medium text-base">
              See Pricing
            </Button>
          </div>

          <div className="relative">
            <img
              className="absolute inset-0 w-full h-full"
              alt="Background grid"
              src="/figmaAssets/group-427320530.png"
            />

            <div className="grid grid-cols-3 gap-x-[100px] gap-y-[80px] relative z-10">
              {benefits.map((benefit, index) => (
                <div key={index}>
                  <img
                    className="w-10 h-10 mb-4"
                    alt={benefit.title}
                    src={benefit.icon}
                  />
                  <h3 className="[font-family:'Outfit',Helvetica] font-medium text-white text-xl tracking-[-0.20px] leading-[normal] mb-3">
                    {benefit.title}
                  </h3>
                  <p className="[font-family:'Outfit',Helvetica] font-normal text-[#9593a4] text-base tracking-[-0.16px] leading-[23px]">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="[font-family:'Outfit',Helvetica] font-normal text-[#111204] text-base tracking-[0] leading-[22.4px] mb-4">
              TESTIMONIAL
            </div>
            <h2 className="[font-family:'Outfit',Helvetica] font-bold text-[#111204] text-5xl tracking-[-0.72px] leading-[58px] mb-4">
              Customer is Our Top Priority
            </h2>
            <p className="[font-family:'Outfit',Helvetica] font-normal text-[#111204] text-lg tracking-[0] leading-[25.2px]">
              We survey all of our clients, the results of which go directly to
              our CEO.
            </p>
          </div>

          <div className="relative max-w-[1000px] mx-auto">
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
                    Kornix Is The Best Digital Agency I Have Ever Seen! Highly
                    Recommended!
                  </h3>
                  <p className="[font-family:'Outfit',Helvetica] font-normal text-[#111203c7] text-lg tracking-[0] leading-[26px] mb-8">
                    I recently hired <span className="font-bold">Ideapeel</span>{" "}
                    for a custom web development project and couldn't be happier
                    with the results. The team was able to bring my unique ideas
                    to life and create a website that truly stands out.
                  </p>
                  <div>
                    <div className="[font-family:'Outfit',Helvetica] font-bold text-[#111204] text-xl tracking-[0] leading-[22px] mb-2">
                      Diana Loreza
                    </div>
                    <div className="[font-family:'Outfit',Helvetica] font-normal text-[#111204cc] text-base tracking-[0] leading-[25.6px]">
                      Director of <span className="font-bold">GYMSTORY</span>
                    </div>
                  </div>
                </div>
                <img
                  className="w-[325px] h-[325px] rounded-full object-cover"
                  alt="Diana Loreza"
                  src="/figmaAssets/ellipse-232.png"
                />
              </CardContent>
            </Card>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-[-130px] top-1/2 -translate-y-1/2 w-[104px] h-[104px]"
            >
              <ChevronRightIcon className="w-12 h-12" />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#111204]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="[font-family:'Outfit',Helvetica] font-normal text-[#b9fd50] text-base tracking-[0] leading-[22.4px] mb-4">
              CLEAR & SIMPLE PRICING
            </div>
            <h2 className="[font-family:'Outfit',Helvetica] font-bold text-white text-5xl tracking-[-2.64px] leading-[58px] mb-6">
              Simple pricing to level up your brand.
            </h2>
            <p className="[font-family:'Outfit',Helvetica] font-normal text-[#ffffffcc] text-lg tracking-[0] leading-[25.2px]">
              Senior experts. On-demand requests. Fast <br />
              turnarounds. Flat monthly fee. Cancel anytime.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 max-w-[1212px] mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                className="bg-[#222222] border-[#b9fd4f5e] rounded-2xl overflow-hidden"
              >
                <CardContent className="p-9">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="[font-family:'Outfit',Helvetica] font-semibold text-white text-[34px] tracking-[-0.68px] leading-[34px]">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <Badge
                        className={`${plan.badgeColor} ${plan.badgeColor === "bg-white" ? "text-[#111204]" : "text-[#111204]"} [font-family:'Outfit',Helvetica] font-light text-sm h-auto px-5 py-1.5`}
                      >
                        {plan.badge}
                      </Badge>
                    )}
                  </div>

                  <p className="[font-family:'Outfit',Helvetica] font-normal text-[#ffffffcc] text-sm tracking-[-0.28px] leading-[normal] mb-8">
                    {plan.description}
                  </p>

                  <div className="border-t border-[#ffffff20] pt-8 mb-8">
                    <div className="[font-family:'Outfit',Helvetica] font-semibold text-[#b9fd50] text-[48.5px] tracking-[-0.97px] leading-[normal] mb-2">
                      {plan.price}
                    </div>
                    <div className="[font-family:'Outfit',Helvetica] font-normal text-[#ffffffcc] text-sm tracking-[-0.28px] leading-[normal]">
                      {index === 2
                        ? "Paid per weekly"
                        : "Pause or cancel anytime"}
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-start gap-3"
                      >
                        <div className="w-1 h-1 bg-white rounded-full mt-3 flex-shrink-0" />
                        <div className="[font-family:'Outfit',Helvetica] font-normal text-white text-[20.5px] tracking-[0] leading-[40.8px]">
                          {typeof feature === "string" ? (
                            feature
                          ) : (
                            <>
                              <span className="font-semibold text-[#b9fd50]">
                                {feature.text}
                              </span>
                              {" at a time"}
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <Button
                      variant="outline"
                      className="w-full h-14 border-[#b9fd50] text-white hover:bg-[#b9fd50] hover:text-[#111204] [font-family:'Outfit',Helvetica] font-medium text-base"
                    >
                      Book A Call
                    </Button>
                    <Button className="w-full h-14 bg-[#b9fd50] text-[#111204] hover:bg-[#a8ec3f] [font-family:'Outfit',Helvetica] font-medium text-base">
                      Click to buy
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#111204]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="[font-family:'Outfit',Helvetica] font-normal text-[#b9fd50] text-base tracking-[0] leading-[22.4px] mb-4">
              BLOGS
            </div>
            <h2 className="[font-family:'Outfit',Helvetica] font-bold text-white text-5xl tracking-[-2.64px] leading-[58px] mb-4">
              News & Articles
            </h2>
            <p className="[font-family:'Outfit',Helvetica] font-normal text-white text-lg tracking-[0] leading-[25.2px]">
              Best Articles to get started
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-[100px] gap-y-12 mb-12">
            {blogPosts.map((post, index) => (
              <div key={index} className="flex gap-6">
                <img
                  className="w-[223px] h-[212px] object-cover rounded-lg flex-shrink-0"
                  alt={post.title}
                  src={post.image}
                />
                <div className="flex-1">
                  <div className="h-px bg-white/20 mb-4" />
                  <Badge className="bg-transparent text-[#b9fd50] border-none [font-family:'Outfit',Helvetica] font-semibold text-sm mb-3 px-0">
                    {post.category}
                  </Badge>
                  <h3 className="[font-family:'Outfit',Helvetica] font-bold text-white text-2xl tracking-[0] leading-[normal] mb-3">
                    {post.title}
                  </h3>
                  <p className="[font-family:'Outfit',Helvetica] font-normal text-[#ababb2] text-base tracking-[0] leading-6">
                    {post.excerpt}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <Button
              variant="outline"
              className="h-[71px] px-[35px] border-[#b9fd50] text-[#a5d96f] hover:bg-[#b9fd50] hover:text-[#111204] [font-family:'Outfit',Helvetica] font-bold text-sm rounded-2xl"
            >
              LOAD MORE
            </Button>
          </div>
        </div>
      </section>

      <section id="faq" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-[547px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="[font-family:'Outfit',Helvetica] font-bold text-[#111204] text-5xl tracking-[-2.64px] leading-[58px] mb-3">
                FAQ's
              </h2>
              <p className="[font-family:'Outfit',Helvetica] font-normal text-[#00000099] text-lg tracking-[0] leading-[25.2px]">
                Providing answers to your questions
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4 mb-16">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-[url(/figmaAssets/holder-4.svg)] bg-[100%_100%] border-none rounded-lg overflow-hidden"
                >
                  <AccordionTrigger className="px-8 py-6 [font-family:'Poppins',Helvetica] font-medium text-white text-lg tracking-[0] leading-[30px] hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  {item.answer && (
                    <AccordionContent className="px-8 pb-6 [font-family:'Poppins',Helvetica] font-normal text-white text-base tracking-[0] leading-[30px]">
                      {item.answer}
                    </AccordionContent>
                  )}
                </AccordionItem>
              ))}
            </Accordion>

            <Card className="border-[1.5px] border-[#111204] rounded-[14px] mb-6">
              <CardContent className="p-6">
                <Textarea
                  placeholder="Ask us what you want to know..."
                  className="min-h-[100px] border-none resize-none [font-family:'Outfit',Helvetica] font-normal text-[#8d8d8d] text-base tracking-[-0.16px] leading-7 focus-visible:ring-0"
                />
              </CardContent>
            </Card>

            <div className="flex items-center justify-between">
              <p className="[font-family:'Outfit',Helvetica] font-normal text-[#11120499] text-sm tracking-[-0.14px] leading-[24.5px] max-w-[242px]">
                We will answer your questions via email within 48 hours.
              </p>
              <Button className="bg-[#b9fd50] text-[#111204] hover:bg-[#a8ec3f] h-12 px-8 rounded-[30px] [font-family:'Outfit',Helvetica] font-semibold text-base">
                Send
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#111204]">
        <div className="container mx-auto px-6">
          <Card className="bg-[#1e1f08] border-none rounded-[35px] overflow-hidden relative">
            <div className="absolute top-[71px] left-[420px] w-[365px] h-[271px] bg-[#b9fd5033] rounded-[182.5px/135.5px] blur-[174px]" />

            <CardContent className="p-16 text-center relative z-10">
              <h2 className="[font-family:'Outfit',Helvetica] font-bold text-white text-[64px] tracking-[-3.52px] leading-[65px] mb-6">
                Become part of the design revolution
              </h2>
              <p className="[font-family:'Outfit',Helvetica] font-normal text-white text-lg tracking-[0] leading-[25.2px] mb-12">
                Jump on a membership and start <br />
                requesting designs right away!
              </p>
              <Button className="bg-[#b9fd50] text-[#111204] hover:bg-[#a8ec3f] h-14 px-8 [font-family:'Outfit',Helvetica] font-medium text-base">
                See Pricing
                <ArrowRightIcon className="ml-2 w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="bg-[#111204] pt-24 pb-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 gap-12 mb-12">
            <div>
              <div className="[font-family:'Outfit',Helvetica] font-bold text-[32px] tracking-[0] leading-[44.8px] mb-6">
                <span className="text-white">Kro</span>
                <span className="text-[#b9fd50]">nix</span>
              </div>
              <p className="[font-family:'Outfit',Helvetica] font-normal text-white text-base tracking-[0] leading-[19.5px] max-w-[311px]">
                Kornix - the leading digital agency based in the UK, working
                with top-tier clients, from start-ups to enterprises.
              </p>
            </div>

            <div className="flex flex-col items-end gap-6">
              <div className="flex items-center gap-3">
                <img
                  className="w-5 h-5"
                  alt="Phone icon"
                  src="/figmaAssets/frame-5.svg"
                />
                <div className="[font-family:'Poppins',Helvetica] font-normal text-white text-base tracking-[0.50px] leading-[normal]">
                  (001) 1231 3435
                </div>
              </div>
              <div className="flex items-center gap-3">
                <img
                  className="w-5 h-5"
                  alt="Email icon"
                  src="/figmaAssets/frame-1.svg"
                />
                <div className="[font-family:'Poppins',Helvetica] font-normal text-white text-base tracking-[0.50px] leading-[normal]">
                  info@kronix.com
                </div>
              </div>
              <div className="flex items-center gap-3">
                {socialIcons.map((icon, index) => (
                  <img
                    key={index}
                    className="w-6 h-6 cursor-pointer hover:opacity-80 transition-opacity"
                    alt={icon.alt}
                    src={icon.src}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 pb-4">
            <div className="flex items-center justify-between">
              <nav className="flex items-center gap-8">
                {footerLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="[font-family:'Outfit',Helvetica] font-normal text-white text-base tracking-[0] leading-[26px] hover:text-[#b9fd50] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-white text-base tracking-[0] leading-[normal]">
                © 2023 shantogfx - All Right Reserved
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
