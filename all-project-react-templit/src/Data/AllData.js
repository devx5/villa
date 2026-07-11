import React, { createContext, useEffect , useState } from 'react'
import axios from 'axios';
const apiValue = createContext();

function AllData({children}) {
    const [text, setText] = useState([]);
useEffect(()=>{
    axios.get("https://dummyjson.com/products")
       .then((element)=>{
            setText(element.data.products)
        })
})
  return (
    <div>
        <apiValue.Provider value={text}>
        {children}
        </apiValue.Provider>
    </div>
  )
}

export{ AllData, apiValue };
