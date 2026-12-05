// All homepage copy lives here — edit text without touching components.

// Public email shown on the site
export const contactEmail = 'support@blazincode.com';
// Where every form submission / "book a call" request is delivered
export const salesEmail = 'sales@blazincode.com';

export const contactPhone = { display: '+1 689-259-0038', tel: '+16892590038' };

export const officeAddress = {
  lines: ['97 Savanna Palms BLVD', 'Orlando, FL 32828', 'USA'],
  oneLine: '97 Savanna Palms BLVD, Orlando, FL 32828, USA',
};
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeAddress.oneLine)}`;
// WhatsApp chat with the business number (wa.me needs digits only, no "+")
export const whatsappUrl = `https://wa.me/${contactPhone.tel.replace(/\D/g, '')}`;

// "/page" = route, "/page#id" = section on another page, "#id" = section on the current page
export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Services', href: '/services' },
  { label: 'Our Work', href: '/case-studies' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Contact Us', href: '/contact' },
];

// Menu + footer Quick Links: same links minus "Our Work" (it duplicates Case Studies).
export const menuLinks = navLinks.filter((link) => link.label !== 'Our Work');

export const heroHighlights = [
  { value: 'WEB', label: 'Development' },
  { value: 'APP', label: 'Solutions' },
  { value: 'UI/UX', label: 'Design' },
  { value: '360°', label: 'Digital Services' },
];

export const services = [
  {
    title: 'Website Design & Development',
    description:
      'We design and develop visually striking, high-performing websites that combine seamless functionality with exceptional user experiences. Every website is crafted to reflect your brand, engage your audience, and support meaningful business growth.',
    tags: ['Web Design', 'Web Development', 'E-commerce', 'CMS', 'Landing Pages'],
  },
  {
    title: 'UI/UX & Product Design',
    description:
      'We create intuitive, user-centered digital experiences that balance aesthetics with functionality. From early concepts to interactive prototypes, our designs simplify complex interactions and make every digital journey engaging, effortless, and memorable.',
    tags: ['UI Design', 'UX Research', 'Wireframing', 'Prototyping', 'Design Systems'],
  },
  {
    title: 'Mobile App Development',
    description:
      'We transform innovative ideas into powerful mobile applications designed for performance, usability, and scalability. Our approach combines engaging interfaces with reliable technology to deliver seamless digital experiences across modern mobile devices.',
    tags: ['iOS Apps', 'Android Apps', 'Cross-Platform', 'App UI/UX', 'App Development'],
  },
  {
    title: 'Branding & Creative Design',
    description:
      'We build distinctive brand identities that communicate your vision and create lasting impressions. Through strategic thinking and compelling visual storytelling, we help brands express their personality, strengthen recognition, and connect with the right audiences.',
    tags: ['Brand Strategy', 'Logo Design', 'Visual Identity', 'Graphic Design'],
  },
  {
    title: 'Digital Marketing & SEO',
    description:
      'We help businesses strengthen their digital presence through strategic marketing, engaging content, and targeted campaigns. Our solutions are designed to increase visibility, attract relevant audiences, and create meaningful opportunities for sustainable growth.',
    tags: ['SEO', 'Social Media', 'Meta Ads', 'Google Ads', 'Content Marketing'],
  },
  {
    title: 'Custom Software & Web Applications',
    description:
      'We develop tailored software solutions and scalable web applications that simplify complex processes and improve business efficiency. From custom dashboards to advanced digital platforms, we build reliable technology designed around your unique requirements.',
    tags: ['Custom Software', 'SaaS Platforms', 'API Integration', 'Dashboards'],
  },
];

export const ctaStats = [
  { value: '100%', label: 'Custom Design' },
  { value: 'SEO', label: 'Ready Structure' },
  { value: '24/7', label: 'Online Presence' },
];

export const aboutStats = [
  { value: '15+', label: 'Creative Minds' },
  { value: '06', label: 'Core Services' },
  { value: '360°', label: 'Digital Solutions' },
  { value: '80+', label: 'Shared Vision' },
];

export const techTags = [
  'Figma', 'React', 'Next.js', 'WordPress', 'Shopify', 'SEO',
  'Branding', 'Digital Marketing', 'Graphic Design', 'Google Ads',
  'HTML5', 'PHP', 'Laravel', 'Python', 'Conversion Optimization',
  'Meta Ads', 'API Integration', 'Google Analytics', 'JavaScript',
];

// ⚠️ PLACEHOLDER REVIEWS — none of these are from real clients (the first three come from the
// Figma design, the rest are samples). Replace them with genuine client reviews before launch:
// publishing invented testimonials as real ones is illegal in the US (FTC rules on fake reviews).
export const testimonials = [
  {
    quote:
      'Blazin Code transformed our website into a modern, professional digital experience. The team understood our vision, delivered creative designs, and ensured everything worked smoothly. Their attention to detail and commitment to quality made the entire process seamless.',
    name: 'James Anderson',
    role: 'Founder & CEO',
  },
  {
    quote:
      'We had a great experience working with Blazin Code. Their creative approach, clear communication, and technical expertise helped us bring our ideas to life. The final design was clean, engaging, and aligned perfectly with our brand identity.',
    name: 'Daniel Roberts',
    role: 'Marketing Director',
  },
  {
    quote:
      'From the initial concept to final delivery, Blazin Code demonstrated professionalism and creativity. Their team created a visually impressive and user-friendly digital solution that reflected our business goals. We appreciated their collaborative approach and attention to every detail.',
    name: 'Olivia Bennett',
    role: 'Business Owner',
  },
  {
    quote:
      'Our new online store launched on time and the results speak for themselves. Blazin Code made the whole process easy to follow and kept us informed at every step, from the first wireframes to launch day.',
    name: 'Sample Client',
    role: 'E-Commerce Founder',
  },
  {
    quote:
      'The mobile app they built for us is fast, intuitive, and our customers love it. The team listened carefully, suggested smart improvements, and delivered a product we are proud to put our name on.',
    name: 'Sample Client',
    role: 'Product Manager',
  },
  {
    quote:
      'Blazin Code gave our brand a fresh, confident identity. The logo, colours, and website now tell one clear story, and we have received great feedback from partners and customers alike.',
    name: 'Sample Client',
    role: 'Marketing Lead',
  },
  {
    quote:
      'Their SEO and digital marketing work brought us steady, qualified leads. They explain everything clearly, report honestly, and always look for the next opportunity to grow our business.',
    name: 'Sample Client',
    role: 'Business Owner',
  },
];

export const caseStudies = [
  {
    category: 'Web Development',
    title: 'Building a Modern Digital Presence for a Growing Brand',
    image: 'case-1',
    href: '/case-studies',
  },
  {
    category: 'UI/UX Design',
    title: 'Designing Seamless Experiences for Modern Digital Products',
    image: 'case-2',
    href: '/case-studies',
  },
  {
    category: 'Brand Identity',
    title: 'Transforming a Brand Through Creative Visual Identity',
    image: 'case-3',
    href: '/case-studies',
  },
];

// Only the first answer exists in Figma — the rest are draft answers, please review.
export const faqs = [
  {
    question: 'How much does it cost to build a website with Blazin Code?',
    answer:
      'Website pricing depends on the project scope, design requirements, features, and functionality. From simple landing pages to advanced e-commerce websites and custom platforms, we provide tailored solutions based on your business goals and budget. Contact us for a personalized project estimate.',
  },
  {
    question: 'How long does it take to develop a website?',
    answer:
      'Timelines depend on the size and complexity of the project. A landing page can be ready in a matter of days, while larger websites and custom platforms take a few weeks. We share a clear timeline with milestones before work begins.',
  },
  {
    question: 'What technologies do you use?',
    answer:
      'We choose the stack that fits your goals — including React, Next.js, WordPress, Shopify, Laravel, PHP and Python — alongside Figma for design and modern tools for SEO, analytics and performance.',
  },
  {
    question: 'What services does Blazin Code offer?',
    answer:
      'We offer website design and development, UI/UX and product design, mobile app development, branding and creative design, digital marketing and SEO, and custom software and web applications.',
  },
  {
    question: 'Will my website be mobile-friendly and SEO-ready?',
    answer:
      'Yes. Every website we build is fully responsive across phones, tablets and desktops, and is structured with SEO best practices, fast loading and clean markup from day one.',
  },
  {
    question: 'Can I edit and manage my website myself?',
    answer:
      'Absolutely. We can build on an easy-to-use CMS and walk you through managing pages, content and media, so you stay in control after launch — with our support whenever you need it.',
  },
];

export const footerColumns = [
  {
    title: 'Quick Links',
    links: menuLinks, // same as the menu — no "Our Work" (it duplicated Case Studies)
  },
  {
    title: 'Our Services',
    links: [
      { label: 'Website Development', href: '/services' },
      { label: 'UI/UX Design', href: '/services' },
      { label: 'Mobile App Development', href: '/services' },
      { label: 'Branding & Creative', href: '/services' },
      { label: 'Digital Marketing', href: '/services' },
      { label: 'Custom Software', href: '/services' },
    ],
  },
  {
    title: 'Information',
    links: [
      { label: 'Industries', href: '/services#industries' },
      { label: 'How We Work', href: '/services#process' },
      { label: 'Our Team', href: '/about#team' },
      { label: 'FAQs', href: '#faq' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms & Conditions', href: '#' },
    ],
  },
];

/* ======================= Services page ======================= */

export const servicesPageList = [
  { title: 'Website Design & Development', description: 'We build modern, responsive, and high-performing websites that strengthen your digital presence and turn visitors into customers.', tags: ['Web Design', 'Development', 'Responsive'] },
  { title: 'UI/UX Design', description: 'We create intuitive and visually engaging digital experiences that connect users with your brand through thoughtful design.', tags: ['Wireframes', 'Prototypes', 'User Experience'] },
  { title: 'Custom Web Applications', description: 'We develop scalable web applications tailored to your business needs, simplifying operations and enhancing productivity.', tags: ['Web Apps', 'SaaS', 'Dashboards'] },
  { title: 'Mobile App Development', description: 'We transform ideas into seamless mobile applications designed for exceptional performance and engaging user experiences.', tags: ['iOS', 'Android', 'Cross-Platform'] },
  { title: 'Custom Software Development', description: 'We create reliable software solutions that streamline business processes, solve challenges, and support long-term growth.', tags: ['Software', 'Integration', 'Scalability'] },
  { title: 'E-Commerce Development', description: 'We build powerful online stores with seamless shopping experiences, secure functionality, and conversion-focused design.', tags: ['Shopify', 'WooCommerce', 'E-Commerce'] },
  { title: 'Branding & Visual Identity', description: 'We develop distinctive brand identities that communicate your values, strengthen recognition, and create lasting impressions.', tags: ['Logo Design', 'Brand Identity', 'Guidelines'] },
  { title: 'Graphic & Creative Design', description: 'We craft impactful visual content that captures attention, communicates clearly, and brings your brand personality to life.', tags: ['Creative Design', 'Visual Content', 'Graphics'] },
  { title: 'Social Media Management', description: 'We build consistent and engaging social media experiences through strategic planning, creative content, and effective management.', tags: ['Content Strategy', 'Management', 'Engagement'] },
  { title: 'Digital Marketing', description: 'We develop targeted marketing strategies that connect your brand with the right audience and drive measurable business growth.', tags: ['Strategy', 'Campaigns', 'Lead Generation'] },
  { title: 'Search Engine Optimization', description: 'We optimize your digital presence to improve search visibility, attract relevant traffic, and support sustainable organic growth.', tags: ['On-Page SEO', 'Technical SEO', 'Off-Page SEO'] },
  { title: 'Paid Advertising', description: 'We create performance-focused advertising campaigns designed to maximize reach, generate qualified leads, and improve conversions.', tags: ['Meta Ads', 'Google Ads', 'PPC'] },
  { title: 'Website Redesign', description: 'We transform outdated websites into modern digital experiences with improved usability, visual appeal, and overall performance.', tags: ['Website Revamp', 'UI/UX', 'Optimization'] },
  { title: 'Landing Page Design', description: 'We design conversion-focused landing pages that communicate your message clearly and turn audience interest into meaningful action.', tags: ['Landing Pages', 'Lead Capture', 'Conversion'] },
  { title: 'Website Maintenance & Support', description: 'We keep your website secure, updated, and running smoothly through ongoing technical support and performance improvements.', tags: ['Maintenance', 'Security', 'Support'] },
];

export const serviceRibbonWords = ['Web Development', 'UI/UX Design', 'Brand Identity', 'Mobile Apps', 'Digital Marketing', 'Custom Software'];

export const processSteps = [
  {
    number: '01',
    title: 'Strategy',
    image: 'process-strategy',
    text: 'Every successful digital project starts with a well-defined strategy and a deep understanding of your business. We begin by exploring your brand, business objectives, target audience, industry trends, and competitive landscape to identify opportunities for growth. Through detailed research and collaborative discussions, we establish clear project goals, define functional requirements, and develop a strategic roadmap tailored to your needs. Our approach ensures that every creative and technical decision aligns with your business vision, creating a strong foundation for an effective, scalable, and future-ready digital solution that delivers meaningful results.',
    tags: ['Market Research', 'Business Goals', 'Planning', 'Digital Strategy'],
  },
  {
    number: '02',
    title: 'Design',
    image: 'process-design',
    text: "We turn strategic insights into visually compelling and meaningful digital experiences that reflect your brand's identity and connect with your audience. Our design process begins with exploring creative directions, developing user journeys, and creating detailed wireframes and interactive prototypes. We carefully consider every visual element, from typography and color palettes to layouts, interactions, and overall usability. By combining creativity with user-centered design principles, we ensure that every experience is intuitive, engaging, and consistent across digital platforms. Our goal is to create designs that not only look exceptional but also communicate effectively, enhance user satisfaction, and support your business objectives.",
    tags: ['UI/UX Design', 'Wireframes', 'Prototyping', 'Visual Design'],
  },
  {
    number: '03',
    title: 'Develop',
    image: 'process-develop',
    text: 'We bring creative concepts and approved designs to life through modern technologies, robust development practices, and carefully structured code. Our development process focuses on building secure, responsive, scalable, and high-performing digital solutions tailored to your specific business requirements. From websites and mobile applications to custom software and complex web platforms, we ensure seamless functionality and consistent experiences across devices. Throughout the development phase, we prioritize system architecture, performance optimization, accessibility, and smooth integrations. By maintaining clear communication and conducting regular quality checks, we deliver reliable digital products designed to adapt to evolving business needs and support future growth.',
    tags: ['Clean Code', 'Development', 'Integration', 'Performance'],
  },
  {
    number: '04',
    title: 'Execute',
    image: 'process-execute',
    text: 'The final stage is where strategy, creativity, and technology come together to deliver a complete digital experience. Before launching, we conduct comprehensive testing, review functionality, optimize performance, and refine every detail to ensure your solution meets the highest possible standards. We carefully manage the deployment process to ensure a smooth transition from development to the live environment. Our commitment extends beyond the initial launch through ongoing technical support, maintenance, performance monitoring, and continuous improvements. By adapting to user feedback and changing market demands, we help your digital presence remain relevant, competitive, and aligned with your long-term business goals.',
    tags: ['QA Testing', 'Deployment', 'Optimization', 'Support'],
  },
];

export const industries = [
  { title: 'Healthcare & Wellness', description: 'Professional digital experiences that build patient trust, simplify appointments, and strengthen online visibility.', tags: ['Healthcare', 'Clinics', 'Wellness'] },
  { title: 'Real Estate & Property', description: 'Modern property platforms designed to showcase listings, attract potential buyers, and generate quality inquiries.', tags: ['Real Estate', 'Property', 'Listings'] },
  { title: 'Restaurants & Hospitality', description: 'Engaging digital experiences that showcase your offerings, attract customers, and simplify online reservations.', tags: ['Restaurants', 'Hotels', 'Hospitality'] },
  { title: 'Businesses & Startups', description: 'Scalable digital solutions that help businesses establish their presence, improve operations, and accelerate growth.', tags: ['Corporate', 'Startups', 'B2B'] },
  { title: 'Retail & E-Commerce', description: 'Conversion-focused digital stores that enhance shopping experiences, increase visibility, and support online sales.', tags: ['Retail', 'Online Stores', 'E-Commerce'] },
  { title: 'Education & Institutions', description: 'Accessible digital platforms that improve communication, showcase educational offerings, and simplify user experiences.', tags: ['Universities', 'Schools', 'E-Learning'] },
  { title: 'Legal & Professional Services', description: 'Credible digital experiences that communicate expertise, establish trust, and connect professionals with potential clients.', tags: ['Law Firms', 'Consulting', 'Finance'] },
];

/* ======================= About page ======================= */

export const industryRibbonWords = ['Technology', 'Healthcare', 'Real Estate', 'E-Commerce', 'Hospitality', 'Education', 'Startups'];

// Leadership team. Add a `photo` (imported image) to show a picture instead of the initials.
// Bios and tags are drafts written for each role — please review.
export const team = [
  {
    name: 'Abdullah Ayub',
    role: 'CEO',
    bio: "Leads the company's vision, strategic direction, and business development, ensuring every project aligns with our commitment to creativity, innovation, and meaningful digital growth.",
    tags: ['Leadership', 'Strategy', 'Business Growth', 'Innovation', 'Brand Vision'],
  },
  {
    name: 'Naeem Ahmed',
    role: 'COO',
    bio: 'Oversees daily operations, project management, and client relationships, ensuring seamless collaboration, efficient workflows, and successful delivery of digital solutions.',
    tags: ['Operations', 'Project Management', 'Client Relations', 'Planning', 'Team Management'],
  },
  {
    name: 'Michelle Chang',
    role: 'Director',
    bio: 'Guides strategic initiatives and key partnerships, aligning teams and resources so every engagement delivers measurable value for our clients.',
    tags: ['Direction', 'Partnerships', 'Strategy', 'Quality', 'Growth'],
  },
  {
    name: 'Christine Gonsalves',
    role: 'Overseas Marketing Manager',
    bio: 'Drives our international marketing efforts, building brand awareness and meaningful client relationships across global markets.',
    tags: ['Global Marketing', 'Brand Awareness', 'Campaigns', 'Lead Generation', 'Partnerships'],
  },
  {
    name: 'Abdul Moiz',
    role: 'CTO',
    bio: 'Leads our technology and engineering, building secure, scalable, and high-performing websites, applications, and custom software solutions.',
    tags: ['Engineering', 'Architecture', 'Web Apps', 'Clean Code', 'API Integration', 'Performance'],
  },
  {
    name: 'M. Areeb Saeed',
    role: 'MD',
    bio: 'Manages overall business performance and growth, turning company strategy into day-to-day execution and long-term success.',
    tags: ['Management', 'Business Development', 'Strategy', 'Operations', 'Growth'],
  },
];

export const workingMethod = [
  {
    icon: 'icon-collab',
    title: 'Direct Collaboration',
    text: 'Work directly with the creative minds and technical specialists behind your project. Clear communication, transparent processes, and meaningful collaboration at every stage.',
  },
  {
    icon: 'icon-creative',
    title: 'Creativity Meets Technology',
    text: 'Strategy, design, development, and digital marketing under one roof. We combine creative expertise with modern technology to deliver cohesive and impactful digital solutions.',
  },
  {
    icon: 'icon-growth',
    title: 'Built for Growth',
    text: 'Every solution is crafted with performance, scalability, and long-term business growth in mind. We focus on creating lasting value beyond the initial project launch.',
  },
];

/* ======================= Contact page ======================= */

export const contactDetails = {
  email: contactEmail,
  phone: contactPhone.display,
  phoneTel: contactPhone.tel,
  address: officeAddress.oneLine,
};

export const projectServiceOptions = [
  'Website Development', 'UI/UX Design', 'Mobile App Development', 'Web Applications', 'Custom Software',
  'Branding & Creative', 'Social Media Management', 'Digital Marketing', 'SEO & Paid Ads', 'Others',
];

// Figma only shows the "Select your budget / timeline" placeholders — these options are drafts.
export const budgetOptions = ['Under $1,000', '$1,000 – $3,000', '$3,000 – $5,000', '$5,000 – $10,000', '$10,000+', 'Not sure yet'];
export const timelineOptions = ['As soon as possible', 'Within 1 month', '1 – 3 months', '3 – 6 months', 'Flexible'];

// Only the first answer exists in Figma — the rest are draft answers, please review.
export const contactFaqs = [
  {
    question: 'How do I start a project with Blazin Code?',
    answer:
      "Simply fill out our contact form or schedule a consultation. We'll discuss your requirements, understand your goals, and recommend the right approach.",
  },
  {
    question: 'Do you offer a free initial consultation?',
    answer:
      'Yes. The first consultation is free — we talk through your goals, scope and timeline, and suggest the best way forward with no obligation.',
  },
  {
    question: 'Do you work with international clients?',
    answer:
      'Absolutely. We work with businesses around the world and adapt to your time zone and preferred communication channels.',
  },
  {
    question: 'How much does a project cost?',
    answer:
      'Every project is priced on its scope, features and timeline. Share your requirements through the form and we will send a tailored estimate.',
  },
  {
    question: 'Can you help improve an existing website?',
    answer:
      'Yes. We redesign, optimize and extend existing websites — improving performance, usability, SEO and visual design without starting from scratch.',
  },
  {
    question: 'Do you provide support after project completion?',
    answer:
      'We offer ongoing maintenance and support plans covering updates, security, monitoring and continuous improvements after launch.',
  },
];

/* ======================= Case Studies page ======================= */

export const caseStudiesPage = [
  { category: 'Fintech Dashboard', title: 'Simplifying Digital Finance', image: 'cs-fintech', description: 'An intuitive financial dashboard designed to simplify complex data, enhance financial management, and provide a seamless user experience.' },
  { category: 'Real Estate Website', title: 'Redefining Property Experiences', image: 'cs-real-estate', description: 'A modern property platform designed to simplify property discovery, showcase premium listings, and create a seamless experience for potential buyers.' },
  { category: 'Ride Booking Application', title: 'Smarter Urban Mobility', image: 'cs-ride', description: 'A user-friendly mobile application designed to simplify ride bookings, streamline navigation, and create a convenient transportation experience.' },
  { category: 'Brand Identity Design', title: 'Creating a Distinctive Identity', image: 'cs-brand', description: 'A cohesive visual identity combining distinctive typography, strategic color palettes, and creative design to establish a memorable brand presence.' },
  { category: 'E-Commerce Website', title: 'Elevating Online Shopping', image: 'cs-ecommerce', description: 'A conversion-focused e-commerce experience combining modern aesthetics, intuitive navigation, and a seamless customer shopping journey.' },
  { category: 'Technology Company Website', title: 'Building a Digital Identity', image: 'cs-tech', description: 'A modern corporate website designed to communicate technical expertise, strengthen brand credibility, and connect businesses with innovative solutions.' },
  { category: 'SaaS Web Application', title: 'Simplifying Everyday Workflows', image: 'cs-saas', description: 'A scalable productivity platform designed to streamline business operations, improve team collaboration, and simplify complex project management workflows.' },
  { category: 'Healthcare Platform', title: 'Making Healthcare Accessible', image: 'cs-health', description: 'A patient-focused digital platform designed to simplify appointment booking, improve accessibility, and create a trustworthy healthcare experience.' },
  { category: 'Social Media Campaign', title: 'Connecting Brands With Audiences', image: 'cs-social', description: 'A creative digital campaign combining strategic content, engaging visuals, and consistent messaging to strengthen brand awareness and audience engagement.' },
];

export const projectPrinciples = [
  { icon: 'cs-icon-challenge', title: ['Understanding', 'the Challenge'], text: 'We explore your business objectives, audience expectations, and existing challenges to identify opportunities and establish a clear direction for your project.' },
  { icon: 'cs-icon-experience', title: ['Crafting the', 'Experience'], text: "We translate insights into thoughtful design concepts, intuitive interfaces, and engaging visual experiences that reflect your brand's unique identity." },
  { icon: 'cs-icon-solution', title: ['Building', 'the Solution'], text: 'We bring ideas to life through modern technologies, scalable development practices, and seamless functionality designed around your business requirements.' },
  { icon: 'cs-icon-value', title: ['Delivering', 'Lasting Value'], text: 'We refine, test, and optimize every solution to support long-term performance, meaningful engagement, and sustainable business growth.' },
];
