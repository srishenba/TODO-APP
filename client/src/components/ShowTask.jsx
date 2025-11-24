import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import Api from '../Api'

function ShowTask() {

  const { id } = useParams()
  const navigate = useNavigate()

  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await Api.get(`/${id}`)
        setTask(res.data)
      } catch (err) {
        setError("Failed to load task")
      }
      setLoading(false)
    }
    fetchTask()
  }, [id])

  const handleDelete = async () => {
    try {
      await Api.delete(`/${id}`)
      alert("Task Deleted Successfully!")
      navigate("/")
    } catch (err) {
      alert("Delete failed")
    }
  }

  if (loading) return <p className="text-center mt-5">Loading task details...</p>
  if (error) return <p className="text-center text-danger mt-5">{error}</p>

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow-sm">
            <div className="card-body">

              <h3 className="fw-bold">{task.taskName}</h3>
              <p className="text-muted mt-2">{task.taskDescription}</p>

              <div className="d-flex gap-2 mt-3">
                <Link to={`/update/${task._id}`} className="btn btn-warning w-50">
                  Update
                </Link>
                <button onClick={handleDelete} className="btn btn-danger w-50">
                  Delete
                </button>
              </div>

              <button 
                className="btn btn-secondary mt-3 w-100"
                onClick={() => navigate("/")}
              >
                Back to Tasks
              </button>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default ShowTask
