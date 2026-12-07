import axios from "axios";
import { useEffect, useState } from 'react';

const App = () => {

  const [UserData, setUserData] = useState([])
  const [index, setindex] = useState(1)
  const getData = async () => {

    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=32`
    )
    setUserData(response.data)
    console.log(response.data);

  }
  useEffect(function () {
    getData()
  }, [index])

  let Show_images = <h3 className="text-2xl scrollbar-none translate-x-1">Loading.......</h3>

  if (UserData.length > 0) {
    Show_images = UserData.map(function (elm) {
      return <div key={elm.id} className="w-40 h-42 object-center m-2">
        <img loading="lazy" src={elm.download_url} alt="images" className="w-full h-36 rounded-2xl" />
        <h2 className=" font-semibold">{elm.author}</h2>
      </div>
    })
  }


  return (
    <div className="bg-black p-4 h-[20%] text-amber-50 w-full flex flex-col justify-center items-center">
      <button
        onClick={getData} className="bg-green-400 active:scale-95 cursor-pointer px-5 mb-3 rounded py-2">Get Data
      </button>
      <div className=" flex flex-row w-full h-[80%] gap-2 flex-wrap overflow-auto">
        {Show_images}
      </div>
      <div className="flex justify-center items-center gap-4 m-3"
      >
        <button className="text-black font-bold rounded border-r-2 bg-amber-400 px-4 py-1.5  cursor-pointer active:scale-95"
          style={{ opacity: index == 1 ? 0.5 : 1 }}
          onClick={() => {
            if (index > 1) {
              setindex(index - 1)
              setUserData([])
            }
          }
          }
        >Prev</button >
        <h1>Page {index}</h1>
        <button className=" cursor-pointer active:scale-95 font-bold rounded bg-amber-400 text-black px-4 py-1.5"
          onClick={() => {
            setindex(index + 1)
            setUserData([])
          }}>Next</button>
      </div>
    </div>
  )
}

export default App