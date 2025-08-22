import { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import AdminPanel from '../AdminPanel';

const inputFields = [
  { name: 'title', type: 'text', title: 'عنوان الدورة' },
  { name: 'info', type: 'textarea', title: 'معلومات الدورة' },
  {
    name: 'payOptions',
    type: 'select',
    title: 'خيارات الدفع',
    options: ['شهري', 'بالكورس', 'مجاني', 'بالكورس و بالشهر'],
  },
  { name: 'price', type: 'text', title: 'السعر' },
  {
    name: 'department',
    type: 'select',
    title: 'القسم',
    options: ['كلاهما', 'علمي', 'أدبي'],
  },
  {
    name: 'hidden',
    type: 'select',
    title: 'إخفاء الدورة؟',
    options: ['لا', 'نعم'],
  },
  { name: 'image', type: 'file', title: 'صورة الدورة' },
];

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

export default function OnUpdateCourse({ courseId }: { courseId: string }) {
  const isAdmin = useSelector((state: RootState) => state.authReducer.userData.role === 'admin');
  const token = useSelector((state: RootState) => state.authReducer.userData.token);

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleUpdate = async (formData: FormData) => {
    const normalized = new FormData();

    // Only include fields that have valid values
    inputFields.forEach(({ name }) => {
      const rawValue = formData.get(name);
      
      // Skip if value is empty or invalid
      if (!rawValue || rawValue === '') return;

      // Handle special field mappings
      if (name === 'payOptions') {
        const mappedValue = payOptionsMap[rawValue as string];
        if (mappedValue) normalized.append(name, mappedValue);
      } 
      else if (name === 'department') {
        const mappedValue = departmentMap[rawValue as string];
        if (mappedValue) normalized.append(name, mappedValue);
      } 
      else if (name === 'hidden') {
        const mappedValue = hiddenMap[rawValue as string];
        if (mappedValue) normalized.append(name, mappedValue);
      } 
      else if (name === 'price') {
        const numericValue = Number(rawValue);
        if (!isNaN(numericValue)) normalized.append(name, String(numericValue));
      } 
      else if (name === 'image') {
        if (rawValue instanceof File && rawValue.size > 0) {
          normalized.append(name, rawValue);
        }
      } 
      else {
        normalized.append(name, rawValue as string);
      }
    });

    // Log the data being sent (for debugging)
    console.log('Sending data:');
    for (const [key, value] of normalized.entries()) {
      console.log(`${key}:`, value);
    }

    try {
      const res = await fetch(`http://localhost:3000/admin/courses/${courseId}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: normalized,
      });

      if (!res.ok) {
        const errorText = await res.text();
        setErrorMessage(errorText || 'حدث خطأ أثناء التحديث');
        setSuccessMessage('');
      } else {
        setErrorMessage('');
        setSuccessMessage('تم التحديث بنجاح 🔄');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'حدث خطأ في الاتصال');
      setSuccessMessage('');
    }
  };

  if (!isAdmin) return null;

  return (
    <AdminPanel
      successMessage={successMessage}
      errorMessage={errorMessage}
      inputs={inputFields}
      title='تحديث الكورس'
      onUpdate={handleUpdate}
    />
  );
}