'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

type InputField = {
  name: string;
  type: 'text' | 'file' | 'select' | 'textarea';
  title: string;
  options?: string[];
};

type AdminPanelProps = {
  inputs?: InputField[];
  onCreate?: (data: FormData) => void;
  onUpdate?: (data: FormData) => void;
  onDelete?: (data: FormData) => void;
  errorMessage?: string;
  successMessage?: string;
  title?: string; 
};

export default function AdminPanel({
  inputs = [],
  onCreate,
  onUpdate,
  onDelete,
  errorMessage = '',
  successMessage = '',
  title= 'لوحة التحكم'
}: AdminPanelProps) {
  const { register, handleSubmit } = useForm();
  const [showBox, setShowBox] = useState(false);

  const onSubmit = (action: 'create' | 'update' | 'delete') => (data: any) => {
    const formData = new FormData();

    inputs.forEach((input) => {
      const value = data[input.name];

      // Skip if value is undefined, null, or empty string
      if (value === undefined || value === null || value === '') {
        return;
      }

      // Skip file inputs if no file is selected
      if (input.type === 'file' && (!value || value.length === 0)) {
        return;
      }

      // Skip select inputs if default empty option is selected
      if (input.type === 'select' && value === '') {
        return;
      }

      // Only append if value exists
      if (input.type === 'file') {
        formData.append(input.name, value[0]);
      } else {
        formData.append(input.name, value);
      }
    });

    // Execute the corresponding action
    if (action === 'create' && onCreate) onCreate(formData);
    if (action === 'update' && onUpdate) onUpdate(formData);
    if (action === 'delete' && onDelete) onDelete(formData);
  };

  return (
    <div className="m-4 text-primary">
      <button
        onClick={() => setShowBox(true)}
        className="block px-4 py-2 rounded text-white bg-primary-green"
      >
        {title}
      </button>

      {showBox && (
        <div className="fixed inset-0 bg-black bg-opacity-0 animate-fadeIn flex items-center justify-center z-50">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="container mx-auto bg-white p-6 rounded-lg w-[90%] max-w-3xl relative flex flex-wrap gap-4 *:min-w-[calc(50%-20px)] animate-scaleIn"
          >
            <button
              type="button"
              onClick={() => setShowBox(false)}
              className="absolute top-4 right-4 text-xl"
            >
              ❌
            </button>

            {inputs.map((input) => (
              <div key={input.name} className="flex items-center gap-1 ">
                <label className="mb-1 font-medium">{input.title}</label>

                {input.type === 'file' && (
                  <input
                    type="file"
                    {...register(input.name)}
                    className="bg-black text-white rounded-lg"
                  />
                )}

                {input.type === 'text' && (
                  <input
                    type="text"
                    {...register(input.name)}
                    className="p-2 border border-gray-300 rounded"
                  />
                )}

                {input.type === 'textarea' && (
                  <textarea
                    rows={1}
                    {...register(input.name)}
                    className="p-2 border border-gray-300 rounded"
                  />
                )}

                {input.type === 'select' && input.options && (
                  <select
                    defaultValue=""
                    {...register(input.name)}
                    className="p-2 border border-gray-300 rounded"
                  >
                    <option value="">اختر</option>
                    {input.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            ))}

            <div className="w-full mt-4 space-y-2">
              {errorMessage && <p className="text-red-600">{errorMessage}</p>}
              {successMessage && <p className="text-green-600">{successMessage}</p>}

              <div className="flex gap-4">
                {onCreate && (
                  <button
                    type="button"
                    onClick={handleSubmit(onSubmit('create'))}
                    className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition"
                  >
                    إنشاء
                  </button>
                )}
                {onUpdate && (
                  <button
                    type="button"
                    onClick={handleSubmit(onSubmit('update'))}
                    className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
                  >
                    تعديل
                  </button>
                )}
                {onDelete && (
                  <button
                    type="button"
                    onClick={handleSubmit(onSubmit('delete'))}
                    className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 transition"
                  >
                    حذف
                  </button>
                )}
              </div>
            </div>
          </form>

          <style jsx>{`
            @keyframes fadeIn {
              from {
                background-color: rgba(0, 0, 0, 0);
              }
              to {
                background-color: rgba(0, 0, 0, 0.5);
              }
            }

            @keyframes scaleIn {
              from {
                opacity: 0;
                transform: scale(0.9);
              }
              to {
                opacity: 1;
                transform: scale(1);
              }
            }

            .animate-fadeIn {
              animation: fadeIn 0.3s forwards;
            }

            .animate-scaleIn {
              animation: scaleIn 0.3s ease-out forwards;
            }
          `}</style>
        </div>
      )}
    </div>
  );
}