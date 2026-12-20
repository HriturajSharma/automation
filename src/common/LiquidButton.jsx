import { LiquidButton } from '@/components/ui/liquid-button'

function CustomLiquidButton ({
  children = 'Click Me',
  variant = 'default',
  size = 'default',
  onClick,
  className = '',
  disabled = false,
  type = 'button'
}) {
  return (
    <LiquidButton
      variant={variant}
      size={size}
      onClick={onClick}
      disabled={disabled}
      type={type}
      className={className}
    >
      {children}
    </LiquidButton>
  )
}

export default CustomLiquidButton

/**   {/* <button className='group relative isolate overflow-hidden rounded-lg border border-slate-200 bg-white px-6 py-2 text-sm font-medium text-slate-700 transition-all duration-300 hover:border-blue-500 hover:text-white hover:shadow-lg hover:shadow-blue-500/20 active:scale-95'>
        <span className='absolute inset-0 -z-10 translate-y-full rounded-[50%] bg-blue-500 transition-transform duration-500 ease-out group-hover:translate-y-0 group-hover:rounded-none' />
        Filter
      </button> */
