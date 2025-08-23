'use client'
import clsx from 'clsx'

import { FaUserEdit } from "react-icons/fa";
import { FaPhoneFlip, FaLock  } from 'react-icons/fa6'
import Image from 'next/image'
import heroImg from '@/public/hero.jpg'
import { ToastContainer,toast, Bounce } from 'react-toastify';
import Link from 'next/link';
import {SubmitHandler, useForm} from 'react-hook-form'

type FormFields = { 
    firstname: string 
    lastname: string 
    stage: string 
    department: string 
    government: string
    phone: string
    password: string
}

  import LoadingButton from '@/public/ui/utility-ui/LoadingButton';
  import FloatingInput from '@/public/ui/utility-ui/FloatingInput';



    import { useDispatch } from 'react-redux';
    import { useState } from 'react';

export default function  Page ()  { 
    
    const {watch, register, handleSubmit, formState: {errors}} = useForm<FormData>({}); 

    const onSubmit : SubmitHandler<FormData>  = async  (data : FormData) => { 
        // call the api to check the backEnd create Asynththunk
        setLoading(true); 
        try {
            const result = await registerStudent(data);
            setLoading(false); 
            setError(null); 
            
            toast.success('تم انشاء الحساب بنجاح', {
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
        } catch (err) {
          if(err instanceof Error) { 
            setLoading(false); 
            setError(err.message); 
            toast.error(err.message, {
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
    }
    const [loading, setLoading] = useState<boolean>(false); 
    const [error, setError] = useState<string | null>(null); 
    
    return ( 
        <section className={`min-h-screen max-lg:h-max bg-secondary text-primary dark:text-secondary dark:bg-primary`}>
            <div className='flex justify-between max-lg:gap-15 h-full max-lg:flex-col-reverse '>
               
                <div dir='rtl' className=" grow-1 col max-sm:p-10 p-20  min-h-screen flex flex-col justify-center max-lg:h-1/2 ">
                        <div className="heading font-bold flex flex-col gap-20 pb-15">
                            <h1 className=' text-5xl max-sm:text-4xl text-primary-yellow'>انشاء  <span className="dark:text-secondary text-primary">حساب</span></h1>
                            <p className='max-sm:text-sm'>ادخل بياناتك بشكل صحيح للحصول علي افضل تجربة داخل الموقع</p>
                        </div>
                        <form onSubmit={handleSubmit(onSubmit)} 
                         method="post" dir="rtl" className="flex *:grow-1  flex-col gap-10 text-primary dark:text-secondary">
                            
                            <ReigserForm watch={watch} register={register} errors={errors}/> 
 
                            <p className={clsx('text-red-600', error ? 'block' : 'hidden')}>{error}</p>
                        <LoadingButton className='' loading={loading}  >
                        انشاء حساب
                        </LoadingButton>
                        </form>
                        <p className='mt-8'>
                            يوجد لديك حساب بالفعل؟
                        <Link href="/login" className='dark:text-primary-yellow text-primary-yellow-dark'> ادخل إلى حسابك الآن ! </Link>
                        </p>
                </div>

                <div className="w-1/2 relative max-lg:w-full max-lg:h-[300px] overflow-hidden">
                        <div className="absolute inset-0 z-1 bg-black opacity-20"></div>
                        <Image className="h-full object-cover lg:h-full" src={heroImg} alt='loginPage'/>
                </div>
            </div>
            <ToastContainer /> 
        </section>
    )

}

function ReigserForm ({errors, register, watch}) { 
    const governorates = [
    'القاهرة',
    'الجيزة',
    'الإسكندرية',
    'الدقهلية',
    'الشرقية',
    'المنوفية',
    'الغربية',
    'الفيوم',
    'المنيا',
    'أسيوط',
    'سوهاج',
    'قنا',
    'الأقصر',
    'أسوان',
    'البحر الأحمر',
    'الوادي الجديد',
    'مطروح',
    'شمال سيناء',
    'جنوب سيناء',
];
const stages = [
    'اولى ثانوي', 
    'تانية ثانوي', 
    'تالتة ثانوي'
]
const  gender = ['ذكر', 'انثى']
const selectedStage = watch('stage'); 

const getDepartmentOptions = () => {
    switch (selectedStage) {
      case 'اولى ثانوي':
        return ['عام'];
      case 'تانية ثانوي':
        return ['علمي', 'ادبي'];
      case 'تالتة ثانوي':
        return ['علمي علوم', 'علمي رياضة', 'ادبي'];
      default:
        return [];
    }
  };



    const password = watch('password')
    return ( 
            <> 
        <div className='flex gap-5 gap-y-10 *:grow-1 max-md:flex-wrap '>
            <FloatingInput  error={errors.firstname?.message} registerOptions={{required: 'مطلوب'}} register={register} name='firstname' type='text' placeholder='الاسم الاول' icon={FaUserEdit}/> 
            <FloatingInput  error={errors.lastname?.message} registerOptions={{required: 'مطلوب'}} register={register} name='lastname'  type='text' placeholder='الاسم الاخير' icon={FaUserEdit}/> 
        </div >
            <div className='flex flex-col gap-5'>
            <div className='flex *:grow-1 gap-5 gap-y-10 max-sm:flex-wrap min-w-[200px]'>
                <SelectField register={register} errors={errors} name={'government'} title={'المحافظة'}  options={governorates} registerOptions={{required: 'مطلوب'}}/>
                <SelectField register={register} errors={errors} name={'stage'} title={'المرحلة الدراسية'}  options={stages} registerOptions={{required: 'مطلوب'}}/>
            </div>
            <div className='flex *:grow-1 gap-5 gap-y-10 max-sm:flex-wrap min-w-[200px]'>
                <SelectField register={register} errors={errors} name={'gender'} title={'النوع'}  options={gender} registerOptions={{required: 'مطلوب'}}/>
                <SelectField register={register} errors={errors} name={'department'} title={'الشعبة'}  options={getDepartmentOptions()} registerOptions={{required: 'مطلوب'}}/>

            </div>
            </div>
            

        {/* input phone  */}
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




        <FloatingInput  error={errors.password?.message} registerOptions={{required: 'مطلوب', minLength: {value: 8, message: 'يجب ان لا يقل عن 8 خانات'}}} register={register} name='password' type='password' placeholder='كلمة المرور' icon={FaLock}/> 
        <FloatingInput  error={errors.confirmPassword?.message} registerOptions={{required: 'مطلوب', validate: (value) => value === password || 'كلمة المرور غير مطابقة',}} register={register} name='confirmPassword' type='password' placeholder='تأكيد كلمة المرور' icon={FaLock}/> 

            </> 
    )
}




 function SelectField({
  register,
  errors,
  name,
  title,
  options,
  registerOptions = {},
}) {
  return (
    <div className="">
      <label htmlFor={name} className="block text-right font-bold mb-1">
        {title}
      </label>
      <select
        id={name}
        {...register(name, registerOptions)}
        className="w-full border rounded p-2 text-right bg-white dark:bg-primary text-black dark:text-white"
      >
        <option value="">اختر {title}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {errors[name] && (
        <p className="text-red-500 text-sm mt-1">{errors[name].message}</p>
      )}
    </div>
  );
}


type FormData = {
  firstname: string;
  lastname: string;
  phone: string;
  password: string;
  stage: 'اولى ثانوي' | 'تانية ثانوي' | 'تالتة ثانوي';
  department: 'علمي رياضة' | 'علمي علوم' | 'علمي' | 'ادبي' | 'عام';
  government: string;
  gender: string 
};

const stageMap: Record<FormData['stage'], '1' | '2' | '3'> = {
  'اولى ثانوي': '1',
  'تانية ثانوي': '2',
  'تالتة ثانوي': '3',
};

const departmentMap: Record<FormData['department'], string> = {
  'علمي رياضة': 'science_math',
  'علمي علوم': 'science_bio',
  'علمي': 'science',
  'ادبي': 'arts',
  'عام': 'not_determined',
};


const genderMap : Record<FormData['gender'], string> = {
    'ذكر': 'male',
    'انثى': 'female'
 }

async function registerStudent(formData: FormData) {
  const payload = {
    firstname: formData.firstname,
    lastname: formData.lastname,
    gender: genderMap[formData.gender],
    phoneNumber: formData.phone,
    password: formData.password,
    stage: stageMap[formData.stage],
    department: departmentMap[formData.department],
    government: formData.government,
  };
  try {
    const res = await fetch('http://localhost:3000/user/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'حذث خطأ ما، يرجى المحاولة وقت اخر');
    }

    return await res.json();
  }catch (error) {
    if(error instanceof Error ) { 
      throw new Error( 'حذث خطأ ما، يرجى المحاولة وقت اخر');
    }
  } 

}