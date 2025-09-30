
import React from 'react';
import { useDispatch } from 'react-redux';
import { removeWidget } from '../Store';
export default function Widget({ widget, categoryId }) {
  const dispatch = useDispatch();
  const handleRemove = () => {
    if (window.confirm('Remove widget?')) {
      dispatch(removeWidget({ categoryId, widgetId: widget.id }));
    }
  };

  return (
    <div className=" relative border-1 border-gray-200 bg-white w-[420px] h-30 rounded-xl">
      <div className='px-4 py-2'>
        <div className="absolute right-2 top-1 opacity-0 hover:opacity-100" onClick={handleRemove}>✕</div>
        <strong>{widget.name}</strong>
        <div>{widget.text}
        </div>
      </div>
    </div>
  );
}
