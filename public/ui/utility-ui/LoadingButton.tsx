
import clsx from 'clsx'
export default function LoadingButton({
  loading,
  onClick,
  children,
  className,
  type, 
}: {
  loading: boolean
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  children: React.ReactNode
  className?: string, 
  type?: string 
}) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      e.preventDefault()
      return
    }
    onClick?.(e)
  }

  return (
    <button
      type='submit'
      onClick={handleClick}
      disabled={loading}
      className={clsx(
        'relative flex items-center justify-center px-6 py-4 rounded-md w-fit transition duration-300',
        'bg-primary-yellow text-primary hover:bg-transparent border-2 border-transparent hover:border-primary-yellow hover:text-primary-yellow-dark dark:hover:text-primary-yellow',
        loading ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
        className
      )}
    >
      <div className="flex items-center gap-2 min-w-[120px] justify-center">
        {loading ? (
          <span className="loader w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
        ) : (
          <span>{children}</span>
        )}
      </div>
    </button>
  )
}