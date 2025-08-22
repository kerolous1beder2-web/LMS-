    'use client'
    import React from 'react'

  import { Almarai } from 'next/font/google';
import { MdMenuBook } from "react-icons/md";
import gsap from 'gsap'; 
import { useGSAP } from '@gsap/react';
import {SplitText} from 'gsap/SplitText'; 
import { ScrollTrigger } from 'gsap/all';
  const carioFont = Almarai({
  subsets: ["arabic"],

  weight: ['400','300','700','800']

});
    export  function Hero() {

      gsap.registerPlugin(SplitText); 
      gsap.registerPlugin(ScrollTrigger); 
     useGSAP(() => {
      const tl = gsap.timeline(); 
      const split = new SplitText('.hero-info', {
          type: 'words',
        });
          tl.from('.inside-overlay', { 
            delay: .4, 
              
              opacity: 0, 
              ease: 'back.inOut',
              duration: .4, 
          }) 

          tl.from('.hero-head *', { 
          opacity: 0, 
          y: '50px', 
          stagger: .2, 
          duration: .4, 
          ease: 'circ.out', 
        })
        tl.from(split.words, { 
            opacity: 0,
            y: 50,
            stagger: 0.05,
            duration: 0.8,
            ease: 'back.inOut',
                 
        })
        tl.from( '.hero-courses', { 
          opacity: 0, 
          duration: .2, 
          ease: 'back.inOut'
        })
        gsap.to('.hero-content', { 
          y: 100, 
          opacity: .5, 
          duration: 1, 
          padding: '25px', 
          scrollTrigger: { 
            trigger: '.hero-sec', 
            start: 'top top', 
            end: 'bottom 50%', 
            scrub: .5, 
            
            
          }
        })



        const tl2 = gsap.timeline(); 
    tl2.from('.hero-background', { 
      scale: 2, 
      duration: 1, 
      ease: 'circ.out', 
    })
    tl2.fromTo('.hero-background',
      {
          backgroundPosition: 120, 
      },  { 
      backgroundPositionY: -150, 
      scale: 1, 
      duration: 1, 
        ease: 'circ.out', 
        scrollTrigger: { 
          trigger: '.hero-sec', 
        start: 'top top', 
        end: 'bottom 50%', 
        scrub: 1, 
      }
    })



        },[]);
        

      return (

        <section className='hero-sec relative  h-screen overflow-hidden bg-secondary dark:bg-primary'>

      <div className="hero-background background2 absolute inset-0 bg-white z-1 scale-150"></div>
          

        <div className={`${carioFont.className} relative   mx-auto z-5 flex items-center justify-center h-full `}>
            






            <div className=' hero-content relative col text-center text-secondary  leading-[1.7]  basis-[100%] p-8 z-8'>

              <div className="inside-overlay overlay bg-primary-green inset-0 absolute w-full opacity-50 -z-2 "></div>



                <p className=' hero-head justify-center flex items-center flex-row-reverse gap-[2px] text-5xl   text-secondary'> 
                    <span>ا </span>
                <span className='text-primary-red'>/</span> 
                <span className='flex-row-reverse gap-2 flex *:block text-7xl font-bold w-fit-content translate-y-[-10px] '>
                <span className='text-primary-yellow'>ناجي</span> 
                <span>نصر </span> 
                </span>
                </p>  



                <p dir='rtl' className='text-xl text-center mt-10 hero-info'>
                    <span> مستر </span>
                    
                    <span className='text-primary-yellow text-4xl'>ناجي نصر</span> 
                    <span> نزل مهمة انقاذ الغزال بتاعه 
                   </span>
                   <br />
                    <span className='mt-[15px]'>
                      يا ترى فينك يا  <span className='text-primary-red text-4xl'> غزال</span>
                    </span>
                  
                </p>  
                <p className='hero-courses text-lg mt-15 flex gap-[12px] justify-center items-center'>
                    <a href="#course" className='flex items-center gap-2 bg-primary-yellow px-[12px] py-[6px] rounded-lg border-[2px] border-primary-yellow hover:bg-transparent hover:text-primary-yellow hover:scale-x-105 duration-400 transition-all ease'> 
                      الكورسات
                      <MdMenuBook className='text-xl text-primary-yellow-dark' />
                     </a>
                     ابدأ رحلتك دلوقتي  
                </p>
            </div>
        </div>
        </section> 
      )
    }
    