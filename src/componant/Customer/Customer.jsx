import React from 'react';

const Customer = ({ customer, cardHandle}) => {
    
    return (
        <div>
            <a href='#' onClick={()=>{cardHandle(customer)}}>
            <div className="card bg-base-100 p-5 shadow-md">
                <div className='flex justify-between items-center'>
                    <h2 className='text-md text-[#001931] font-semibold'>{customer.title}</h2>
                    <button className='btn bg-[#B9F8CF] text-[#0B5E06]'>{customer.status}</button>
                </div>
                <p className='text-gray-500 text-sm mb-3'>{customer.description}</p>
                <div className='flex justify-between items-center text-sm'>
                    <div className='flex justify-between items-center gap-2'>
                        <h5 className='text-[#627382]'>{customer.id}</h5>
                        <h5 className='text-[#F83044] font-semibold'>{customer.priority}</h5>
                    </div>
                    <div className='flex justify-between items-center gap-2 text-[#627382]'>
                        <h5>{customer.customer}</h5>
                        <h5>1/15/2024</h5>
                    </div>
                </div>
            </div>
        </a>
        </div>
        
    );
};

export default Customer;