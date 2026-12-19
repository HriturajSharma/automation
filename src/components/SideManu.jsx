import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import MenuIcon from '@mui/icons-material/Menu'
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing'
import MuiAppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import CssBaseline from '@mui/material/CssBaseline'
import Divider from '@mui/material/Divider'
import MuiDrawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import { styled, useTheme } from '@mui/material/styles'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { PanelLeftClose } from 'lucide-react'
import { useState } from 'react'
import SearchBar from '../common/searchBar.jsx'
import DetailStripe from '../detailStripe/DetailStripe.jsx'
import UserAvatar from './Avatar/Avatar.jsx'
import ClientCard from './Cards/clients/ClientCard.jsx'
import VariantCards from './Cards/ResentVisitCard.jsx'
import Notification from './Notification/Notification.jsx'
import SideMenuData from './SideMenuData/SideMenuData.jsx'

const drawerWidth = 240

const openedMixin = theme => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen
  }),
  overflowX: 'hidden'
})

const closedMixin = theme => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`
  }
})

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: 64,
  minHeight: 64,
  padding: theme.spacing(0, 1.5),
  boxSizing: 'border-box'
}))

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: prop => prop !== 'open'
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: 'white',
  color: theme.palette.text.primary,
  boxShadow: '0 2px 12px rgba(15, 23, 42, 0.08)',
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen
    })
  })
}))

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: prop => prop !== 'open'
})(({ theme, open }) => ({
  width: open ? drawerWidth : `calc(${theme.spacing(8)} + 1px)`,
  flexShrink: 0,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  '& .MuiDrawer-paper': open ? openedMixin(theme) : closedMixin(theme)
}))

export default function MiniDrawer () {
  const theme = useTheme()
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <CssBaseline />
      <AppBar position='fixed' open={open}>
        <Toolbar>
          <IconButton
            color='inherit'
            aria-label='open drawer'
            onClick={() => setOpen(true)}
            edge='start'
            sx={{ mr: 2, display: open ? 'none' : 'inline-flex' }}
          >
            <MenuIcon />
          </IconButton>
          <Box
            sx={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: 'red',

              gap: 1.5,
              minWidth: 0
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              {/* <PrecisionManufacturingIcon /> */}
              <Box>
                <p className={'text-[11px] text-slate-500'}>Welcome,</p>
                <Typography
                  // className={'text-[12px]'}
                  sx={{ fontSize: 14, fontWeight: 400, color: '#1e293b' }}
                  component='span'
                  // variant='h1'
                  // fontWeight={700}
                >
                  Hrituraj Sharma
                </Typography>
              </Box>
            </Box>
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder='Search projects...'
              className='mx-4 max-w-2xl flex-1'
            />
            <Box sx={{ ml: 'auto' }}>
              <Notification />
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer variant='permanent' open={open}>
        <DrawerHeader>
          {open && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                minWidth: 0
              }}
            >
              <PrecisionManufacturingIcon />
              <Typography component='span' fontWeight={700} noWrap>
                Automation
              </Typography>
            </Box>
          )}

          {open && (
            <IconButton
              aria-label='close drawer'
              onClick={() => setOpen(false)}
            >
              {theme.direction === 'rtl' ? (
                <ChevronRightIcon />
              ) : (
                <PanelLeftClose size={20} strokeWidth={1.5} />
              )}
            </IconButton>
          )}

          {!open && (
            <IconButton
              aria-label='open drawer'
              onClick={() => setOpen(true)}
              sx={{ mx: 'auto' }}
            >
              <PrecisionManufacturingIcon />
            </IconButton>
          )}
        </DrawerHeader>

        <Divider />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            height: 'calc(100vh - 64px)',
            overflow: 'hidden'
          }}
        >
          <List
            sx={{
              px: open ? 1 : 0.5,
              flex: 1,
              minHeight: 0,
              overflowY: 'auto',
              scrollbarWidth: 'none',
              '&::-webkit-scrollbar': { display: 'none' }
            }}
          >
            <SideMenuData open={open} />
          </List>
          <Box sx={{ flexShrink: 0 }}>
            <UserAvatar open={open} />
          </Box>
        </Box>
      </Drawer>

      <Box
        component='main'
        sx={{
          flexGrow: 1,
          minWidth: 0,
          px: 2,
          pb: 2,
          pt: '64px'
        }}
      >
        <DetailStripe />
        <VariantCards />
        <ClientCard />
      </Box>
    </Box>
  )
}
