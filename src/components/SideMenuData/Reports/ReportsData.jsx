import { GraphStar } from 'lucide-react'

function ReportsData ({ open = false }) {
  return (
    <div
      className='group flex h-12 cursor-pointer items-center gap-3 rounded-md px-3 text-sm text-gray-700 transition-colors duration-200 hover:bg-gray-100 hover:text-gray-900'
      title='Reports'
    >
      <GraphStar
        size={20}
        strokeWidth={1.8}
        className='shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:text-purple-600'
      />
      {open && <span className='whitespace-nowrap'>Reports</span>}
    </div>
  )
}

export default ReportsData
