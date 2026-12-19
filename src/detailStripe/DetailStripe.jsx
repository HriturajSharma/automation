import MembersData from '../components/Members/MembersData'

function DetailStripe () {
  return (
    <div className='flex flex-wrap items-center gap-6 rounded-lg border border-slate-200 bg-base-100 px-4 py-3 mt-0 shadow-sm'>
      <div className='flex items-center gap-2'>
        <div className='h-3 w-3 rounded-full bg-green-500'></div>
        <span className=''>Active</span>
      </div>

      <div className='flex items-center gap-4'>
        <span className=''>User: John Doe</span>
      </div>
      <span className=''>Role: Admin</span>

      <div className='flex items-center gap-2'>
        <MembersData />
      </div>
    </div>
  )
}

export default DetailStripe
