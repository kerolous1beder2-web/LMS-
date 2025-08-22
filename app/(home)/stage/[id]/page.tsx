'use client'
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';


import {  use , useEffect } from 'react';

import {CourseCard} from '@/public/ui/Course-ui/CourseCard'; 
import OnCreateCourse from '@/public/ui/utility-ui/Course_Admin_Ui/OnCreateCourse';
import { useSelector } from 'react-redux';
import {RootState, AppDispatch} from '@/redux/store'; 
import { useDispatch } from 'react-redux';
import { getCourses } from '@/redux/slices/course'; 





export default  function Page ({ params }: { params: Promise<{id: string}> }) { 
    const unwrappedParams = use(params);
    const { id } = unwrappedParams; 
      
    const allowedIds = ['1', '2', '3'];

  if (!allowedIds.includes(id)) {
    notFound(); // يرمي 404
  }
  const stageMap = new Map([
    ['1', 'الصف الاول الثانوي'],
    ['2', 'الصف الثاني الثانوي'],
    ['3', 'الصف الثالث الثانوي'],
  ]);

  const dispatch = useDispatch<AppDispatch>(); 
  useEffect(() => { 
    dispatch(getCourses(id)); 
  },[])

  const courses = useSelector((state:RootState) => state.courseReducer.courses); 
  
  const secondaryName = stageMap.get(id)
    return ( 
    
        <section id='stage' className='min-h-screen dark:bg-primary bg-secondary' dir='rtl'>
         
            <article className='container mx-auto dark:text-secondary    '>
           <div className="stages-headline  group container"  >
                
            <h1 className=' max-md:text-2xl text-6xl dark:text-secondary text-primary font-[800]'>{secondaryName}</h1>
            <div className='flex flex-col gap-2 mt-5 *:transition-all *:duration-400'>
              <div className='dark:bg-primary-light bg-gray-300 h-1 w-70 rounded-full group-hover:w-30 group-hover:-translate-x-72'></div>
              <div className='dark:bg-primary-light bg-gray-300 h-1 w-30 rounded-full group-hover:w-80 group-hover:-translate-x-10'></div>
            </div>
        </div>



            <div className='cards-container  py-10 rounded-lg pb-15 '>
             <OnCreateCourse id={id} />
        {courses.map((course) => { 
          return ( 
            <CourseCard stageId={id} id={course._id} title={course.title} price={course.price} imgURL={course.image} info={course.info} start={course.createdAt} 
            end={course.updatedAt} 
            key={course._id}
            /> 

          )
        })}
        







            </div>
               
            
                
            </article>

        
        
         </section>
    )
}



















                //  <div className='.stage-card w-[50%] px-3 rounded-lg  shadow-2xl' >

                //     <Image src={thumbnail} alt={''}  className='rounded-lg aspect-video w-full object-cover'/> 
                //     <div className='flex flex-col gap-2  rounded-lg p-2 dark:text-secondary text-primary '> 
                //         <h3 className='title font-bold text-xl mt-3 '>كورس الشهر الاول 2026</h3>
                //         <div className="bg-primary-green text-sm tag w-fit py-1 px-[12px]  rounded-md font-bold   text-secondary  ">كورس مجاني</div>
                //         <p className='description  text-primary dark:text-secondary opacity-50 text-sm'>الكورس التأسيسي للرياضيات سنتحدث عن العزوم و البكرات و الديناميكا و كل الجزء الملغي في المنهج انشاء الله</p>
                //           <div className='text-white flex flex-col gap-1 py-5 text-center *:py-[12px] *:px-[15px] *:rounded-lg text-sm *:duration-400 *:transition-all'>
                                        
                //                 <Link href="/login" className='bg-primary-red hover:bg-transparent  border-[2px] border-transparent hover:text-primary-red-100 hover:border-primary-red  hover:scale-x-101'
                //                 >
                //                     <span>الدخول الى الكورس !</span>
                                
                //                 </Link>

                //                       <Link href="/signup" className='items-center border-[2px] border-primary-yellow  hover:bg-primary-yellow  text-primary-yellow hover:text-secondary hover:scale-x-101 '> 
                //                         <span> الاشتراك في الكورس !   </span>  
                //                         </Link>
                //             </div>
                //     </div>
     



     
                // </div>
                
