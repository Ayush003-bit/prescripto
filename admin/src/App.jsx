
 import React from 'react'
 import Login from './Pages/Login'
 import { ToastContainer} from 'react-toastify';
 import 'react-toastify/dist/ReactToastify.css';
import { useContext } from 'react';
import { AdminContext } from './Context/AdminContext';
import { Navbar } from './Components/Navbar';
import Sidebar from './Components/Sidebar';
import {Routes, Route} from 'react-router-dom'
import Dashboard from './Pages/Admin/Dashboard';
import AllAppointment from './Pages/Admin/AllAppointment';
import AddDoctor from './Pages/Admin/AddDoctor';
import DoctorsList from './Pages/Admin/DoctorsList';
import { DoctorContext } from './Context/DoctorContext';
import DoctorsAppointments from './Pages/Doctor/DoctorsAppointment';
import DoctorsDashboard from './Pages/Doctor/DoctorsDashboard';
import DoctorsProfile from './Pages/Doctor/DoctorsProfile';

 export function App() {

   const {aToken} = useContext(AdminContext);
   const {dToken} = useContext(DoctorContext);

      return aToken || dToken ?(
        <div className='bg-[#F8F9FD]'>

       
       <ToastContainer/>
       <Navbar/>

          <div className='flex items-start'>
             <Sidebar/>

             <Routes>
                <Route path='/' element={<></>} />
                /* Admin */
                <Route path='/admin-dashboard' element={<Dashboard/>} />
                <Route path='/all-appointments' element={<AllAppointment/>} />
                <Route path='/add-doctor' element={<AddDoctor/>} />
                <Route path='/doctor-list' element={<DoctorsList/>} />

                /* Doctors */

                    <Route path='/doctors-appointments' element={<DoctorsAppointments/>} />
                     <Route path='/doctors-dashboard' element={<DoctorsDashboard/>} />
                      <Route path='/doctors-profile' element={<DoctorsProfile/>} />
                 
             </Routes>
          </div>

        </div>

        
      ) : (
        <>
        <Login/>
       <ToastContainer/>
        </>
      )
 }

 export default App