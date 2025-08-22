'use client'

import React from 'react'
import gsap from 'gsap'; 
import { useGSAP } from '@gsap/react';
import { StageCard } from './StageCard';



import deer3 from '@/public/deer3_enhanced.json'; 
import deer2 from '@/public/deer2_enhanced.json'; 
import deer1 from '@/public/deer1_enhanced .json'; 

import { useEffect , useRef, RefObject} from 'react'


import { Almarai } from 'next/font/google';


import Lottie from 'lottie-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation';

  const carioFont = Almarai({
  subsets: ["arabic"],
  weight: ['400','300','700','800']

});

type LottieControl = {
  play: () => void;
  stop: () => void;
  pause: () => void;
  setSpeed: (speed: number) => void;
  goToAndStop: (value: number, isFrame?: boolean) => void;
  goToAndPlay: (value: number, isFrame?: boolean) => void;
  setDirection: (value: number) => void; 
};




export const Levels = () => {


    
const d1 = useRef<LottieControl | null>(null);
const d2 = useRef<LottieControl | null>(null);
const d3 = useRef<LottieControl | null>(null);
const lottieMap: Record<string, RefObject<LottieControl | null>> = {
  d1,
  d2,
  d3,
};
const containerRef = useRef(null); 

const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>): void => {
  const name = e.currentTarget.getAttribute('data-name');
  const lottieRef = name ? lottieMap[name] : null;

  if (lottieRef?.current) {
    lottieRef.current.setDirection(1);
    lottieRef.current.setSpeed(3);
    lottieRef.current.play();
  }
 
};





const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>): void => {
const target = e.target as HTMLElement;
const name = target.getAttribute('data-name');

const lottieRef = name ? lottieMap[name] : null;

if (lottieRef?.current) {
  lottieRef.current.goToAndPlay(100, true);
  lottieRef.current.setDirection(-1);
  lottieRef.current.play();
}
};



//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       const cards = containerRef.current?.querySelectorAll('.stage-card')
//       if (!cards || cards.length === 0) return
//         console.log('--cards is working ang gsap is starting')
//       gsap.from(cards, {
//         y: 150,
//         opacity: 0.5,
//         duration: 1,
//         stagger: 0.2,
//         ease: 'power3.out',
//         scrollTrigger: {
//           trigger: containerRef.current,
//           start: 'top 80%',
//           toggleActions: 'play none none none',
//         },
//       })
//     }, containerRef)

//     return () => ctx.revert()
//   }, [])





    useGSAP(() => {


          
  gsap.from('#levels .stages-headline', { 
    y: 50, 
    opacity: 0, 
    duration: .5, 

    ease: 'circ.out',
    scrollTrigger: { 
      trigger: '#levels', 
      start: 'top 50%', 
      end: 'bottom top',
      
    }


  });


        gsap.from('#levels .stage-card', { 
            
            y: 50, 
            opacity: 0, 
            duration: .3, 
            stagger: { 
                each: .1, 
                from: 'center'
            }, 
            scrollTrigger: { 
                trigger: '#levels', 
                start: 'top 20%',
               
            }
        })


        gsap.utils.toArray('#levels .stage-card').forEach((card) => { 
            let hover = gsap.fromTo(card, { 
                y: 0, 
                duration: .3, 
                ease: 'circ.out',
                paused: true // important!
            }, { 
                y: 15, 
                duration: .3, 
                ease: 'circ.out',
                paused: true // important!
            })
            card.addEventListener("mouseenter", () => hover.play());
            card.addEventListener("mouseleave", () => hover.reverse());
        })

    },[])





    
useEffect(() => {


    if(!d3.current || !d2.current || !d1.current) return; 
    d3.current.pause(); 
    d2.current.pause(); 
    d1.current.pause();




},[])

const router = useRouter(); 
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      if (hash === '#stages') {
        
    
          router.push('#levels')
      }
    }
  }, []);

  

  return (
    <section ref={containerRef} id='levels' dir='rtl' className={` ${carioFont.className} dark:bg-primary p-25 bg-secondary  `}>

        
        <div className="stages-headline  group container"  >
            <h1 className=' max-md:text-2xl text-6xl dark:text-secondary text-primary font-[800]'>المراحل الدراسية</h1>
            <div className='flex flex-col gap-2 mt-5 *:transition-all *:duration-400'>
              <div className='dark:bg-primary-light bg-gray-300 h-1 w-70 rounded-full group-hover:w-30 group-hover:-translate-x-72'></div>
              <div className='dark:bg-primary-light bg-gray-300 h-1 w-30 rounded-full group-hover:w-80 group-hover:-translate-x-10'></div>
            </div>
        </div>




              

        <article  className='stages-box relative  container   flex-wrap gap-x-5 *:basis[300px] px-10 py-5 flex justify-center   '>
        


          <StageCard dataName='d3' 
          href={'/stage/3'} 
          color= "bg-primary-red"
          initialCenteredWord={() => {}}
          centeredWord='التحدي'
          onMouseEnter={handleMouseEnter} onMouseLeave={ handleMouseLeave} 
          
          lottieRef={d3} 
          headline='تالتة ثانوي' animationData={deer3} paragraph='تحدي الثانوية كبير و علشان كدا مينفعش تمشي مشوارك لوحدك
' /> 




          <StageCard dataName='d2' 
          href={'/stage/2'} 
          centeredWord='العزيمة'
          color= "bg-primary-yellow"
          initialCenteredWord={() => {}}
          
          onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} 
          lottieRef={d2} 
          headline='تانية ثانوي' animationData={deer2} paragraph='اوعى تنسى دي من اهم السنين اللي بتشحذ نفسك فيها عشان الحلم ! 
' /> 


          <StageCard dataName='d1' 
          href={'/stage/1'} 
          centeredWord='البداية'
          color= "bg-primary-green"
          initialCenteredWord={() => {}}
          onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
          lottieRef={d1} 
          headline='اولى ثانوي' animationData={deer1} paragraph=' تأسيس نفسك في الرياضة بيصنع معاك الفارق بعدين 
' /> 



        </article> 

    </section>
  )
}



