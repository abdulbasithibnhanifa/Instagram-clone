import React from 'react';
import Sidebar from './components/Sidebar';
import Feed from './components/Feed';
import Suggestions from './components/Suggestions';

function App() {
  return (
    <div className='d-flex vh-100'>
      <div className="w-20 d-none d-md-block" style={{ width: '250px' }}>
        <Sidebar />
      </div>
      <div className="flex-grow-1 d-flex justify-content-center">
        <Feed />
      </div>
      <div className="w-30 d-none d-lg-block" style={{ width: '350px' }}>
        <Suggestions />
      </div>
    </div>
  )
}

export default App;