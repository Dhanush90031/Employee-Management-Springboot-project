import React from 'react'
import ListEmployeeComponent from './ListEmployeeComponent'
import HeaderComponent from '../../HeaderComponent'
import FooterComponent from '../../FooterComponent'
import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import EmployeeComponent from '../../EmployeeComponent'

const App = () => {
  return (
    <div>
      <BrowserRouter>
     
      <HeaderComponent/>
      <Routes>
        <Route path='/' element={<ListEmployeeComponent/> }></Route>
         <Route path='/employees' element={<ListEmployeeComponent/> }></Route>
         <Route path='/add-employee' element={<EmployeeComponent/>}></Route>
         <Route path='/edit-employee/:id' element={<EmployeeComponent/>}></Route>
      </Routes>
 
<FooterComponent/> 
 </BrowserRouter> 
    </div>
  )
}

export default App
