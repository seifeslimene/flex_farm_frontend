import Home from '../pages/Home';
// import Services from '../pages/Services';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Contact from '../pages/Contact';
import MachineOwners from '../pages/MachineOwners/MachineOwners';
import MachineOwDetails from '../pages/MachineOwners/MachineOwDetails';
import About from '../components/About/About.jsx';
import MyAccount from '../Dashboard/user-account/MyAccount';
import Dashboard from '../Dashboard/machineOw-account/Dashboard';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

const Routers = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/home' element={<Home />} />
      <Route
        path='/find-a-machine-or-machine-owner/'
        element={<MachineOwners />}
      />
      <Route path='/find-a-machine-owner/' element={<MachineOwners />} />
      <Route path='/find-a-machine/' element={<MachineOwners />} />
      <Route path='/find-a-machine-owner/:id' element={<MachineOwDetails />} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Signup />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/about-us' element={<About />} />
      {/* <Route path='/services' element={<Services />} /> */}
      <Route
        path='/users/profile/me'
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <MyAccount />
          </ProtectedRoute>
        }
      />
      <Route
        path='/machineOwners/profile/me'
        element={
          <ProtectedRoute allowedRoles={['machineOwner']}>
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default Routers;
