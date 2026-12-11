import './style.css';
import {useState} from 'react'

const Todo = () => {
  const [input, setInput] = useState('')
  const [todoItems, setTodoItems] = useState([])
  const [editEnable, setEditEnable] = useState(null)
  function handleEnter(e) {
    if(e.key === 'Enter') {
      addTodoItem();
    }
    /*if(input.trim() !== "") {
      if(e.key === 'Enter') {
        setTodoItems([...todoItems, input])
        setInput('')
      }
    } */
  }
  function handleSubmit() {
    addTodoItem();
    /*
    if(input.trim() !== "") {
      setTodoItems([...todoItems, input])
      setInput('')
    } */
  }

  function handleDelete(item) {
    const filterTodo = todoItems.filter((each) => {
      return each !== item
    })
    setTodoItems(filterTodo)
  }

  function addTodoItem() {

    if(input.trim() !== null) {
      
      if(editEnable !== null) {
      
        let newArray = [...todoItems];
        newArray[Number(editEnable)] = input;
        setTodoItems([...newArray])
        setInput('');

      }

   
      setTodoItems([...todoItems, input])
      setInput('')

    }
  }
  
  return (
    <div className = "">
      <div className = "">
        <input type = "text" className = "w-full border" placeholder = "Enter your todo"
        value = {input}
        onChange = {(e) => setInput(e.target.value)}
        onKeyDown={(e) => handleEnter(e)}
        
        ></input>
        <div className = "mt-2 flex gap-2">
          <button onClick = {handleSubmit} className = "border p-1 rounded">Submit</button>
          <button onClick = {() => setInput('')} className = "border p-1 rounded">Cancel</button>

        </div>
      </div>

      <div className = "">
        <p className = "">Double click on todo to toggle completion status</p>
        <div className = "flex flex-col gap-2">
          {todoItems.map((item, index) => (
            <div key = {index} className = "flex justify-between border p-1 rounded">
              <p className = "">{item}</p>
              <div className = "flex gap-2">
                <button onClick = {() => {setEditEnable(index); setInput(item)}} className = "border p-1">Edit</button>
                <button onClick = {() => handleDelete(item)} className = "border p-1">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Todo