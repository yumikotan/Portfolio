'use client';

// import { useEffect, useState } from 'react';
// import Image from 'next/image';
// import { motion } from 'framer-motion';

// const logoAssets = [
//   'braincat.png',
//   'c++.png',
//   'cloud.png',
//   'codejuice.png',
//   'codingcat.png',
//   'css.png',
//   'frame.png',
//   'helloworld.png',
//   'html.png',
//   'js.webp',
//   'python.png',
//   'react.png',
//   'wifi.png',
// ];

// // Calculate positions in a circle around the center
// const getBurstPosition = (index: number, total: number, radius: number) => {
//   // Calculate angle evenly distributed around the circle
//   const angle = (index / total) * 2 * Math.PI;
  
//   // Circular position
//   const x = Math.cos(angle) * radius;
//   const y = Math.sin(angle) * radius;
  
//   return { x, y, angle };
// };

export default function About() {
  // const [isVisible, setIsVisible] = useState(false);

  // useEffect(() => {
  //   // Trigger animation on mount
  //   setIsVisible(true);
  // }, []);

  // const radius = 300; // Radius of the circle

  return null;
  // return (
  //   <section id="about" className="relative min-h-screen bg-sky-50 py-32 px-4 overflow-hidden">
  //     <div className="container mx-auto">
  //       <div className="flex flex-col items-center justify-center min-h-[80vh] relative">
  //         {/* Container for center logo and bursting logos - all centered together */}
  //         <div className="relative w-full h-full min-h-[900px] md:min-h-[1000px] flex items-center justify-center">
  //           {/* Center Logo */}
  //           <motion.div
  //             initial={{ scale: 0, opacity: 0 }}
  //             animate={{ scale: 1, opacity: 1 }}
  //             transition={{ 
  //               duration: 0.8,
  //               ease: [0.34, 1.56, 0.64, 1]
  //             }}
  //             className="relative z-20 w-48 h-48 md:w-64 md:h-64"
  //           >
  //             <Image
  //               src="/assets/logoasset/middlelogo.png"
  //               alt="Center Logo"
  //               fill
  //               className="object-contain drop-shadow-2xl"
  //               priority
  //             />
  //           </motion.div>

  //           {/* Bursting Logos - all positioned relative to center */}
  //           {logoAssets.map((logo, index) => {
  //             const position = getBurstPosition(index, logoAssets.length, radius);
  //             const randomRotation = Math.random() * 360 - 180;
              
  //             return (
  //               <motion.div
  //                 key={logo}
  //                 initial={{ 
  //                   x: 0, 
  //                   y: 0, 
  //                   scale: 0, 
  //                   opacity: 0,
  //                   rotate: 0
  //                 }}
  //                 animate={isVisible ? {
  //                   x: position.x,
  //                   y: position.y,
  //                   scale: [0, 1.3, 1],
  //                   opacity: [0, 0.8, 1],
  //                   rotate: [0, randomRotation, 0]
  //                 } : {}}
  //                 transition={{
  //                   x: {
  //                     duration: 1.2,
  //                     delay: 0.8 + index * 0.04,
  //                     ease: [0.25, 0.46, 0.45, 0.94],
  //                   },
  //                   y: {
  //                     duration: 1.2,
  //                     delay: 0.8 + index * 0.04,
  //                     ease: [0.25, 0.46, 0.45, 0.94],
  //                   },
  //                   scale: {
  //                     times: [0, 0.6, 1],
  //                     duration: 1.2,
  //                     delay: 0.8 + index * 0.04,
  //                     ease: [0.34, 1.56, 0.64, 1],
  //                   },
  //                   opacity: {
  //                     times: [0, 0.5, 1],
  //                     duration: 1.2,
  //                     delay: 0.8 + index * 0.04,
  //                   },
  //                   rotate: {
  //                     times: [0, 0.5, 1],
  //                     duration: 1.2,
  //                     delay: 0.8 + index * 0.04,
  //                     ease: "easeInOut",
  //                   }
  //                 }}
  //                 className="absolute w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28"
  //                 style={{
  //                   left: '50%',
  //                   top: '50%',
  //                   transformOrigin: 'center center',
  //                 }}
  //               >
  //                 <Image
  //                   src={`/assets/logoasset/${logo}`}
  //                   alt={logo.replace(/\.(png|webp)$/, '')}
  //                   fill
  //                   className="object-contain drop-shadow-xl"
  //                 />
  //               </motion.div>
  //             );
  //           })}
  //         </div>

  //         {/* About Text */}
  //         <motion.div
  //           initial={{ opacity: 0, y: 30 }}
  //           animate={{ opacity: 1, y: 0 }}
  //           transition={{ delay: 1.5, duration: 0.8 }}
  //           className="mt-32 text-center max-w-3xl z-10"
  //         >
  //           <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
  //             About Me
  //           </h2>
  //           <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
  //             I'm a passionate Full Stack Developer with expertise in modern web technologies. 
  //             My journey in software development has equipped me with a diverse skill set spanning 
  //             from frontend frameworks to backend systems, allowing me to build comprehensive 
  //             solutions that deliver exceptional user experiences.
  //           </p>
  //         </motion.div>
  //       </div>
  //     </div>
  //   </section>
  // );
}
