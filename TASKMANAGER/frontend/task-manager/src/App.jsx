import React from 'react'

import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import Login from '../src/pages/Auth/Login';
import SignUp from './pages/Auth/SignUp';
import Dashboard from './pages/admin/Dashboard';
import ManageTask from './pages/admin/ManageTask';
import CreateTask from './pages/admin/CreateTask';
import ManageUsers from './pages/admin/ManageUsers';
import UserDashboard from './pages/user/UserDashboard';
import MyTasks from './pages/user/MyTasks';
import ViewTaskDetails from './pages/user/ViewTaskDetails';
import PrivateRouter from '../src/routers/PrivateRouter'
const App = () => {
  return (
    <div >
      <Router>
        <Routes>
          <Route path="/login" element= {<Login></Login>}/>
          <Route path="/signup" element= {<SignUp></SignUp>}></Route>
          
          {/* Admin Routes */}

          <Route element={<PrivateRouter allowedRoles = {["admin"]} />}>

            <Route path='/admin/dashboard' element={<Dashboard></Dashboard>}></Route>
            <Route path='/admin/tasks' element={<ManageTask></ManageTask>}></Route>
            <Route path='/admin/create-task' element={<CreateTask></CreateTask>}></Route>
            <Route path='/admin/users' element={<ManageUsers></ManageUsers>}></Route>

          </Route>

          {/* User Routes */}


          <Route element={<PrivateRouter allowedRoles = {["admin"]} />}>

            <Route path='/user/dashboard' element={<UserDashboard></UserDashboard>}></Route>
            <Route path='/user/tasks' element={<MyTasks></MyTasks>}></Route>
            <Route path='/user/task-details/:id' element={<ViewTaskDetails></ViewTaskDetails>}></Route>
            

          </Route>



        </Routes>
      </Router>
    </div>
  )
}

export default App
