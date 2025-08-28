import { useState } from 'react'
import { Routes,Route } from 'react-router-dom'
import './App.css'

import Page from './components/page.jsx'
import Home from './components/Home/Home.jsx'
import ManageTasks from './components/Tasks/Tasks.jsx'

function App() {

  return (
    <>
      <Routes>
        <Route path = "/" element = {<Page />}>
          <Route path = "/" element = {<Home />} />
          <Route path = "/tasks" element = {<ManageTasks />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
