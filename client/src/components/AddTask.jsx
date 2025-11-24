import React, { useState } from 'react'
import Api from '../Api'
import { useNavigate } from 'react-router-dom'

function AddTask() {
  const navigate = useNavigate()
  const [taskName, setTaskName] = useState("")
  const [taskDescription, setTaskDescription] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!taskName.trim() || !taskDescription.trim()) {
      alert("Please fill all fields")
      return
    }

    const newTask = { taskName, taskDescription }
    try {
      await Api.post("/", newTask)
      navigate('/')
    } catch (error) {
      console.error("Error adding task:", error)
      alert("Failed to add task. Check your backend URL.")
    }
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Add Task</h2>

      <form className="p-3 border rounded shadow-sm" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Task Name</label>
          <input 
            type="text"
            className="form-control"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            placeholder="Enter task name"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Task Description</label>
          <textarea 
            className="form-control"
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            placeholder="Enter task description"
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Add Task
        </button>
      </form>
    </div>
  )
}

export default AddTask
