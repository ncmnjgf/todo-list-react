import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [todolist, settodolist] = useState([]);

  let savetodolist = (event) => {
    let toname = event.target.toname.value;
    if (!todolist.includes(toname)) {
      let finaltodo = [...todolist, toname];
      settodolist(finaltodo);

    } else {
      alert("To-Do-List Already Exists.... ");
    }
    event.preventDefault();
  }
  let list=todolist.map((value,index)=>{
        return(
      
      <ToDolistitems value={value} key={index} indexNumber={index}
      todolist={todolist} settodolist={settodolist}/>
    )                                       

  })
  

  return (
    <div className='App'>
      <h1>To-Do-List</h1>
      <form onSubmit={savetodolist}>
        <input type='text' name='toname'></input> <button>Save</button>
      </form>

      <div className='outerdiv'>
        <ul>
        {list}
        </ul>
      </div>
    </div>
  )

}

export default App

function ToDolistitems ({value,indexNumber,todolist,settodolist}){
let[status,setstatus]=useState(false)
  let deleterow=()=>{
    // alert(indexNumber)=> we gwt indx num
    let finalData = todolist.filter((v,i)=>i!=indexNumber)
    settodolist(finalData);
  }
  let checkstatus=()=>{
setstatus(!status);

  }
  return(
    <li className={(status)?'completetodo' :''}onClick={checkstatus}>{indexNumber+1+")  "}{value}<span onClick={deleterow}>&times;</span></li>
  )

}
