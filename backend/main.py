from flask import request, jsonify
from config import app, db
from models import Todo


@app.route("/todos", methods=["GET"])
def get_todos():
    todos = Todo.query.all()
    json_todos = list(map(lambda x: x.to_json(), todos))
    return jsonify({"todos": json_todos}), 200


@app.route("/create_todo", methods=["POST"])
def add_todo():
    task = request.json.get("task")
    completed = request.json.get("completed")

    if task is None or completed is None:
        return (
            jsonify(
                {"message": "You must write the task and is completed"}
            ), 400
        )
    new_todo = Todo(task=task, completed=completed)
    try:
        db.session.add(new_todo)
        db.session.commit()
    except Exception as e:
        return jsonify({"message": str(e)}), 400

    return jsonify({"message": "Todo added"}), 201


@app.route("/update_todo/<int:todo_id>", methods=["PATCH"])
def update_todo(todo_id):
    todo = Todo.query.get(todo_id)

    if not todo:
        return jsonify({"message": "Task not found"}), 404

    data = request.json
    todo.task = data.get("task", todo.task)
    todo.completed = data.get("completed", todo.completed)

    db.session.commit()

    return jsonify({"message": "Task updated."}), 200


@app.route("/delete_task/<int:todo_id>", methods=["DELETE"])
def delete_task(todo_id):
    todo = Todo.query.get(todo_id)

    if not todo:
        return jsonify({"message": "Task not found"}), 404

    db.session.delete(todo)
    db.session.commit()

    return jsonify({"message": "Task deleted"}), 200


if __name__ == "__main__":
    with app.app_context():
        db.create_all()

    app.run(debug=True)
