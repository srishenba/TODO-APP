import './App.css'
import { BrowserRouter, Route, Routes} from 'react-router-dom'
import Tasks from './components/Tasks.jsx'
import ShowTask from './components/ShowTask.jsx'
import Updatetask from './components/Updatetask.jsx'
import AddTask from './components/AddTask.jsx'
function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Tasks/>}/>
      <Route path='/update/:id' element={<Updatetask/>}/>
      <Route path='/addtask' element={<AddTask/>}/>
      <Route path='/showtask/:id' element={<ShowTask/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
