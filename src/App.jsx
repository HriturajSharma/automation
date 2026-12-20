import { useState } from 'react'
import SideMenu from './components/SideManu.jsx'
import AuthPage from './pages/AuthPage.jsx'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <>
      {isLoggedIn ? (
        <SideMenu />
      ) : (
        <AuthPage onLogin={() => setIsLoggedIn(true)} />
      )}
    </>
  )
}

export default App