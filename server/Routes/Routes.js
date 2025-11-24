const express = require('express');
const {getAllTask,Singletask,Createtask,UpdateTask,deletetask}=require('../controllers/controllers.js')
const taskRoutes=express.Router()
    
taskRoutes.get ('/',getAllTask)
taskRoutes.post ('/',Createtask)
taskRoutes.get('/:id',Singletask)
taskRoutes.put('/:id',UpdateTask)
taskRoutes.delete('/:id',deletetask)

module.exports=taskRoutes

       
