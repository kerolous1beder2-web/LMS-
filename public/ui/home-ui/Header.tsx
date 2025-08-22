'use client';
import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { FaSun } from 'react-icons/fa6';
import { IoMoon } from 'react-icons/io5';
import clsx from 'clsx';
import gsap from 'gsap';
import { Almarai } from 'next/font/google'
import { GiDeerHead } from "react-icons/gi";
import { SiJohndeere } from "react-icons/si";
import { useDispatch, useSelector } from 'react-redux';
import { login, logout } from '@/redux/slices/auth'; 
const carioFont = Almarai({
  subsets: ["arabic"],
  weight: '400'
})
export const Header = () => {
  const dispatch = useDispatch(); 
  const [dark, setDark] = useState<string | null>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  const handleDarkMode = () => {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');

    // Animate out
    if (iconRef.current) {
gsap.to(iconRef.current, {
  opacity: 0,
  scale: 0.3,
  duration: 0.05,
  ease: 'power2.in',
  onComplete: () => {
    // Switch theme
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    setDark(newTheme);
    localStorage.setItem('theme', newTheme);

    // Animate in
    gsap.fromTo(
      iconRef.current,
      { opacity: 0, scale: 0.5 },
      { opacity: 1, scale: 1, duration: 0.1, ease: 'power2.out' }
    );
  },
});

    }
  };

  useEffect(() => {
    dispatch(login()); 
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      setDark('dark');
    } else {
      setDark('light');
    }
  }, []);
  const token = useSelector(state => state.authReducer.userData.token); 
  console.log(token); 

  return (
    <header className=' transition-all fixed top-0 z-99 w-full   '>
      <div className={`container h-[80px] mx-auto    flex justify-between items-center ${carioFont.className}`}>

        <div
          className="toggleDrak bg-primary-gray text-xl  text-secondary p-[8px] rounded-full cursor-pointer border-1 border-transparent   transition-all hover:border-gray-200"
          onClick={handleDarkMode}
        >
          <div ref={iconRef}>
            {dark !== 'dark' ? <IoMoon /> : <FaSun />}
          </div>
        </div>

          <nav className="flex gap-5  text-secondary *:py-[8px] *:px-[15px] *:rounded-xl text-sm *:duration-400 *:transition-all  ">
          
            {token ? 
            
              (

                
          <Link onClick={() => dispatch(logout())} href="/login" className='flex w-fit gap-1 bg-primary-red hover:bg-transparent  border-[2px] border-transparent hover:text-primary-red-100 hover:border-primary-red  hover:scale-x-105'
          >
            <span>تسجيل الخروج</span>
          <GiDeerHead  className='text-primary-red-200 text-2xl '/>
          </Link>

              ) 
            :
            (
          
          <Link href="/login" className='flex w-fit gap-1 bg-primary-red hover:bg-transparent  border-[2px] border-transparent hover:text-primary-red-100 hover:border-primary-red  hover:scale-x-105'
          >
            <span>تسجيل غزال</span>
          <GiDeerHead  className='text-primary-red-200 text-2xl '/>
          </Link>

            ) 
            }
          
      

            {
              !token && ( <Link href="/signup" className='flex w-fit gap-1 items-center border-[2px] border-primary-yellow  hover:bg-primary-yellow  text-primary-yellow hover:text-secondary hover:scale-x-105 '> 
          <span> انشئ غزال جديد  </span>  
          <SiJohndeere className=' text-2xl ' />
          </Link>)
            }
         
        </nav>
      </div>
    </header>
  );
};




