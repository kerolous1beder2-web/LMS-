import Image from "next/image"
import thumbnail from '@/public/thumbnail.png'; 
import Link from "next/link";
import { MdDateRange, MdUpdate } from "react-icons/md";
export default function Page() { 
    const rawText = `
                       لكورس يشمل:
                    ١- فصل التراكيب الجيولوجية + الورشة
                    ٢- فصل المعادن + الورشة
                    ٣- فصل الصخور + الورشة
                    ⚠️ (غير شامل المعسكر أو المراجعة النهائية)

                    كل محاضرة في كل فصل هيكون فيها: شرح كامل للمحتوى العلمي طبقًا لأحدث تعديل في المنهج، ملف الشرح على السبورة، محاضرة مذاكرة الدرس من كتاب الجوهري، محاضرات حل الأسئلة المقالية والاختيارية من كتاب الجوهري والاختيارية من كتاب الامتحان. 
                    ثم هيكون فيه كويز 15 سؤال قبل الانتقال إلى المحاضرة التالية لضمان تثبيت الشرح 💯
                    بعد انتهاء الفصل، هتكون الورشة عبارة عن شرح كامل على الفصل مرة تانية، بالإضافة إلى حل كتاب التفوق، وحل كتاب الأزهري بالنسبة للأزهر، وحل أسئلة السنين السابقة.

    
    `
    const formattedText = rawText.split('\n').map((line, i) => (
  <p key={i} className="whitespace-pre-wrap text-white opacity-80">{line}</p>
));

    return ( 
        <section className="min-h-screen bg-secondary dark:bg-primary text-primary dark:text-secondary" dir={'rtl'}> 
        <div className="mt-25 mx-5  ">
            <div className="  relative  flex flex-wrap  dark:bg-primary-light bg-gray-50 shadow-lg rounded-lg w-fit">
                <Image src={thumbnail} alt="sdf"  className=" rounded-lg basis-[350px] grow-1 h-[350px]"/> 
    
            <div className="p-5 flex flex-col basis-[450px] grow-[99999]">
                    <h1 className="text-2xl flex flex-col">كورس _(الشهر الأول)_الصف الثاني الثانوي(عام فقط) أدبي فقط</h1>
                    <p className="pt-5 text-gray-500">لا يوجد اشتراك الترم كاملاً لك يصديقي لانك هتدرس فروع البحتة فقط في تجدد الاشتراك كل شهر و الشهر ب 100ج وانتظر يصديقي تفاصيل الخطة والجداول يوم 1/8🫨♥️</p>
                    <div className='date flex  items-center gap-2 *:text-xs text-gray-400 mt-5'>
                        <p className="bg-primary-green text-white px-2 py-1 w-fit rounded-lg">السعر: 180</p>
                        <p className='flex gap-[2px] items-center ' dir='rtl'>
                        <span><MdDateRange /></span>
                        <span>الجمعة 12 اغسطس</span>
                        </p>
                        <p className='flex gap-[2px] items-center'>
                        <span><MdUpdate /></span>
                        <span>18 السبت و الاحد</span>
                        </p>
                    </div>
                <div className="pt-5 mt-auto">
                         
                                    <Link href="/login" className='transition-all duration-400 text-white    rounded-lg px-2 py-1 flex w-fit gap-1 bg-primary-red hover:bg-transparent  border-[2px] border-transparent hover:text-primary-red-100 hover:border-primary-red  hover:scale-x-101'
                                    >
                                        <span>شراء الكورس</span>
                                    
                                    </Link>
                </div>
            </div>
            </div>
        </div>
        </section>
    )
}













            // <div className="bg-secondary pt-20 dark:bg-primary  ">
            // <div className="bg-gray-50 dark:bg-primary-light px-10 py-15 min-h-[calc(550px)] max-lg:flex-wrap  flex items-center    the Container of two articles " dir="rtl">
            //     <article className="bg-primary-green  rounded-lg min-h-full grow-1 ">
            //      <div className="px-10 mx-auto  pt-15 pb-5 ">
            //         <h2 className="font-bold text-3xl text-secondary pb-10 ">
            //             منهج الجيولوجيا كاملاً + الورش 📚
            //         </h2>
            //         <div className="whitespace-pre-wrap text-white opacity-90 text-sm">
            //             {formattedText}

            //         </div> 
            //     </div>
                    
            //     </article>
            
            //               <article className="    rounded-lg  min-w-[350px] max-lg:w-1/1 ">
            //         <div className="course_card  dark:bg-primary bg-secondary   border-gray-50  p-3 border-1 dark:border-slate-800 rounded-lg">
            //             <div>
            //                 <Image src={thumbnail} width={350} height={350} className="rounded-lg max-lg:w-full"/>
            //             </div>
            //             <div className="content min-h-[200px] text-center flex flex-col  " dir='rtl'>

            //                 <p className="payOption mt-5  py-2 rounded-lg w-fit mx-auto px-5">
            //                     <span className="text-primary-yellow ">نوع الاشتراك : </span>
            //                     <span className="text-primary dark:text-secondary text-lg font-bold">شهري</span>
            //                 </p>
            //                 <p className="w-full  mt-auto   price *:block text font-bold    px-[14px] py-[6px] flex gap-1 justify-center bg-primary-green  rounded-xl">
            //                 <span className='value bg-secondary dark:bg-primary px-[12px] rounded-xl '>{180}</span>
            //                 <span className=' text-secondary dakr:text-secondary'>جنيها</span>
            //                 </p>
            //                 <Link className="transition-all  text-center mt-auto duration-400 text-lg  px-3 py-2 rounded-lg  w-full gap-1 items-center border-[2px] border-transparent hover:border-primary-yellow  bg-primary-yellow  hover:text-primary-yellow  hover:bg-transparent hover:scale-x-101" href={'/'}>اشترك في الكورس</Link>
            //             </div>
            //         </div>
            //     </article>


            // </div>

          


            // </div>

            