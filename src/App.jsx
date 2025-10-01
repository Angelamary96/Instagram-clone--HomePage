import React from 'react'
import Sidebar from './Sidebar' 
import Feed from './Feed'
import Suggestions from './Suggestions'
function App() {
  return (
    <section className="d-flex vh-100"> 
      <div className="w-20"><Sidebar/></div>
      <div className='w-50'><Feed/></div>
      <div className='w-30'><Suggestions/> </div>
    </section>
  )
}

export default App