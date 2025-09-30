
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addWidget, removeWidget } from '../Store';
import { v4 as uuidv4 } from 'uuid';
import Widget from './Widget';
import AddWidgetModal from './AddWidgetModal';

export default function Category({ category }) {
  const dispatch = useDispatch();
  const [showAdd, setShowAdd] = useState(false);

  const handleAdd = (name, text) => {
    const wid = { id: uuidv4(), name, text };
    dispatch(addWidget({ categoryId: category.id, widget: wid }));
  };

  return (
    <>

      <div className="mx-13">
        <h3><strong>{category.title}:</strong></h3>
       <div className='flex'>
         <div className="flex flex-row gap-5">
          {category.widgets.map(w => (
            <Widget key={w.id} widget={w} categoryId={category.id} />
          ))}
        </div>
        <div className='bg-white w-[420px] mx-5 border-1 border-gray-200 rounded-xl flex items-center justify-center'>
          <button className="border-1 border-gray-300 bg-white text-gray-500 px-4 py-1  cursor-pointer rounded-md" onClick={() => setShowAdd(true)}>+ Add Widget</button>
        </div>
       </div>

        {showAdd && <AddWidgetModal onClose={() => setShowAdd(false)} onAdd={(n, t) => { handleAdd(n, t); setShowAdd(false); }} />}
      </div>
    </>
  );
}
