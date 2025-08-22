import { MdDateRange, MdUpdate } from "react-icons/md";
import thumbnail from '@/public/thumbnail.png'; 
import OnUpdateCourse from '@/public/ui/utility-ui/Course_Admin_Ui/OnUpdateCourse';
import AdminDeletePanel from "../utility-ui/AdminDeletePanel";
import Image from 'next/image';
import Link from 'next/link';
type CourseProps = { 
  title: string 
  info: string 
  price: number 
  start: string 
  end: string
  imgURL: typeof Image
  id: string 
  stageId: string 
}



export function CourseCard ({title, info, price, start, end, imgURL, id, stageId}: CourseProps) { 
    
    const img = imgURL
      ? new URL(imgURL, 'http://localhost:3000').toString()
      : thumbnail;
  console.log(img); 
const startDate = formatArabicDate(start);
const endDate = formatArabicDate(end);
 
  return ( 
    
            <div className='group w-1/1'>
            <Image
              src={img}
              alt="asdf"
              layout="responsive"
              width={700} // aspect ratio base
              height={475} // aspect ratio base
              className="rounded-md"
              unoptimized
            />
            <div className='px-7'>

              
              <div className='  -translate-y-5
              card bg-[white] 
                group-hover:-translate-y-6 
                rounded-md w-full dark:bg-primary-light  shadow-2xl px-3 py-5  hover:shadow-lg group-hover:shadow-large transition-all duration-400 border border-white dark:border-slate-800'>
                  

                 
                  <div className="box flex gap-2 justify-between">
                    <div className="content">
                      <h3 className='font-bold text-xl pr-2'>{title}</h3>
                      <div className='mt-2 divider bg-gradient-to-l from-primary-red to-primary-red-100  w-full  h-[2px] rounded-xl'></div>
                      <p className='text-primary-hidden text-sm pt-2'>
                          {info} 
                      </p>
                    </div>
                    <nav className='flex flex-col w-max font-bold text-[12px] min-w-[150px] grow-1 text-center space-y-2 *:cursor-pointer *:transition-all duration-400'>
                      <Link href={`/course/${id}`} className='  hover:text-primary-yellow border-2 border-primary-yellow rounded-2xl p-[3px] py-[5px]'>الدخول الي الكورس</Link>
                      <Link href={`/payOptions`} className='text-secondary bg-primary-green hover:text-primary-green hover:bg-transparent  hover:border-primary-green  rounded-2xl p-[4px] py-[7px] border-2 border-transparent '>الاشتراك في الكورس</Link>
                    </nav>
                  </div>

                  
                  <div className='flex items-center justify-between'>
                    <p className="price *:block text font-bold *:grow-1 w-max  px-[14px] py-[6px] flex gap-1 bg-primary-green my-5 rounded-xl">
                      <span className='value bg-secondary dark:bg-primary px-[12px] rounded-xl '>{price}</span>
                      <span className=' text-secondary dakr:text-secondary'>جنيها</span>
                    </p>
                    <div className='date flex flex-col gap-2 text-primary-lighter *:text-xs'>
                      <p className='flex gap-[2px] items-center' dir='rtl'>
                        <span><MdDateRange /></span>
                        <span>{startDate}</span>
                      </p>
                      <p className='flex gap-[2px] items-center'>
                        <span><MdUpdate /></span>
                        <span>{endDate}</span>
                      </p>
                      
                    </div>
                  </div>
                </div> 
              </div>
             <div className="flex ">
          <AdminDeletePanel title="حذف الكورس" id={id} endpoint='http://localhost:3000/admin/courses'/>
          <OnUpdateCourse courseId={id}  /> 
             </div>
          </div>

  )

}





function formatArabicDate(isoDate: string): string {
  const date = new Date(isoDate);

  return new Intl.DateTimeFormat('ar-EG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
