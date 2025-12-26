import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg' 
import './App.css'
import { TableList } from './TablePost'
function App() {
  
  return (
    <>
      <h1 style={{textAlign: 'center', }}>TODO LIST</h1>
        <TableList/>
    </>
  )
}
export default App;