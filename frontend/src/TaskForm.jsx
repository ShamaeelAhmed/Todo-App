import { useState, useRef } from "react"

function TaskForm({ updateCallback }) {
    const inputRef = useRef(null)

    const onSubmit = async (e) => {
        e.preventDefault()
        if (!inputRef.current.value) {
            return
        }


        const data = {
            task: inputRef.current.value,
            completed: false,
        }

        const url = "http://127.0.0.1:5000/create_todo"
        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }
        const response = await fetch(url, options)
        if (response.status !== 201) {
            const data = await response.json()
            alert(data.message)
        } else {

            inputRef.current.value = ""
            updateCallback()
        }


    }


    return (
        <form onSubmit={onSubmit}>
            <input ref={inputRef} type="text" name='writeTask' id='writeTask' placeholder='Write your task' />
            <button type='submit'>Add</button>
        </form>
    )
}

export default TaskForm
