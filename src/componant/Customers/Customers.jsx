import React, { use, useState } from 'react';
import Customer from '../Customer/Customer';
import leftImg from '../../assets/vector1.png'

const Customers = ({ customersPromise }) => {
    const [selected, setSelected] = useState([])
    const [solvedTask, setSolvedTask] = useState([])
    const cardHandle = (cust) => {
        const selectedData = [...selected, cust];
        setSelected(selectedData)
    }
    const solvingTaslHandle = (task) => {
        const newTask = [...solvedTask, task]
        setSolvedTask(newTask)
        const removeTask = selected.filter(item => item.id !== task.id)
        setSelected(removeTask)
    }
    const customersData = use(customersPromise)
    return (
        <div>
            <div className='hero text-center w-11/12 mx-auto flex md:flex-row flex-col gap-3 py-5 md:py-10'>
                <div
                    className='relative overflow-hidden md:p-20 py-10 w-full flex-1 rounded-md bg-gradient-to-r from-[#632EE3] to-[#9F62F2] flex flex-col  items-center justify-center'
                >

                    <div
                        className='absolute inset-y-0 left-0 w-1/2 bg-no-repeat bg-left bg-contain pointer-events-none'
                        style={{ backgroundImage: `url(${leftImg})` }}
                    />
                    <div
                        className='absolute inset-y-0 right-0 w-1/2 bg-no-repeat bg-right bg-contain -scale-x-100 pointer-events-none'
                        style={{ backgroundImage: `url(${leftImg})` }}
                    />
                    <div className='relative z-10'>
                        <p className='text-white font-medium'>In-Progress</p>
                        <span className='text-white text-4xl font-bold'>{selected.length}</span>
                    </div>
                </div>

                <div
                    className='relative overflow-hidden md:p-20 py-10 w-full flex-1 rounded-md bg-gradient-to-r from-[#54CF68] to-[#00827A] flex flex-col items-center justify-center'
                >
                    <div
                        className='absolute inset-y-0 left-0 w-1/2 bg-no-repeat bg-left bg-contain pointer-events-none'
                        style={{ backgroundImage: `url(${leftImg})` }}
                    />
                    <div
                        className='absolute inset-y-0 right-0 w-1/2 bg-no-repeat bg-right bg-contain -scale-x-100 pointer-events-none'
                        style={{ backgroundImage: `url(${leftImg})` }}
                    />
                    <div className='relative z-10'>
                        <p className='text-white font-medium'>Resolved</p>
                        <span className='text-white text-4xl font-bold'>{solvedTask.length}</span>
                    </div>
                </div>
            </div>
            <div className='w-11/12 mx-auto flex flex-col-reverse  md:flex-row gap-5'>
                <div className='flex-3/4'>
                    <h2 className='text-2xl text-[#34485A] font-semibold my-3'>Customer Tickets</h2>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                        {
                            customersData.filter(customer => !selected.find(slect => slect.id === customer.id) && !solvedTask.find(solv => solv.id === customer.id)).map(customer => <Customer 
                                    cardHandle={cardHandle}
                                    key={customer.id}
                                    customer={customer}></Customer>
                                )
                        }
                    </div>
                </div>
                <div className='md:mt-0 mt-5 flex-1/4'>

                    <h2 className='text-2xl text-[#34485A] font-semibold my-3'>Task Status {selected.length}</h2>
                    {
                        selected.map(custom => <div className='card bg-base-100 p-5 shadow-md space-y-3'>
                            <h2>{custom.customer}</h2>
                            <button onClick={() => { solvingTaslHandle(custom) }} className='btn w-full bg-[#02A53B] text-white'>Complete</button>
                        </div>)
                    }
                    <div>
                        <h5 className='mt-5 font-semibold text-xl text-[#001931]'>Resolved Task :  {solvedTask.length}</h5>
                        {
                            solvedTask.map(task => (<div className='flex justify-between items-center border-t-2 border-gray-300 mt-3'>
                                <p className='text-[#627382]'> {task.customer}</p>
                                <p className='text-green-300 font-bold'>Done</p>
                            </div>)
                            )
                        }
                        <p className='md:border-0 border-b-2 border-gray-200 mt-8'></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Customers;