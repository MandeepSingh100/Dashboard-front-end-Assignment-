
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { setAll, addWidget, removeWidget, toggleWidgetInCategory } from './Store';
import initialData from './data/dashoboard.json';
import Dashboard from './components/Dashboard';
import WidgetLibrary from './components/WidgetLibrary';
import Navbar from './components/Navbar';

function App() {
  const dispatch = useDispatch();
  const [showLibrary, setShowLibrary] = useState(false);

  useEffect(() => {
    // initialize store only if not present in localStorage
    const existing = localStorage.getItem('dashboard_state_v1');
    if (!existing) {
      dispatch(setAll(initialData));
    } else {
      // already loaded by store initial state
    }
  }, [dispatch]);

  return (
    <div className="min-h-100vh">
      <Navbar />
      <header className="flex items-center justify-between px-10 py-10">
        <h2 className='font-bold text-2xl'>CNAPP Dashboard</h2>
        <div className='flex flex-row gap-5'>
          <div>
            <button onClick={() => setShowLibrary(s => !s)} className='flex gap-4 items-center bg-white py-1 px-3 border-1 border-gray-300 text-gray-500 rounded-md font-medium cursor-pointer hover:bg-gray-50'>Add Widget
              <div className=' text-2xl'>+</div>
            </button>
          </div>
          <div>
            <svg className='bg-white cursor-pointer hover:bg-gray-50 border-1 border-gray-300 rounded-md' xmlns="http://www.w3.org/2000/svg" fill="#000000" width="40px" height="40px" viewBox="0 0 50 50">
              <path fill="gray" stroke="gray" strokeWidth="0.1"  d="M25 38c-7.2 0-13-5.8-13-13 0-3.2 1.2-6.2 3.3-8.6l1.5 1.3C15 19.7 14 22.3 14 25c0 6.1 4.9 11 11 11 1.6 0 3.1-.3 4.6-1l.8 1.8c-1.7.8-3.5 1.2-5.4 1.2z" />
              <path fill="gray" stroke="gray" strokeWidth="0.1"  d="M34.7 33.7l-1.5-1.3c1.8-2 2.8-4.6 2.8-7.3 0-6.1-4.9-11-11-11-1.6 0-3.1.3-4.6 1l-.8-1.8c1.7-.8 3.5-1.2 5.4-1.2 7.2 0 13 5.8 13 13 0 3.1-1.2 6.2-3.3 8.6z" />
              <path fill="gray" stroke="gray" strokeWidth="0.1"  d="M18 24h-2v-6h-6v-2h8z" />
              <path fill="gray" stroke="gray" strokeWidth="0.1"  d="M40 34h-8v-8h2v6h6z" />
            </svg>
          </div>
          <div className='flex flex-col gap-2'>
           <div className='bg-white cursor-pointer hover:bg-gray-50 text-2xl text-gray-500 border-1 border-gray-300  rounded-md px-[14px] py-[3px]'> ⋮ </div>
          </div>
          <div className='flex gap-2 border-1 bg-white cursor-pointer hover:bg-gray-50 border-indigo-700 items-center px-1 rounded-md'>
            <div className='flex gap-1 items-center'>
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" fill="indigo" stroke="indigo" strokeWidth="2" />
                <path d="M12 7v6l4 2" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className='border- border-indigo-600 h-8'></div>
            </div>
            <p className='text-indigo-900 font-bold'>Last 2 days</p>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="indigo" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>

          </div>
        </div>
      </header>

      <main>
        <Dashboard />
        {showLibrary && <WidgetLibrary onClose={() => setShowLibrary(false)} />}
      </main>
    </div>
  );
}

export default App;
