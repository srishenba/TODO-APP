import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Api from '../Api'

function Updatetask() {

  const { id } = useParams()
  const navigate = useNavigate()

  const [taskName, setTaskName] = useState("")
  const [taskDescription, setTaskDescription] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await Api.get(`/${id}`)
        setTaskName(res.data.taskName)
        setTaskDescription(res.data.taskDescription)
      } catch (err) {
        alert("Failed to load task")
      }
      setLoading(false)
    }
    fetchTask()
  }, [id])

  const handleUpdate = async (e) => {
    e.preventDefault()

    try {
      await Api.put(`/${id}`, {
        taskName,
        taskDescription,
      })
      alert("Task updated successfully!")
      navigate("/")
    } catch (err) {
      alert("Update failed")
    }
  }

  if (loading) return <p className="text-center mt-5">Loading...</p>

  return (
    <div className="container mt-4">

      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow-sm">
            <div className="card-body">

              <h3 className="text-center mb-3 fw-bold">Update Task</h3>

              <form onSubmit={handleUpdate}>

                <div className="mb-3">
                  <label className="form-label">Task Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={taskName}
                    onChange={(e) => setTaskName(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Task Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={taskDescription}
                    onChange={(e) => setTaskDescription(e.target.value)}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-success w-100">
                  Update Task
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Updatetask
