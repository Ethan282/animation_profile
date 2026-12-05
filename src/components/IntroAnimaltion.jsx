import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useMemo, useState } from 'react'

function IntroAnimaltion({ onFinish }) {

    const greetings = useMemo(() => [
        "Hello",        // English
        "নমস্কার",       // Bengali
        "नमस्ते",        // Hindi
        "નમસ્તે",        // Gujarati
        "નમસ્કાર",      // Gujarati (formal)
        "ਨਮਸਤੇ",        // Punjabi
        "नमस्कार",       // Marathi
        "ନମସ୍କାର",      // Odia
        "నమస్కారం",      // Telugu
        "ನಮಸ್ಕಾರ",       // Kannada
        "നമസ്കാരം",      // Malayalam
        "வணக்கம்",       // Tamil
        "નમસ્કાર",      // Konkani
        "જય જોહાર",     // Santali
        "ꯈꯨꯔꯨꯝꯖꯔꯤ",    // Manipuri (Meitei)
        "Khublei",      // Khasi
        "Kumno",        // Garo
        "Johar",        // Ho/Mundari
        "Adaab",        // Urdu
        "Tashi Delek",  // Bhutia
        "Julley",       // Ladakhi
        "Ram Ram",      // Rajasthani
        "Juley",        // Dogri/Ladakh region
        "Namaskar"      // Sanskrit
    ]);

    const [index, setIndex] = useState(0);
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        if (index < greetings.length - 1){
            const id = setInterval(() => {
                setIndex((i)=>i+1)
                
            },250);
            return ()=>clearInterval(id)
        }
        else{
            const t = setTimeout(() => {
                setVisible(false)
                
            }, 300);
            return () => clearTimeout(t)
        }
     }, [index, greetings.length])
    return (

        <AnimatePresence onExitComplete={onFinish}>
            {visible && (
                <motion.div
                initial={{y:0}}
                exit={{y:'-100%'}}
                transition={{duration:1.05,
                    ease:[0.22,1,0.36,1],
                }}

                className=' fixed inset-0 z-9999  flex items-center justify-center bg-black  text-white overflow-hidden'
                >

                    <motion.h1 
                    initial={{opacity:0, y:20}}
                    animate = {{opacity:1, y:0}}
                    exit={{opacity:0, y:-20}}
                    transition={{duration:0.12}}
                     key={index}
                     className=' text-5xl md:text-7xl lg:text-8xl font-bold '
                    >
                        {greetings[index]}
                    </motion.h1>

                </motion.div>
            )}

        </AnimatePresence>
    )
}

export default IntroAnimaltion