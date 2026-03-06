
import { Suspense} from 'react'
import './App.css'
import Customers from './componant/Customers/Customers'
import Footer from './componant/Footer'
import Navbar from './componant/Navbar'

//Loaded json data;
const fetchJsonData = async () => {
  const res = await fetch('tickets.json');
  return res.json()
}
const customersPromise = fetchJsonData()

function App() {
  return (
    <>
      <div className='bg-[#F5F5F5]'>
        <Navbar></Navbar>
        <Suspense fallback={<span className="loading loading-spinner text-success "></span>}>
          <Customers 
          customersPromise={customersPromise}></Customers>
        </Suspense>
        <Footer></Footer>
      </div>
    </>
  )
}

export default App
