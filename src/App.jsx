
import './App.css'
import { BrowserRouter,Routes, Route } from 'react-router-dom'

import Layout from './Componants/layout/Layout'
import Home from './Componants/Pages/Home/Home'
import About from './Componants/Pages/About/About'
import Service from './Componants/Pages/Service/Service'
import Doctor from './Componants/Pages/Doctor/Doctor'
import Appoinment from './Componants/Pages/Doctor/Appoinment/Appoinment'
import Contact from './Componants/Pages/Contact/Contact'
import Blog from './Componants/Pages/Blog/Blog'
import SingleDoctor from './Componants/Pages/Doctor/SingleDoctor/SingleDoctor'


function App() {

  return (
    <>
      <BrowserRouter>
      <Layout>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/About' element={<About/>}/>
        <Route path='/Service' element={<Service/>}/>
        <Route path='/Doctor' element={<Doctor/>}/>
        <Route path='/Appoinment' element={<Appoinment/>}/>
        <Route path='/Contact' element={<Contact/>}/>
        <Route path='/Blog' element={<Blog/>}/>
        <Route path='/SingleDoctor' element={<SingleDoctor/>}/>


      </Routes>
      </Layout>
      </BrowserRouter> 
    </>
  )
}

export default App;
