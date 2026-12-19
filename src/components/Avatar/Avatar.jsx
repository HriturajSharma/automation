import Avatar from '@mui/material/Avatar'
import Stack from '@mui/material/Stack'

export default function UserAvatar ({ open = false }) {
  return (
    <Stack
      direction='row'
      alignItems='center'
      justifyContent={open ? 'flex-start' : 'center'}
      sx={{
        width: '100%',
        minHeight: 72,
        px: open ? 1.5 : 0.5,
        py: 1.25,
        borderTop: '1px solid #e5e7eb',
        backgroundColor: '#ffffff'
      }}
    >
      <div className='flex min-w-0 items-center gap-3'>
        <div className='relative shrink-0'>
          <Avatar
            sx={{
              width: 42,
              height: 42,
              fontWeight: 700,
              background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.18)',
              cursor: 'pointer'
            }}
          >
            H
          </Avatar>
          <span
            className='absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500'
            title='Online'
          />
        </div>

        {open && (
          <div className='flex min-w-0 flex-col'>
            <span className='truncate text-sm font-semibold text-slate-800'>
              Hrituraj Sharma
            </span>
            <span className='truncate text-xs text-slate-500' title='sharmahrituraj2003@gmail.com'>
              sharmahrituraj2003@gmail.com
            </span>
          </div>
        )}
      </div>
    </Stack>
  )
}
