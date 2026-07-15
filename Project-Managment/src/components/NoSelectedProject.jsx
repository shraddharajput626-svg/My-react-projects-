import noProjectImage from "../assets/no-projects.png";
import Button from "./Button.jsx";

export default function NoSelectedProject({onStartAddProject}) {
    return <div className="mt-24 text-center w-2/3 text-stone-600">
        <img src={noProjectImage} alt="No project selected" className="mx-auto w-16 h-16 object-contain"/>
        <h2 className="text-2xl font-bold text-stone-500 my-4">No project selected</h2>
        <p className="text-stone-400 mb-4">Select a project or get started by creating a new one.</p>
        <p className="">
            <Button onClick={onStartAddProject}>Create New Project</Button>
        </p>
    </div>
}