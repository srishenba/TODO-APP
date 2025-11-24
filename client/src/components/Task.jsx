import React from 'react'
import { Link } from 'react-router-dom'

function Task({ taskId, taskName, handleDelete }) {
  return (
    <div className="card p-3 mb-3 shadow-sm">

      {/* Task Title */}
      <Link to={`/showtask/${taskId}`} className="text-decoration-none">
        <h4 className="fw-bold text-primary text-decoration-underline">
          {taskName}
        </h4>
      </Link>

      {/* Action Buttons */}
      <div className="d-flex gap-2 mt-3">
        <Link 
          to={`/update/${taskId}`} 
          className="btn btn-warning btn-sm w-50"
        >
          Update
        </Link>

        <button
          onClick={() => handleDelete(taskId)}
          className="btn btn-danger btn-sm w-50"
        >
          Delete
        </button>
      </div>

    </div>
  )
}

export default Task
