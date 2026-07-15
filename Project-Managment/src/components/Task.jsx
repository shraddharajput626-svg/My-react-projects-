import NewTask from "./NewTask.jsx";
export default function Task({tasks, onAddTask, onDeleteTask }) {
    return<section>
        <h2 className="text-2xl font-bold text-stone-700 mb-4">Tasks</h2>
        <NewTask onAddTask={onAddTask}  />
        {tasks.length === 0 && <p className="text-stone-400 my-4">This Project does not have any tasks.</p>}
        <ul className="p-4 mt-8 rounded-md bg-stone-100">
            {tasks.map(task => (
                <li key={task.id} className="flex justify-between my-4 text-stone-600"><span>{task.text}</span> <button className="text-stone-700 hover:text-red-500" onClick={() => onDeleteTask(task.id)}>Clear</button></li>
            ))}
        </ul>
    </section>

}