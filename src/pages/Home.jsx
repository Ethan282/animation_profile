import React, { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ParticlesBg from '../components/ParticlesBg';
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { label } from 'framer-motion/client';
import avator from '../assets/avtor.png'
//import { href } from 'react-router-dom';

const socials = [
  { Icon: FaLinkedin, label: 'Linkedin', href: "https://www.linkedin.com/in/tufan-dutta-389938159/" },
  { Icon: FaGithub, label: 'GitHub', href: "https://github.com/Ethan282" },

]

const Home = () => {

  const roles = useMemo(() => ['Frontend Developer', 'Softwar Developer', 'Angular Developer', 'React Developer'], []);
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];
    const timeOut = setTimeout(() => {
      if (!deleting && subIndex < current.length) setSubIndex(v => v + 1);
      else if (!deleting && subIndex === current.length) setTimeout(() => setDeleting(true), 1200);
      else if (deleting && subIndex > 0) setSubIndex(v => v - 1);
      else if (deleting && subIndex === 0) {
        setDeleting(false);
        setIndex(p => (p + 1) % roles.length)
      }
    }, deleting ? 40 : 60);

    return () => clearTimeout(timeOut)

  }, [subIndex, index, deleting, roles])

  return (
    <section className='w-full h-screen relative bg-black overflow-hidden' id='home'>
      <ParticlesBg />
      <div className=' absolute inset-0'>

        <div className=' absolute -top-32 -left-32 
        w-[70vw] sm:w-[50vw] md:w-[40vw] 
        h-[70vw] sm:h-[50vw] md:h-[40vw]  max-w-125 max-h-125 rounded-full 
        bg-linear-to-r from-[#302b63] via-[#037f41] to-[#1cd8d2]
        opacity-30 sm:opacity-20 md:opacity-10 
        blur-[100px] sm:blu-[130px] md:blur-[150px] 
        animate-pulse '></div>
        <div className=' absolute bottom-0 right-0
        w-[70vw] sm:w-[50vw] md:w-[40vw] 
        h-[70vw] sm:h-[50vw] md:h-[40vw]  max-w-125 max-h-125 rounded-full 
        bg-linear-to-r from-[#302b63] via-[#037f41] to-[#1cd8d2]
        opacity-30 sm:opacity-20 md:opacity-10 
        blur-[100px] sm:blu-[130px] md:blur-[150px] 
        animate-pulse  delay-500'></div>

      </div>

      <div className=' relative z-10 h-full w-full max-w-7xl 
      mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 '>
        <div className='flex flex-col  justify-center h-full text-center lg:text-left relative'>
          <div className=' w-full lg:pr-24 mx-auto max-w-3xl '>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className=' pt-10 mb-3 text-xl sm:text-2xl md:text-3xl font-semibold lg:text-4xl text-white tracking-wide min-h-[1.6em] '>
              <span>
                {roles[index].substring(0, subIndex)}
              </span>
              <span className=' inline-block w-0.5 bg-white animate-pulse align-middle h-[1em] ' >  </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text
                   bg-linear-to-r  from-[#1cd8d2] via-[#00bf8f] to-[#302b63] drop-shadow-lg ' >
              Hello I'm
              <br />
              <span className=' text-white font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl lg:whitespace-nowrap '>
                Tufan Dutta
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className=' mt-6 text-base sm:text-lg md:text-xl  text-gray-300 mx-auto lg:mx-0'>
              I am a skilled Frontend developer with [5years +] of experience in building dynamic web applications. Proficient in Angular frameworks & React.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className=' mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6   '>
              <a href='#project' className='px-6 py-3 rounded-full font-medium text-lg 
              bg-linear-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] shadow-lg hover:scale-105 transition-all ' >View My Work</a>

              <a href='/tufan_resume.pdf'
                download
                className='px-6 py-3 rounded-full font-medium text-lg  text-black bg-white hover:bg-gray-200 shadow-lg hover:scale-105 transition-all '
              >My Resume</a>

            </motion.div>

            <div className='mt-10 flex gap-5 text-2xl md:text-3xl justify-center lg:justify-start'>
              {socials.map(({ Icon, label, href }) => (
                <a href={href}
                  key={label} target='_blank' rel='noopener noreferrer' className=' hover:scale-105 text-gray-300'>
                  <Icon /> </a>
              ))
              }

            </div>
          </div>

        </div>

        <div
        className=' absolute hidden lg:block top-1/2 -translate-y-1/2  pointer-events-none '
        style={{
          right:"1px",
          width:"min(22vw, 410px)",
          height:"min(40vw,760px)",
          borderRadius:"50%",
          filter: "blur(38px)",
          opacity:0.32,
          background:"conic-gradient( from 0deg, #1cd8d2 , #00bf8f , #302b63 , #1cd8d2)"

        }}
        />

        <div className=' relative hidden lg:block ' >
          <motion.img
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            src={avator} alt="" className=' absolute top-1/2 -translate-y-1/2  object-center select-none pointer-events-none   min-w-[(45vw, 780px)] max-h-[90vh] ' />

        </div>


      </div>
    </section>
  )
}

export default Home