import { useState } from "react";

const Card = () => {

const [name,setName] = useState("")

    const handleClick = () => {
        console.log("clicked");
        
    }
    const handleChange = (e) => {
        setName(e.target.value)
            
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("sumbit");
    }
  return (
    <div>
        <button onClick={handleClick}>click me</button>
        <input type="text" placeholder="enter you name" onChange={handleChange} value={name} />
        <h1>{name}</h1>


        <form onSubmit={handleSubmit}>
            <input type="text" />
            <button type="sumbit">add</button>
        </form>
    </div>
  )
}

export default Card