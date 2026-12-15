import CircularProgress from '@mui/material/CircularProgress';
import SideMenu from "./components/SideManu.jsx";

function App() {
  return (
    <div>App
      <SideMenu/>
      <CircularProgress aria-label="Loading…" />
    </div>
  )
}

export default App