
import { useState, useRef } from 'react'
import clsx from 'clsx'
import { UseFormRegister } from 'react-hook-form'
type RegisterOptions = {
  required?: boolean | string;
  minLength?: { value: number; message: string };
  maxLength?: { value: number; message: string };
  pattern?: { value: RegExp; message: string };
  validate?: (value: unknown) => boolean | string | Promise<boolean | string>;
  // ...and more
};
export default function FloatingInput({ name, type = 'text', icon: Icon, placeholder, register, error, registerOptions }: {
  name: string
  type?: string
  icon?: React.ElementType
  placeholder: string
  register: UseFormRegister
  error?: string 
  registerOptions?: RegisterOptions
}) {
  const [focused, setFocused] = useState(false)
  const [value, setValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const isFloating = focused || value.length > 0
  const inputProps = register(name, registerOptions)
  return (
    
    <div>
    <div
      onClick={() => inputRef.current?.focus()}
      className="relative  min-w-[100%]  w-[250px] flex items-center border-b border-gray-300 dark:border-gray-600"
    >
      <input
        ref={inputRef}
        type={type}
        
        {...register(name, registerOptions)}
        onChange={(e) =>{ setValue(e.target.value); inputProps.onChange(e)}}
        onFocus={(e) => {setFocused(true);}}
        onBlur={(e) => {setFocused(false); inputProps.onBlur(e)} }
        className=" block w-full p-4 pt-5 bg-transparent text-gray-900 dark:text-white focus:outline-none "
      />
      
      <div
        className={clsx(
          ' absolute flex gap-2 items-center transition-all duration-300 text-gray-400 dark:text-gray-300',
          'pointer-events-none',
          isFloating
            ? 'top-2 right-2 text-sm -translate-y-5 dark:text-primary-yellow text-primary-yellow'
            : 'top-1/2 right-2 -translate-y-1/2'
        )}
      >
        {Icon && <Icon className="icon" />}
        <p className="content">{placeholder}</p>
      </div>
    </div>
    {error && <div className="text-red-500 text-xs">{error}</div>}
    </div>
  )
}
