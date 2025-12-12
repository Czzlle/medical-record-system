import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './views/Login/Login'
import DefaultLayout from './layout/DefaultLayout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<DefaultLayout />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
