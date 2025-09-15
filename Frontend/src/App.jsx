import { useEffect, useState } from 'react'
import BloodForm from '../components/BloodForm'
import Card from '../components/Card'
import Header from '../components/Header'
import Footer from '../components/Footer'

function App() {
  const [Blood, setBlood] = useState([])
  const [searchtext, setSearchtext] = useState("") 

  const fetchRecords = async () => {
    try {
      const res = await fetch("http://localhost:4000/blood")
      const data = await res.json()
      setBlood(data)
    } catch (error) {
      console.error("Fetch Error:", error)
    }
  }

  useEffect(() => {
    fetchRecords()
  }, [])

  return (
    <div className='bg-gray-100 min-h-screen'>
      <Header />
      
      <div className="p-4 flex justify-end">
        <input
          type="text"
          placeholder="Search by blood group"
          value={searchtext}
          onChange={(e) => setSearchtext(e.target.value)}
          className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400"
        />
      </div>

      <Card Blood={Blood} fetchRecords={fetchRecords} searchtext={searchtext} />
      <BloodForm fetchRecords={fetchRecords} />
      <Footer />
    </div>
  )
}

export default App
