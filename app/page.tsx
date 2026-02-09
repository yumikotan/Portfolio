'use client';

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Lanyard from "./components/Lanyard/Lanyard";
import RotatingText from "./components/RotatingText/RotatingText";
import SplitText from "./components/SplitText/SplitText";
import BlurText from "./components/BlurText/BlurText";
import AnimatedContent from "./components/AnimatedContent/AnimatedContent";
import Squares from "./components/Squares/Squares";
import SplashCursor from "./components/SplashCursor/SplashCursor";
import GradientText from "./components/GradientText/GradientText";
// import CircularText from "./components/CircularText/CircularText";
import ScrollVelocity from "./components/ScrollVelocity/ScrollVelocity";
// import About from "./components/About/About";
import GeometricShapes from "./components/GeometricShapes/GeometricShapes";

export default function Home() {
  const [openModal, setOpenModal] = useState<string | null>(null);
  const [cursorEffectEnabled, setCursorEffectEnabled] = useState(true);

  // Load cursor effect preference from localStorage on mount
  useEffect(() => {
    const savedPreference = localStorage.getItem('cursorEffectEnabled');
    if (savedPreference !== null) {
      setCursorEffectEnabled(savedPreference === 'true');
    }
  }, []);

  // Save cursor effect preference to localStorage
  const toggleCursorEffect = () => {
    const newValue = !cursorEffectEnabled;
    setCursorEffectEnabled(newValue);
    localStorage.setItem('cursorEffectEnabled', String(newValue));
  };

  const projects = [
    {
      id: 'roomies',
      title: 'roomies',
      image: '/assets/Project/otter.png',
      tech: 'React Native• Node.js + Express • NoSQL • Firebase',
      description: 'Developed a roommate management app using React Native and Node.js + Express for backend APIs. Implemented compatibility matching logic, household chore/schedule management and expense tracking. Used Firebase Authentication and Firestore (NoSQL) for secure accounts and real-time data updates.',
      technologies: ['React Native', 'Node.js', 'Express', 'NoSQL', 'Firebase'],
      githubUrl: 'https://github.com/yumikotan/Roomies' // Linked to actual GitHub repo
    },
    {
      id: 'gogoorder',
      title: 'GogoOrder',
      image: '/assets/Project/GogoOrder.png',
      tech: 'JavaScript • PHP • JSON • HTML • CSS • Figma',
      description: `Developed a full-stack ordering system featuring menu browsing, order customization, and checkout functionality. Built an admin dashboard for authentication, order management, and dynamic menu updates using PHP and JSON.`,
      technologies: ['JavaScript', 'PHP', 'JSON', 'HTML', 'CSS', 'Figma'],
      githubUrl: 'https://github.com/kennykennethkkang/GogoOrder', // Linked to actual GitHub repo
      figmaUrl: 'https://www.figma.com/design/2JB6yxP4aDADihLa2NvIue/GogoOrder-Wireframe?node-id=0-1&t=5IwsbIyRm7UtNaqc-1'
    },
    {
      id: 'webcrack',
      title: 'WebCrack',
      image: '/assets/Project/WebCrack.GIF',
      tech: 'CSS • Extractus • HTML • Langchain • OpenAI • React',
      description: 'Driven by the challenges immigrants and international students face in English-speaking countries, we developed a bias-tracking Chrome extension designed specifically for ESL (English as a Second Language) users. Navigating information in a non-native language is difficult on its own, and identifying bias or objective reporting can make it even more overwhelming—especially in today’s misinformation-heavy digital landscape. Our extension empowers ESL users to engage with content more confidently by detecting potential bias through source and author background analysis, estimating average reading time, and recommending additional articles for broader context. More than a language aid, the tool supports critical thinking and media literacy, helping users better evaluate information and navigate the digital world with greater clarity and confidence.',
      technologies: ['CSS', 'Extractus', 'HTML', 'Langchain', 'OpenAI', 'React'],
      githubUrl: 'https://github.com/tsaichenlin/WebCrackExtension', // Linked to WebCrack Extension repo
      devpostUrl: 'https://devpost.com/software/webcrack'
    },
    // {
    //   id: 'project4',
    //   title: 'Dashboard Analytics',
    //   image: null,
    //   tech: 'Vue.js • D3.js • Python',
    //   description: 'A comprehensive analytics dashboard with interactive data visualizations. Built with Vue.js for the frontend and Python for data processing, featuring real-time charts and insights powered by D3.js.',
    //   technologies: ['Vue.js', 'D3.js', 'Python'],
    //   githubUrl: '#' // Placeholder - update with actual GitHub URL
    // },
    // {
    //   id: 'project5',
    //   title: 'API Integration',
    //   image: null,
    //   tech: 'Express • PostgreSQL • GraphQL',
    //   description: 'A robust API integration platform built with Express.js and PostgreSQL. Features GraphQL endpoints for flexible data querying and efficient database operations.',
    //   technologies: ['Express', 'PostgreSQL', 'GraphQL'],
    //   githubUrl: '#' // Placeholder - update with actual GitHub URL
    // },
    // {
    //   id: 'project6',
    //   title: 'Design System',
    //   image: null,
    //   tech: 'Figma • Storybook • CSS',
    //   description: 'A comprehensive design system with reusable components and design tokens. Documented in Storybook and designed in Figma, ensuring consistency across all applications.',
    //   technologies: ['Figma', 'Storybook', 'CSS'],
    //   githubUrl: '#' // Placeholder - update with actual GitHub URL
    // }
  ];
  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      {cursorEffectEnabled && <SplashCursor />}
      
      {/* Cursor Effect Toggle Button */}
      <button
        onClick={toggleCursorEffect}
        className="fixed bottom-6 right-6 z-50 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 group"
        aria-label={cursorEffectEnabled ? "Disable cursor effect" : "Enable cursor effect"}
        title={cursorEffectEnabled ? "Disable cursor effect" : "Enable cursor effect"}
      >
        {cursorEffectEnabled ? (
          <svg className="w-6 h-6 text-gray-700 group-hover:text-[#4682B4] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        ) : (
          <svg className="w-6 h-6 text-gray-700 group-hover:text-[#4682B4] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
          </svg>
        )}
      </button>
      <div className="absolute top-0 right-0 left-0 bottom-0 w-full h-full">
        <Squares 
          speed={0.5} 
          squareSize={40}
          direction='diagonal' // up, down, left, right, diagonal
          borderColor='#F1FFB2'
          hoverFillColor='#4682B4'
        />
      </div>
      <div id="home" className="relative bg-white min-h-screen overflow-hidden">
        {/* <GeometricShapes /> */}
        <div className="container mx-auto h-screen pt-20 md:pt-24 relative z-10">
          <div className="grid grid-cols-12 h-full">
            {/* Left side - Description */}
            <div className="col-span-12 md:col-span-6 flex items-center">
              <div className="w-full">
                <div className="mb-8" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>
                  <SplitText 
                    text="Yumiko Tanido"
                    className="text-5xl md:text-7xl font-bold text-gray-900"
                    delay={50}
                    animationFrom={{ opacity: 0, transform: 'translate3d(0,50px,0)' }}
                    animationTo={{ opacity: 1, transform: 'translate3d(0,0,0)' }}
                    threshold={0.2}
                    rootMargin="-50px"
                  />
                </div>
                <AnimatedContent
                  distance={150}
                  direction="horizontal"
                  reverse={false}
                  config={{ tension: 80, friction: 20 }}
                  initialOpacity={0.2}
                  animateOpacity
                  scale={1.1}
                  threshold={0.2}
                >
                  <BlurText 
                    text="Hi! I'm Yumiko 👋

I design and build full-stack applications with a strong focus on usability, performance, and product thinking. From mapping systems and mobile apps to dashboards and extensions, I love creating tools that feel intuitive and purposeful."
                    delay={75}
                    animateBy="words"
                    direction="top"
                    className="text-xl md:text-2xl text-gray-900 leading-relaxed"
                  />
                </AnimatedContent>
              </div>
            </div>
            
            {/* Right side - Lanyard */}
            <div className="col-span-12 md:col-span-6 relative">
              <Lanyard position={[0, 0, 12]} gravity={[0, -40, 0]} />
            </div>
          </div>
        </div>
      </div>
      
      {/* About Me Section */}
      <section 
        id="about" 
        className="relative py-24 px-4 bg-white"
      >
        <div className="container mx-auto max-w-4xl">
          <div className="mb-12">
                  <SplitText 
              text="About Me"
              className="text-4xl md:text-5xl font-semibold text-center text-gray-900"
                    delay={50}
                    animationFrom={{ opacity: 0, transform: 'translate3d(0,50px,0)' }}
                    animationTo={{ opacity: 1, transform: 'translate3d(0,0,0)' }}
                    threshold={0.2}
                    rootMargin="-50px"
                  />
            <div className="flex justify-center mt-4">
              <div className="h-1 w-24 bg-[#1c9078] rounded-full"></div>
            </div>
          </div>
          
          <AnimatedContent
            distance={100}
            direction="vertical"
            reverse={false}
            config={{ tension: 80, friction: 20 }}
            initialOpacity={0.2}
            animateOpacity
            scale={1.05}
            threshold={0.2}
          >
            <div className="text-center">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                I'm a passionate full-stack developer with a keen eye for design and user experience. 
                I specialize in creating applications that are not only functional but also intuitive and delightful to use.
              </p>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                With expertise spanning from frontend frameworks to backend systems, I bring a holistic 
                approach to development, ensuring every project delivers exceptional value and user satisfaction.
              </p>
            </div>
          </AnimatedContent>
        </div>
      </section>
      
      {/* Work Experience Section */}
      <section id="experience" className="relative py-32 px-4 bg-white">
        <div className="container mx-auto max-w-5xl">
          <div className="mb-16">
                  <SplitText 
              text="Work Experience"
              className="text-5xl md:text-6xl font-semibold text-center text-gray-900"
              delay={50}
                    animationFrom={{ opacity: 0, transform: 'translate3d(0,50px,0)' }}
                    animationTo={{ opacity: 1, transform: 'translate3d(0,0,0)' }}
                    threshold={0.2}
                    rootMargin="-50px"
                  />
            <div className="flex justify-center mt-4">
              <div className="h-1 w-24 bg-[#4682B4] rounded-full"></div>
            </div>
          </div>

          <div className="space-y-12">
            {/* Experience Item 1 */}
            <AnimatedContent
              distance={100}
              direction="vertical"
              reverse={false}
              config={{ tension: 80, friction: 20 }}
              initialOpacity={0.2}
              animateOpacity
              scale={1.05}
              threshold={0.2}
            >
              <div className="relative pl-8 md:pl-12 border-l-2 border-[#1c9078]">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-[#1c9078] rounded-full"></div>
                <div className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <h3 className="text-2xl font-bold text-gray-900">Web Developer Lead and Graphic Designer</h3>
                    <span className="text-sm text-gray-500 mt-1 md:mt-0">Feb 2025 - Present</span>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <p className="text-lg text-[#1c9078] font-semibold">PTHub (Public Transit Hub)</p>
                    <span className="text-gray-400">•</span>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>Santa Clara, CA</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-gray-700 mb-4">
                    <li className="flex items-start">
                      <span className="mr-2 text-[#1c9078]">•</span>
                      <span>Building a full-stack public transit web app using JavaScript, HTML, and CSS, integrating HERE Maps and Google Maps APIs to promote public transportation and reduce an individual’s carbon footprint in Santa Clara. </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 text-[#1c9078]">•</span>
                      <span>Engineering PHP and Python backend services with optimized SQL queries, reducing third-party API calls by 60%+ and significantly lowering operational latency.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 text-[#1c9078]">•</span>
                      <span>Leading end-to-end UI/UX design and branding (logo) in Figma, implementing a responsive frontend with dynamic routing that improved search performance by 40%</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 text-[#1c9078]">•</span>
                      <span>Managing deployment and hosting on cPanel, ensuring cross-platform compatibility for both web and mobile users.</span>
                    </li>
                  </ul>
                  
                  {/* Website Preview Card */}
                  <a
                    href="https://publictransithub.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group"
                  >
                    <div className="border-2 border-gray-200 rounded-lg p-4 hover:border-[#1c9078] transition-all duration-300 bg-white">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center relative">
                            <Image
                              src="/assets/Experience/PTHub.png"
                              alt="PTHub Logo"
                              width={40}
                              height={40}
                              className="object-contain"
                            />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 group-hover:text-[#1c9078] transition-colors">PTHub</h4>
                            <p className="text-sm text-gray-500">publictransithub.com</p>
                          </div>
                        </div>
                        <svg className="w-5 h-5 text-gray-400 group-hover:text-[#1c9078] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">
                        Making public transit simple for SCU students. Browse everything around you with integrated transit schedules and real-time updates.
                      </p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <span className="px-2 py-1 bg-[#1c9078]/10 text-[#1c9078] rounded text-xs font-medium">React</span>
                        <span className="px-2 py-1 bg-[#1c9078]/10 text-[#1c9078] rounded text-xs font-medium">Interactive Maps</span>
                        <span className="px-2 py-1 bg-[#1c9078]/10 text-[#1c9078] rounded text-xs font-medium">Real-time Data</span>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </AnimatedContent>

            {/* Experience Item 2 */}
            <AnimatedContent
              distance={100}
              direction="vertical"
              reverse={false}
              config={{ tension: 80, friction: 20 }}
              initialOpacity={0.2}
              animateOpacity
              scale={1.05}
              threshold={0.2}
            >
              <div className="relative pl-8 md:pl-12 border-l-2 border-[#1c9078]">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-[#1c9078] rounded-full"></div>
                <div className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <h3 className="text-2xl font-bold text-gray-900">Web Developer</h3>
                    <span className="text-sm text-gray-500 mt-1 md:mt-0">Jun 2024 - Sep 2024</span>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <p className="text-lg text-[#1c9078] font-semibold">Papakilo Hair Studios</p>
                    <span className="text-gray-400">•</span>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>Jakarta, Indonesia</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-gray-700 mb-4">
                    <li className="flex items-start">
                      <span className="mr-2 text-[#1c9078]">•</span>
                      <span>Built a React web app with modular components, React Router navigation, error boundaries, and performance optimizations.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 text-[#1c9078]">•</span>
                      <span>Developed a Tailwind CSS–styled application with custom WhatsApp integrations and optimized loading behavior.</span>
                    </li>
                    {/* <li className="flex items-start">
                      <span className="mr-2 text-[#1c9078]">•</span>
                      <span>Participated in code reviews and contributed to improving code quality standards</span>
                    </li> */}
                  </ul>
                  
                  {/* Website Preview Card */}
                  <a
                    href="https://papakilohairstudios.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group"
                  >
                    <div className="border-2 border-gray-200 rounded-lg p-4 hover:border-[#1c9078] transition-all duration-300 bg-white">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center relative">
                            <Image
                              src="/assets/Experience/papakilo.png"
                              alt="Papakilo Hair Studios Logo"
                              width={40}
                              height={40}
                              className="object-contain"
                            />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 group-hover:text-[#1c9078] transition-colors">Papakilo Hair Studios</h4>
                            <p className="text-sm text-gray-500">papakilohairstudios.com</p>
                          </div>
                        </div>
                        <svg className="w-5 h-5 text-gray-400 group-hover:text-[#1c9078] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">
                        Professional hair salon website featuring services, booking, and portfolio showcasing modern styling and design.
                      </p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <span className="px-2 py-1 bg-[#1c9078]/10 text-[#1c9078] rounded text-xs font-medium">React</span>
                        <span className="px-2 py-1 bg-[#1c9078]/10 text-[#1c9078] rounded text-xs font-medium">TypeScript</span>
                        <span className="px-2 py-1 bg-[#1c9078]/10 text-[#1c9078] rounded text-xs font-medium">Responsive Design</span>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </AnimatedContent>

            {/* Experience Item 3 */}
            <AnimatedContent
              distance={100}
              direction="vertical"
              reverse={false}
              config={{ tension: 80, friction: 20 }}
              initialOpacity={0.2}
              animateOpacity
              scale={1.05}
              threshold={0.2}
            >
              <div className="relative pl-8 md:pl-12 border-l-2 border-[#1c9078]">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-[#1c9078] rounded-full"></div>
                <div className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <h3 className="text-2xl font-bold text-gray-900">Social Behavioral Research Assistant </h3>
                    <span className="text-sm text-gray-500 mt-1 md:mt-0">Feb 2024 - Aug 2024</span>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <p className="text-lg text-[#1c9078] font-semibold">Santa Clara University</p>
                    <span className="text-gray-400">•</span>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>Santa Clara, CA</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="mr-2 text-[#1c9078]">•</span>
                      <span>Analyzed students’ interactions in math groupwork, examining micro-cultures and their impact on learning.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 text-[#1c9078]">•</span>
                      <span>Applied a structured letter-based coding scheme to categorize student behaviors and collaboration within groups.</span>
                    </li>
                    {/* <li className="flex items-start">
                      <span className="mr-2 text-[#4682B4]">•</span>
                      <span>Gained experience with modern JavaScript frameworks and version control</span>
                    </li> */}
                  </ul>
                </div>
              </div>
            </AnimatedContent>

            {/* Experience Item 4 */}
            <AnimatedContent
              distance={100}
              direction="vertical"
              reverse={false}
              config={{ tension: 80, friction: 20 }}
              initialOpacity={0.2}
              animateOpacity
              scale={1.05}
              threshold={0.2}
            >
              <div className="relative pl-8 md:pl-12 border-l-2 border-[#1c9078]">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-[#1c9078] rounded-full"></div>
                <div className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <h3 className="text-2xl font-bold text-gray-900">Pre-Calculus Teaching Assistant </h3>
                    <span className="text-sm text-gray-500 mt-1 md:mt-0">Sep 2023 - Mar 2024</span>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <p className="text-lg text-[#1c9078] font-semibold">Santa Clara University</p>
                    <span className="text-gray-400">•</span>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>Santa Clara, CA</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="mr-2 text-[#1c9078]">•</span>
                      <span>Assisting students in understanding mathematical precalculus concepts, providing one-to-one support. </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 text-[#1c9078]">•</span>
                      <span>Graded 400+ assignments for 80+ students and streamlined performance tracking.</span>
                    </li>
                    {/* <li className="flex items-start">
                      <span className="mr-2 text-[#4682B4]">•</span>
                      <span>Description point 3</span>
                    </li> */}
                  </ul>
                </div>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>
      
      {/* Projects Section */}
      <section id="projects" className="relative py-32 px-4">
        <div className="container mx-auto">
          <div className="mb-16">
            <SplitText 
              text="My Projects"
              className="text-5xl md:text-6xl font-semibold text-center text-gray-900"
              delay={50}
              animationFrom={{ opacity: 0, transform: 'translate3d(0,50px,0)' }}
              animationTo={{ opacity: 1, transform: 'translate3d(0,0,0)' }}
              threshold={0.2}
              rootMargin="-50px"
            />
            <div className="flex justify-center mt-4">
              <div className="h-1 w-24 bg-[#ed7f9e] rounded-full"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-16 max-w-5xl mx-auto">
            {projects.map((project, index) => (
              <AnimatedContent
                key={project.id}
                distance={100}
                direction="vertical"
                reverse={false}
                config={{ tension: 80, friction: 20 }}
                initialOpacity={0.2}
                animateOpacity
                scale={1.05}
                threshold={0.2}
              >
              <div className="group">
                <div 
                  className="cursor-pointer"
                  onClick={() => setOpenModal(project.id)}
                >
                  <div className="aspect-square rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden mb-3 relative bg-white">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className={project.id === 'gogoorder' ? 'object-contain' : 'object-cover'}
                        unoptimized={project.image.endsWith('.GIF')}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#ed7f9e] to-[#ed7f9e] flex items-center justify-center">
                        <div className="text-white text-4xl font-bold opacity-80">Project {index + 1}</div>
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{project.title}</h3>
                  <p className="text-sm text-gray-600">{project.tech}</p>
                </div>
                <div className="mt-2 flex flex-wrap gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#ed7f9e] transition-colors duration-200"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                    <span>View on GitHub</span>
                  </a>
                  {(project as any).figmaUrl && (
                    <a
                      href={(project as any).figmaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-purple-600 transition-colors duration-200"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8.853 18.604c-1.836 0-3.327-1.505-3.327-3.341 0-1.836 1.491-3.327 3.327-3.327h1.988v-3.336H8.853c-1.836 0-3.327-1.505-3.327-3.341C5.526 3.505 7.017 2 8.853 2h6.308c1.836 0 3.327 1.505 3.327 3.341 0 1.836-1.491 3.327-3.327 3.327h-1.988v3.336h1.988c1.836 0 3.327 1.505 3.327 3.341 0 1.836-1.491 3.341-3.327 3.341h-6.308zm0-10.682h6.308c.745 0 1.339-.593 1.339-1.339 0-.745-.594-1.339-1.339-1.339H8.853c-.745 0-1.339.593-1.339 1.339 0 .745.594 1.339 1.339 1.339zm6.308 8.341H8.853c-.745 0-1.339-.593-1.339-1.339 0-.745.594-1.339 1.339-1.339h6.308c.745 0 1.339.593 1.339 1.339 0 .745-.594 1.339-1.339 1.339z"/>
                      </svg>
                      <span>View on Figma</span>
                    </a>
                  )}
                  {(project as any).devpostUrl && (
                    <a
                      href={(project as any).devpostUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200"
                    >
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                        D
                      </span>
                      <span>View on Devpost</span>
                    </a>
                  )}
                </div>
              </div>
            </AnimatedContent>
            ))}
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left Side - Text and Social Icons */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Let's work together
              </h2>
              <p className="text-gray-700 leading-relaxed mb-8">
                Have a project in mind? I'd love to hear from you. Send me a message and I'll respond as soon as possible.
              </p>
              
              {/* LinkedIn Icon */}
              <div className="flex items-center gap-4">
                <a
                  href="https://www.linkedin.com/in/yourprofile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-900 hover:text-[#4682B4] transition-colors duration-200"
                  aria-label="LinkedIn"
                >
                  <svg 
                    className="w-6 h-6" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const formData = new FormData(form);
                  const name = formData.get('name') as string;
                  const email = formData.get('email') as string;
                  const message = formData.get('message') as string;

                  const submitButton = form.querySelector('button[type="submit"]') as HTMLButtonElement;
                  const originalText = submitButton.textContent;
                  submitButton.disabled = true;
                  submitButton.textContent = 'Sending...';

                  try {
                    const response = await fetch('/api/contact', {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                      },
                      body: JSON.stringify({ name, email, message }),
                    });

                    if (response.ok) {
                      alert('Thank you! Your message has been sent.');
                      form.reset();
                    } else {
                      throw new Error('Failed to send email');
                    }
                  } catch (error) {
                    alert('Sorry, there was an error sending your message. Please try again or email directly at yumikoaudreytanido@gmail.com');
                    console.error('Error:', error);
                  } finally {
                    submitButton.disabled = false;
                    submitButton.textContent = originalText || 'Submit';
                  }
                }}
                className="space-y-4"
              >
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    required
                    className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4682B4] focus:border-transparent transition-all duration-200"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                    className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4682B4] focus:border-transparent transition-all duration-200"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    placeholder="Type your message here"
                    rows={6}
                    required
                    className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4682B4] focus:border-transparent transition-all duration-200 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors duration-200 font-medium"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Project Modals */}
      <AnimatePresence>
        {openModal && (() => {
          const project = projects.find(p => p.id === openModal);
          if (!project) return null;
          
          return (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
                onClick={() => setOpenModal(null)}
              />
              
              {/* Modal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                  {/* Modal Header */}
                  <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
                    <h2 className="text-2xl font-bold text-gray-900">{project.title}</h2>
                    <button
                      onClick={() => setOpenModal(null)}
                      className="text-gray-500 hover:text-gray-900 transition-colors duration-200"
                      aria-label="Close modal"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
      </div>
                  
                  {/* Modal Content */}
                  <div className="p-6">
                    {project.image && (
                      <div className="mb-6">
                        <Image
                          src={project.image}
                          alt={project.title}
                          width={800}
                          height={600}
                          className="w-full h-auto rounded-lg"
                          unoptimized={project.image.endsWith('.GIF')}
                        />
                      </div>
                    )}
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                        <p className="text-gray-700 leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Technologies</h3>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span key={tech} className="px-3 py-1 bg-[#ed7f9e]/10 text-[#ed7f9e] rounded-full text-sm font-medium">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="pt-4 flex flex-wrap gap-3">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors duration-200"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                          </svg>
                          <span>View on GitHub</span>
                        </a>
                        {(project as any).figmaUrl && (
                          <a
                            href={(project as any).figmaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200"
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M8.853 18.604c-1.836 0-3.327-1.505-3.327-3.341 0-1.836 1.491-3.327 3.327-3.327h1.988v-3.336H8.853c-1.836 0-3.327-1.505-3.327-3.341C5.526 3.505 7.017 2 8.853 2h6.308c1.836 0 3.327 1.505 3.327 3.341 0 1.836-1.491 3.327-3.327 3.327h-1.988v3.336h1.988c1.836 0 3.327 1.505 3.327 3.341 0 1.836-1.491 3.341-3.327 3.341h-6.308zm0-10.682h6.308c.745 0 1.339-.593 1.339-1.339 0-.745-.594-1.339-1.339-1.339H8.853c-.745 0-1.339.593-1.339 1.339 0 .745.594 1.339 1.339 1.339zm6.308 8.341H8.853c-.745 0-1.339-.593-1.339-1.339 0-.745.594-1.339 1.339-1.339h6.308c.745 0 1.339.593 1.339 1.339 0 .745-.594 1.339-1.339 1.339z"/>
                            </svg>
                            <span>View on Figma</span>
                          </a>
                        )}
                        {(project as any).devpostUrl && (
                          <a
                            href={(project as any).devpostUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                          >
                            <span className="w-5 h-5 rounded-full bg-white text-blue-600 flex items-center justify-center text-xs font-bold">
                              D
                            </span>
                            <span>View on Devpost</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
      </div>
              </motion.div>
            </>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
