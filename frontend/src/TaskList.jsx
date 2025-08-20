import { useState } from "react"

function TaskList({ completed, createdAt, task, id, updateCallback }) {
    const [isChecked, setIsChecked] = useState(completed)
    const toggleCompleted = async () => {
        setIsChecked(prev => !prev)
        const data = {
            task,
            completed: !completed,
        }
        try {
            const options = {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
            const response = await fetch(`http://127.0.0.1:5000/update_todo/${id}`, options)
            if (response.status === 200) {
                updateCallback()
            } else {
                console.error(error)
            }
        } catch (error) {
            alert(error)
        }
    }

    const onDelete = async () => {
        try {
            const options = {
                method: "DELETE"
            }
            const response = await fetch(`http://127.0.0.1:5000/delete_task/${id}`, options)
            if (response.status === 200) {
                updateCallback()
            } else {
                console.log("Failed to delete")
            }
        } catch (error) {
            alert(error)
        }

    }

    return (
        <div className="task">

            <p style={completed ? { textDecoration: "line-through" } : {}}>{task}</p>

            <div className="close" onClick={onDelete}>&times;</div>

            <input type="checkbox" class="checkbox" onChange={toggleCompleted} checked={isChecked} />

        </div>
    )
}

export default TaskList
