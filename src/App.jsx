import React from 'react'
import Component from './Component'
import { Route, Routes } from 'react-router-dom'
import SuccessPage from './SuccessPage'
export default function App() {
  return (
    <>
      <Routes>
        <Route path="/questions" element={
          <>
          <div className='overflow-x-hidden'>
          <Component />
          </div>
          </>
          } />
            <Route path='/success' element={<SuccessPage />}/>

      </Routes>
    </>
  )
}
