import CustomLiquidButton from '@/common/LiquidButton'
import Divider from '@mui/material/Divider'
import day from 'dayjs'
import { ListFilter, Plus } from 'lucide-react'
import { useState } from 'react'
import CustomDropdown from '../common/CustomDropdown'
import MembersData from '../components/Members/MembersData'

function DetailStripe () {
  let date = day()
  const [status, setStatus] = useState('')
  const options = [
    { label: 'Active', value: 'active' },
    { label: 'Pending', value: 'pending' },
    { label: 'Inactive', value: 'inactive' }
  ]
  return (
    <div className='flex h-16 w-full  justify-between items-center gap-6 rounded-lg border border-slate-200 bg-base-100 px-4   mt-0 shadow-sm'>
      <div className='flex w-1/4 shrink-0 flex-col gap-1'>
        <div className={'flex items-center gap-2'}>
          <div className='h-2 w-2 rounded-full bg-green-500'></div>
          <span className='font-semibold'>{date.format('MMMM')}</span>
        </div>

        <p className='text-[12px] text-slate-500'>{`Today is ${date.format(
          'dddd'
        )}, ${date.format('MMM')} ${date.format('Do')}, ${date.format(
          'YYYY'
        )}`}</p>
      </div>
      <Divider
        sx={{ height: '50%', alignSelf: 'center' }}
        orientation='vertical'
        variant='middle'
        flexItem
      />

      <div className='flex w-1/2 items-center gap-4'>
        <p className='font-bold'>Board - </p>
        <CustomDropdown
          options={options}
          value={status}
          onChange={setStatus}
          placeholder='Select status'
        />
      </div>

      <div className='flex items-center gap-2 '>
        <MembersData />
      </div>
      <Divider
        sx={{ height: '50%', alignSelf: 'center' }}
        orientation='vertical'
        variant='middle'
        flexItem
      />
      <div className='flex w-1/6 shrink-0 items-center justify-end gap-2'>
        <CustomLiquidButton
          size='sm'
          variant='accent'
          className='h-auto!  rounded-sm! px-4.5! py-0! border-slate-200   '
          onClick={() => console.log('Filter clicked')}
        >
          <ListFilter size={20} strokeWidth={1} />
          Filter
        </CustomLiquidButton>
        <CustomLiquidButton
          size='sm'
          variant='default'
          className='h-auto!  rounded-sm! px-9! py-0! border-slate-200   '
          onClick={() => console.log('Filter clicked')}
        >
          <Plus size={20} strokeWidth={1} />
          Create task
        </CustomLiquidButton>
      </div>
    </div>
  )
}

export default DetailStripe
