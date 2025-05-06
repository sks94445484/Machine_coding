
import React,{useState} from 'react'
import "./AppSmart.css"
import Button from "./components/Button.jsx"
const AppSmart = () => {
  const [obj,setObj] = useState([])
  return (
  <div
    className={`main`}
  >
    <div
      className = {`body1`}
    >
      <h1
        className = {`title`}
      >JSON CONVERTER</h1>
      <Button>{`+ Add element`}</Button>
      <div>

      </div>
    </div>
    {/*  */}
    <div
      className={`body2`}
    >
      <textarea readOnly value={JSON.stringify(obj,null,2)} 
        className={`textarea`}
      />
    </div>
  </div>
  )
}

export default AppSmart

/* 
{
a:{}
}
*/