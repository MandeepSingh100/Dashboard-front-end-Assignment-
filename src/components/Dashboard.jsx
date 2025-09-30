
import React from 'react';
import { useSelector } from 'react-redux';
import Category from './Category';

export default function Dashboard(){
  const data = useSelector(s => s.dashboard);

  return (
    <div className=" border-1 border-gray-100 bg-gray-100 rounded-3xl my-[-20px]  mx-[20px]">
      <div className="flex flex-col gap-5">
        {data.categories.map(cat => (
          <Category key={cat.id} category={cat} />
        ))}
      </div>
    </div>
  );
}
