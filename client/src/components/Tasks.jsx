import React, { useEffect, useState } from 'react'
import Task from './Task.jsx'
import Api from '../Api.jsx'
import { Link } from 'react-router-dom'

function Tasks() {

  const [task, setTask] = useState()

  const Taskdata = async () => {
    try {
      const fetchData = await Api.get("/")

      if (Array.isArray(fetchData.data.tasks)) {
        setTask(fetchData.data.tasks)
      } else if (Array.isArray(fetchData.data)) {
        setTask(fetchData.data)
      } else {
        setTask([])
      }
    } catch (error) {
      console.error(error)
      setTask([])
    }
  }

  const handleDelete = async (taskId) => {
    await Api.delete(`/${taskId}`)
    setTask((prevTasks) => prevTasks.filter((t) => t._id !== taskId))
  }

  useEffect(() => {
    Taskdata()
  }, [])

  return (
    <>
      <div className="container mt-4">

        {/* Header Section */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="fw-bold">My Todo App</h2>

          <Link to="/addtask" className="btn btn-primary">
            Add Task
          </Link>
        </div>

        {/* Tasks List */}
        <div className="row">
          {task.length === 0 ? (
            <p className="text-muted">No tasks available. Add your first task!</p>
          ) : (
            task.map((t) => (
              <div className="col-md-6 mb-3" key={t._id}>
                <Task
                  taskId={t._id}
                  taskName={t.taskName}
                  handleDelete={handleDelete}
                />
              </div>
            ))
          )}
        </div>

      </div>
    </>
  )
}

export default Tasks
