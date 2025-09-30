
import React, { useState } from 'react';

export default function AddWidgetModal({ onClose, onAdd }){
  const [name, setName] = useState('');
  const [text, setText] = useState('');

  return (
    <div className="modal">
      <div className="box">
        <h4 className='font-bold text-xl'>Add Widget</h4>
        <div className='widgets'>
          <label>Widget name</label>
          <input className="search-input border-dashed" value={name} onChange={e=>setName(e.target.value)} placeholder="Name" />
          <label>Widget text</label>
          <textarea className="search-input" rows={4} value={text} onChange={e=>setText(e.target.value)} placeholder="Text" />
        </div>
        <div style={{display:'flex', gap:8, justifyContent:'flex-end', marginTop:8}}>
          <button className='bg-gray-200 py-1 px-2 rounded-md' onClick={onClose}>Cancel</button>
          <button className=' rounded-md py-1 px-3 bg-indigo-900 text-white' onClick={()=>{ if(name.trim()){ onAdd(name,text); } }}>Add</button>
        </div>
      </div>
    </div>
  );
}
