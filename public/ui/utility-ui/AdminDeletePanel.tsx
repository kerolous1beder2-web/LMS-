// AdminDeletePanel.tsx
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import AdminPanel from './AdminPanel'; // reuse your branded panel

interface Props {
  id: string;
  endpoint: string;
  title: string // e.g., 'http://localhost:3000/admin/course'
}

export default function AdminDeletePanel({ id, endpoint, title = 'حذف' }: Props) {
  const isAdmin = useSelector((state: RootState) => state.authReducer.userData.role === 'admin');
  const token = useSelector((state: RootState) => state.authReducer.userData.token);

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleDelete = async () => {
    try {
      const res = await fetch(`${endpoint}/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const errorText = await res.text();
        setErrorMessage(errorText || 'حدث خطأ أثناء الحذف');
      } else {
        setErrorMessage('');
        setSuccessMessage('تم الحذف بنجاح 🗑️');
      }
    } catch (err: any) {
      setErrorMessage(err.message);
    }
  };

  return (
    <>
      {isAdmin && (
        <AdminPanel
          successMessage={successMessage}
          errorMessage={errorMessage}
          inputs={[]} // no inputs needed for delete
          onDelete={handleDelete} // reuse the same prop for action
          title={title} 
        />
      )}
    </>
  );
}
