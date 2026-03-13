    import { useState } from "react"

const Event = () => {

const [name,setName] = useState("")

const handleChange = (e) => {
    console.log(e.target.value);
    
}

    const handleClick = () => {
alert("Salam")
    }
const handleSimbut = (e) => {
    e.preventDefault()
    alert("Проект успешно отправлен")
}
const handleChanged  = (e) => {
    setName(e.target.value)
    }
  return (
    <div>
        <input type="text" placeholder="Напишите свое имя" onChange={handleChange}/>
        <button onClick={handleClick}>add</button>

        <form onSubmit={handleSimbut}>
            <input type="text" placeholder="напишите любое слово" onChange={handleChanged} value={name}/>
            <button type="simbut">app</button>
            <h1>{name}</h1>
        </form>
    </div>
  )
}

export default Event