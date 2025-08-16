
import { Route, Routes } from 'react-router-dom'
import './App.css'
import LeadPage from './Pages/LeadPage'
function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<LeadPage/>}/>
    </Routes>
    </>
  )
}

export default App
