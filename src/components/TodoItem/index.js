import './index.css'

const TodoItem = props => {
  const {todoDetails, deleteTodo} = props
  const {title, id} = todoDetails

  const onClickDelete = () => {
    deleteTodo(id)
  }

  return (
    <li className="each-todo-card">
      <p className="todo-name">{title}</p>
      <button className="button" type="button" onClick={onClickDelete}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem
