import api from "../services/api"
import { useEffect, useState } from "react"


function Home() {
  const [data, setData] = useState(null)

  useEffect(() => {
    const getData = async () => {
      const res = await api.get('/me/')
      setData(res.data)
    }
    getData()
  }, [])



  return (
    <div>
      {data && (<h1>Assalomu alaykum {data.first_name}</h1>)}
    </div>
  )
}

export default Home