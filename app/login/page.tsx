'use client'
import clsx from 'clsx'
import { FaPhoneFlip, FaLock  } from 'react-icons/fa6'
import Image from 'next/image'
import heroImg from '@/public/hero.jpg'
import Link from 'next/link';
import {SubmitHandler, useForm} from 'react-hook-form'
import { useSelector } from 'react-redux';
import { ToastContainer,toast, Bounce } from 'react-toastify';
import { useRouter } from 'next/navigation'

import { AppDispatch, RootState } from '@/redux/store'
type FormFields = { 
    phone: string
    password: string
}

  import LoadingButton from '@/public/ui/utility-ui/LoadingButton';
  import FloatingInput from '@/public/ui/utility-ui/FloatingInput';




    import { useDispatch } from 'react-redux';
    import { authLoginApi } from '@/redux/slices/auth';

export default function  Page ()  { 
    
    const {register, handleSubmit, formState: {errors}} = useForm<FormFields>(); 
    const dispatch = useDispatch<AppDispatch>(); 
    const router = useRouter(); 
    const onSubmit : SubmitHandler<FormFields>  =  async (data : {phone: string, password: string}) => { 
        // call the api to check the backEnd create Asynththunk
        try { 
            const result = await dispatch(authLoginApi(data)).unwrap();
            if(result.success) { 
            toast.success('تم التسجيل بنجاح', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Bounce,
            });
            router.push('/#stages')
        } 
        }catch (error) {
            console.log(error.message)
            toast.error( (error.message as string) , {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
                });
        } 
    }
    const userState = useSelector((state:RootState) => state.authReducer); 

    return ( 
        <section className={`min-h-screen max-lg:h-max bg-secondary text-primary dark:text-secondary dark:bg-primary`}>

            <div className='flex justify-between max-lg:gap-15 h-full max-lg:flex-col-reverse '>
               
                <div dir='rtl' className=" grow-1 col max-sm:p-10 p-20  h-screen flex flex-col justify-center max-lg:h-1/2 ">
                        <div className="heading font-bold flex flex-col gap-20 pb-15">
                            <h1 className=' text-5xl max-sm:text-4xl'>تسجيل <span className="text-primary-red">الدخول</span></h1>
                            <p className='max-sm:text-sm'>ادخل علي حسابك بإدخال رقم الهاتف و كلمة المرور المسجل بهم من قبل</p>
                        </div>
                        <form onSubmit={handleSubmit(onSubmit)} 
                         method="post" dir="rtl" className="flex *:grow-1  flex-col gap-10 text-primary dark:text-secondary">
                        
                            <FloatingInput  registerOptions={{
                                required: 'مطلوب',
                                minLength: {value: 11, message: 'يجب ان يكون الرقم مكون من 11 رقم'}, 
                                maxLength: {value: 11, message: 'يجب ان يكون الرقم مكون من 11 رقم'},
                                pattern: {
                                    value: /^[0-9]+$/,
                                    message: "يجب أن يحتوي فقط على أرقام",
                                },
                            }}  
                            error={errors.phone?.message}
                            register={register} name='phone' type='text' placeholder='رقم الهاتف'  icon={FaPhoneFlip}/>
                            <FloatingInput  error={errors.password?.message} registerOptions={{required: 'مطلوب'}} register={register} name='password' type='password' placeholder='كلمة المرور' icon={FaLock}/> 
                            <p className={clsx('text-red-600', userState.error ? 'block' : 'hidden')}>{userState.error}</p>
                        <LoadingButton className='' loading={userState.loading}  >
                        تسجيل الدخول
                        </LoadingButton>
                        </form>
                        <p className='mt-8'>
                            لا يوجد لديك حساب؟  
                        <Link href="/signup" className='dark:text-primary-yellow text-primary-yellow-dark'> انشئ حسابك الآن ! </Link>
                        </p>
                </div>

                <div className="w-1/2 relative max-lg:w-full max-lg:h-[300px] overflow-hidden">
                        <div className="absolute inset-0 z-1 bg-black opacity-20"></div>
                        <Image className="max-h-1/1 object-cover lg:h-screen" src={heroImg} alt='loginPage'/>
                </div>
            </div>
            <ToastContainer />
        </section>
    )

}



                            // <button onSubmit= {() => { }} className='text-right bg-primary-yellow p-4 px-6  rounded-md w-fit text-primary cursor-pointer'>تسجيل الدخول</button>
// 



{/* <div onClick={() => {handleInputAnimation(e)}} className="relative p-5 w-[350px] flex *:grow-1">
                            <input className="active:outline-none focus:outline-none w-full p-4 border-1  border-t-transparent border-l-transparent border-r-transparent   border-b-gray-200" type="text" name="phone"  />
                            <div className="flex gap-2 items-center placeholder absolute top-1/2 right-0  -translate-y-1/2 -translate-x-6">
                                    <FaPhoneFlip  className="icon"/>
                                    <p className="content text-gray-200 ">ادخل رقم الهاتف</p>
                            </div>
                           
                        </div> */}