'use client'



import Lottie from 'lottie-react'
import Link from 'next/link'


type StageProps = {
  headline: string;
  animationData: unknown;
  onMouseEnter: (event: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => void;
  onMouseLeave: (event: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => void;
  href: string, 
  lottieRef: unknown, 
  paragraph: string
  dataName: string 
  initialCenteredWord: () => void; 
  color: string 
  centeredWord: string 
};

export function StageCard  ({href, centeredWord, color, initialCenteredWord, headline, animationData, onMouseEnter, onMouseLeave, paragraph, lottieRef, dataName} : StageProps)  { 
    
    return ( 
                <div 
                className='stage-card   relative z-1 grow-1   cursor-pointer  '
                    
                    >
                



                   <Link href={href} data-name={dataName} className='absolute inset-0  z-3'
                    onTouchStart={(e) => {onMouseEnter(e);
                      // setCenteredWord();
                     }}
                            onMouseEnter={(e) =>{ 
                    onMouseEnter(e)
                    // setCenteredWord(); 
                    }} 
                    onTouchCancel={(e) => { onMouseLeave(e); initialCenteredWord(); console.log('iam leaving wokring') }}
                    onMouseLeave={(e) => { onMouseLeave(e); initialCenteredWord(); console.log('iam leaving wokring') } }
                    
                    >
                   </Link>

                  
                     <div  className="relative z-2 w-fit mx-auto lottie-background bg-white rounded-full shadow-2xl translate-y-8 flex items-center basis-[300px] justify-around flex-row-reverse"   >
                        {/* <p className='text-5xl '>التحدي</p> */}
                      <div className=' lottie   w-fit   relative rounded-b-full overflow-hidden'>
                        <Lottie  autoPlay={false} loop={false} lottieRef={lottieRef} animationData={animationData} className='w-[250px] max-md:w-[230px] max-w-350   rounded-full ' />
                        <div className={`z-2 bg-secondary w-20 h-5 absolute bottom-0 right-0 `}> </div>
                      </div>
                    </div>
                   
                   



                <div className={`  overflow-hidden relative min-w-[100%] max-sm:text-3xl text-center max-w-[300px] content   group p-10  rounded-xl text-secondary text-5xl font-bold  ${color}` }
                 >

                                   
              <div className=' abs-center rotate-45  z-1 text-primary dark:text-secondary text-9xl opacity-20  overflow-hidden '>
                    {centeredWord}
                  </div>

                    <h2 >{headline}</h2>
                    <p className='text-sm pt-5 leadin-[1.7] '>{paragraph}</p>  
                </div>
          </div>

                )

}