import { Check, ChevronDown } from 'lucide-react'
import { useState } from 'react'

function CustomDropdown ({
  options = [],
  value,
  onChange,
  placeholder = 'Select option'
}) {
  const [isOpen, setIsOpen] = useState(false)

  const selectedOption = options.find(option => option.value === value)

  return (
    <div className='relative w-44'>
      <button
        type='button'
        onClick={() => setIsOpen(!isOpen)}
        className='flex w-full items-center justify-between rounded-lg /*border*/ border-gray-300 bg-white px-4 py-2.5 text-sm'
      >
        <span>{selectedOption?.label || placeholder}</span>

        <ChevronDown size={18} />
      </button>

      {isOpen && (
        <div className='absolute z-50 mt-1 max-h-60 w-full overflow-y-auto rounded-lg  bg-white p-1 shadow-lg'>
          {options.map(option => (
            <button
              key={option.value}
              type='button'
              onClick={() => {
                onChange(option.value)
                setIsOpen(false)
              }}
              className='flex w-full items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-gray-100'
            >
              {option.label}

              {value === option.value && (
                <Check size={16} className='text-blue-600' />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default CustomDropdown
