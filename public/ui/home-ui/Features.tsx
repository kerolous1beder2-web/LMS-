'use client'
import React, {  useEffect } from 'react'
import { Almarai } from 'next/font/google';
  const carioFont = Almarai({
  subsets: ["arabic"],
  weight: ['400','300','700','800']

});
import { ScrollTrigger } from 'gsap/all';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
// import { useState } from 'react';
import {useRef} from 'react'; 
import Lottie from "lottie-react";
import feature1 from '@/public/f1.json'
import fire from'@/public/fire.json'; 
import love from '@/public/love2.json'; 
import celibration from '@/public/celibration.json'; 
export const Features = () => {
  
  const lottie1 = useRef(null);
  const lottie2 = useRef(null); 
  const lottie3 = useRef(null); 
  const lottie4 = useRef(null); 
  // const [position, setPosition] = useState({ top: 0, left: 0 });
  useEffect(() => {
    let ch1 : boolean = false;  
    let ch2 : boolean = false;  
    let ch3 : boolean = false; 
    let ch4 : boolean = false; 
const handleScroll = () => {

    if(!ch1) { 
      if(changeLottieStartTime(lottie1)) { 
        ch1 = true; 
        ch4 = false;  
        ch3 = false; 
        ch2 = false; 
      }
    }
    if(!ch2) { 
      if(changeLottieStartTime(lottie2)) { 
        ch2 = true; 
        ch1 = false;
        ch4 = false;  
        ch3 = false; 
      }
    }
    if(!ch3) { 
      if(changeLottieStartTime(lottie3)) { 
        ch3 = true; 
        ch2 = false; 
        ch1 = false; 
        ch4 = false; 
      }
    }
    if(!ch4) { 
      if(changeLottieStartTime(lottie4)) { 
        ch4 = true; 
        ch3 = false; 
        ch2 = false; 
        ch1 = false; 
      }
    }
    
};
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const changeLottieStartTime = (lottie : any) => { 
    const element1: HTMLElement | null = lottie?.current?.animationContainerRef?.current;
    const styleString: string | null | undefined = element1?.parentElement?.parentElement?.getAttribute('style');

    const match: RegExpMatchArray | null | undefined = styleString?.match(/translate3d\(([^)]+)\)/);
    if(!match) return false; 
    
    const values = match[1].split(',').map(v => v.trim());
    const yValue = parseFloat(values[1]);
    if (yValue > 0) {
      console.log(yValue)
      lottie.current.goToAndPlay(200, false); 
      return true; 
    } 
}

    window.addEventListener('scroll', handleScroll) 

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useGSAP(() => {      

    gsap.fromTo('.tag-line .first', { 
      right: -100, 
      opacity: 0, 
      
    }, { 
      right: 100, 
      opacity: 1, 
      duration: 1, 
      ease: 'circ.inOut',
      scrollTrigger: { 
        trigger: '#features', 
        start: 'top 100%', 
        end: 'bottom top', 
        scrub: .5, 
        
      }
    })


        gsap.fromTo('.tag-line .second', { 
      left: -100, 
      opacity: 0, 
      
    }, { 
      left: 100, 
      opacity: 1, 
      duration: 1, 
      ease: 'circ.inOut',
      scrollTrigger: { 
        trigger: '#features', 
        start: 'top 100%', 
        end: 'bottom top', 
        scrub: .5, 
        
      }
    })

        gsap.fromTo('.feature-content', { 
          y: 368, 
        }, { 
            y: -92, 
            ease: 'circ.out', 
            duration: 2, 
            stagger: 3,
            scrollTrigger: { 
            trigger: '#features', 
            start: 'top top', 
            end: 'bottom  top',
            scrub: 1, 
            pin: true, 
            
          }, 
        })
           


  },[])
  return (
    <section id='features'className={`flex justify-center items-center ${carioFont.className} dark:bg-primary h-screen py-25 overflow-hidden relative`}> 
        <div className=' absolute inset-0 tag-line dark:text-secondary  text-9xl  *:absolute *:font-[900] *:opacity-50'>
          <div className='first pt-25'>مميزات</div>
          <div className='second left-0  bottom-0 pb-25'>المنصة</div>
        </div>       

        <div className='w-full h-[184px] relative overflow-hidden'>
            <div data-count={'l1'} className=' l1 z-1 flex pt-[184px] justify-center dark:bg-primary bg-secondary overflow-hidden feature-content h-[368px] w-full abs-center'>
                  <div className=" sticker gap-2 text-primary dark:text-secondary max-sm:text-3xl text-5xl flex justify-between items-center pr-7 p-2 bg-[#fc8516] rounded-full">
                  <Lottie data-count={'l1'}lottieRef={lottie1} animationData={fire} className=' lottie w-30 -translate-y-5 flex' />
                  <p>محاضرات مجانية</p>
                  </div> 
            </div> 


            <div data-count={'l2'}className='l2 z-2 flex pt-[184px]  justify-center dark:bg-primary bg-secondary overflow-hidden feature-content h-[368px] w-full abs-center'>
                  <div className=" sticker gap-2 text-primary dark:text-secondary max-sm:text-3xl text-5xl flex justify-between items-center pr-7 p-2 bg-primary-yellow rounded-full">
                  <Lottie data-count={'l2'}lottieRef={lottie2} animationData={feature1} className='l2 lottie w-42 flex' />
                  <p>ملازم شرح وحل</p>
                  </div> 
            </div> 
            <div data-count={'l3'}className='l3 z-3 flex pt-[184px] justify-center dark:bg-primary bg-secondary overflow-hidden feature-content h-[368px] w-full abs-center'>
                  <div className=" sticker gap-2 text-primary dark:text-secondary max-sm:text-3xl text-5xl flex justify-between items-center pr-7 p-2 bg-primary-green rounded-full">
                  <Lottie data-count={'l3'}lottieRef={lottie3} animationData={celibration} className='l3 lottie w-42 flex' />
                  <p>امتحانات و شوامل</p>
                  </div> 
            </div>  
            <div data-count={'l4'}className='l4 z-3 flex pt-[184px] justify-center dark:bg-primary bg-secondary overflow-hidden feature-content h-[368px] w-full abs-center'>
                  <div className=" sticker gap-2 text-primary dark:text-secondary max-sm:text-3xl text-5xl flex justify-between items-center pr-7 p-2 bg-primary-red rounded-full">
                  <Lottie data-count={'l4'}lottieRef={lottie4} animationData={love} className='l4 lottie w-35 flex rounded-full' />
                  <p>شرح سنتر</p>
                  </div> 
            </div>  
        

        </div>

    </section>
  )
}

