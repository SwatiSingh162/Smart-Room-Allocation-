import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import AddListing from './pages/AddListing'
import RenterPreferences from './pages/RenterPreferences'
import MatchResults from './pages/MatchResults'
import RoomDetails from './pages/RoomDetails'


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/add-listing" element={<AddListing />} />
        <Route path="/preferences" element={<RenterPreferences />} />
        <Route path="/results" element={<MatchResults />} />
        <Route path="/room/:id" element={<RoomDetails />} /> 

      </Routes>
    </>
  )
}

export default App  