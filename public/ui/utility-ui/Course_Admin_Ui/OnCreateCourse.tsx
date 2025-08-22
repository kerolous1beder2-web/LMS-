
import AdminPanel from '@/public/ui/utility-ui/AdminPanel'; 
import { useState } from 'react';

import { useSelector } from 'react-redux';
import {RootState, AppDispatch} from '@/redux/store'; 
import { useDispatch } from 'react-redux';



const inputFields = [
  { name: 'title', type: 'text', title: 'عنوان الدورة' },
  { name: 'info', type: 'textarea', title: 'معلومات الدورة' }, // ← changed here
  {
    name: 'payOptions',
    type: 'select',
    title: 'خيارات الدفع',
    options: ['شهري', 'بالكورس', 'مجاني', ' بالكورس و بالشهر'],
  },
  { name: 'price', type: 'text', title: 'السعر' },
  {
    name: 'department',
    type: 'select',
    title: 'القسم',
    options: ['كلاهما', 'علمي' , 'أدبي' ],
  },
  {
    name: 'hidden',
    type: 'select',
    title: 'إخفاء الدورة؟',
    options: ['لا','نعم'],
  },
  { name: 'image', type: 'file', title: 'صورة الدورة' },
];






export default function OnCreateCourse ({id} : {id: string}) { 

  const isAdmin = useSelector((state:RootState)  => state.authReducer.userData.role === 'admin')
  const token = useSelector ((state:RootState) => state.authReducer.userData.token); 
  
const payOptionsMap = {
  'شهري': 'monthly',
  'بالكورس': 'onetime',
  'بالكورس و بالشهر': 'monthlyAndOntime',
  'مجاني': 'free',
};

const departmentMap = {
  'علمي': 'science',
  'أدبي': 'arts',
  'كلاهما': 'both',
};

const hiddenMap = {
  'نعم': 'true',
  'لا': 'false',
};

const [errorMessage, setErrorMessage] = useState('');
const [successMessage, setSuccessMessage] = useState(''); 
 const handleCreate = async (formData: FormData) => {
  try {
    formData.set('stage', id); // override if needed
    console.log(token); 
    // Normalize values
    formData.set('payOptions', payOptionsMap[formData.get('payOptions') as string] || 'monthly');
    formData.set('department', departmentMap[formData.get('department') as string] || 'both');
    formData.set('hidden', hiddenMap[formData.get('hidden') as string] || 'false');

    // Convert price to number
    const price = formData.get('price');
    if (price) formData.set('price', String(Number(price)));

    const res = await fetch('http://localhost:3000/admin/course', {
      method: 'POST',
      headers: {
    Authorization: `Bearer ${token}`,
    },
      body: formData,
    });
    if (!res.ok) {
      const errorText = await res.text();
      setErrorMessage(errorText || 'حدث خطأ أثناء الإرسال');
    } else {
      setErrorMessage('');
      setSuccessMessage('تم الإنشاء بنجاح 🎉');
    }
  } catch (err:Error) {
    setErrorMessage(err.message);
  }
};

  return ( 
    <> 

  {
          isAdmin &&
          
          (<AdminPanel title={'انشاء دورة'} successMessage={successMessage} errorMessage={errorMessage}   inputs={inputFields} onCreate={handleCreate}/>)
        }
 </>
  )
}




