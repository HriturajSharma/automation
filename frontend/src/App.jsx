import { useState } from 'react'
import SideMenu from './components/SideManu.jsx'
// import { customeAxios } from './helper/Interceptor.js'
import AuthPage from './pages/AuthPage.jsx'


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <>
    {/* {customeAxios} */}
      {isLoggedIn ? (
        <SideMenu />
      ) : (
        <AuthPage onLogin={() => setIsLoggedIn(true)} />
      )}
    </>
  )
}

export default App