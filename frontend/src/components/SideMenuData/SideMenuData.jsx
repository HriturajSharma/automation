import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Activities from './Activitiers/Activities'
import ClientsData from './Clients/ClientsData'
import DashboardData from './Dashboard/DashboardData'
import NoteData from './Notes/NoteData'
import ProductsData from './Product/ProductsData'
import ReportsData from './Reports/ReportsData'
import ScheduleData from './Schedule/ScheduleData'
import SettingData from './Settings/SettingData'
import Support from './Support/Support'
import AllTask from './Task/AllTask'
import TeamsData from './Teams/TeamsData'

function SideMenuData ({ open = false }) {
  return (
    <>
      <AllTask open={open} />
      <Activities open={open} />

      {open ? (
        <Box sx={{ px: 1.5, py: 1 }}>
          <Divider textAlign='left'>
            <Chip label='More' size='small' />
          </Divider>
        </Box>
      ) : (
        <Divider sx={{ my: 1 }} />
      )}
      <DashboardData open={open} />
      <ScheduleData open={open} />
      <NoteData open={open} />
      <ProductsData open={open} />
      <ReportsData open={open} />
      {open ? (
        <Box sx={{ px: 1.5, py: 1 }}>
          <Divider textAlign='left'>
            <Chip label='Records' size='small' />
          </Divider>
        </Box>
      ) : (
        <Divider sx={{ my: 1 }} />
      )}
      <TeamsData open={open} />
      <ClientsData open={open} />
      <SettingData open={open} />
      <Support open={open} />

    </>
  )
}

export default SideMenuData
