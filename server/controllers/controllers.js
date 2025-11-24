const Task = require('../models/models.js');

// ==================== GET ALL TASKS ====================
const getAllTask = async (req, res) => {
  try {
    const tasks = await Task.find();
    return res.status(200).json(tasks); // Always return array
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server Error" });
  }
};

// ==================== GET SINGLE TASK ====================
const Singletask = async (req, res) => {
  const { id } = req.params;
  try {
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ message: "Task Not Found" });
    }
    return res.status(200).json(task);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server Error" });
  }
};

// ==================== CREATE TASK ====================
const Createtask = async (req, res) => {
  const { taskName, taskDescription } = req.body;

  try {
    const task = new Task({ taskName, taskDescription });
    await task.save();

    return res.status(201).json(task);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server Error" });
  }
};

// ==================== UPDATE TASK ====================
const UpdateTask = async (req, res) => {
  const { id } = req.params;
  const { taskName, taskDescription } = req.body;

  try {
    const task = await Task.findByIdAndUpdate(
      id,
      { taskName, taskDescription },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task Not Found" });
    }

    return res.status(200).json({
      message: "Task Updated Successfully",
      task
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server Error" });
  }
};


const deletetask = async (req, res) => {
  const { id } = req.params;

  try {
    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({ message: "Task Not Found" });
    }

    return res.status(200).json({ message: "Task Deleted Successfully" });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { 
  getAllTask, 
  Singletask, 
  Createtask, 
  deletetask, 
  UpdateTask 
};
