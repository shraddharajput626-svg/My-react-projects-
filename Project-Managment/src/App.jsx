import ProjectSidebar from "./components/ProjectSidebar.jsx";
import NewProject from "./components/NewProject.jsx";
import NoSelectedProject from "./components/NoSelectedProject.jsx";             
import { useState } from "react"; 
import SelectedProject from "./components/SelectedProject.jsx";    
                                                  
function App() {
const [projectState, setProjectState] = useState({
  selectedProjectId: undefined,
  projects: [],
  tasks: []
});

function handleAddTask(text) {
   setProjectState(prevState => {

    const TaskId= Math.random();

    const newTask ={   
      text: text,
      projectId: prevState.selectedProjectId,
      id: TaskId

    } 
    return {
      ...prevState,
      tasks: [...prevState.tasks, newTask],
    }
  })
}

function handleDeleteTask(id){
    setProjectState(prevState => {
    return {
      ...prevState,
      tasks: prevState.tasks.filter(task => task.id !== id)
    }
  })
}

function handleSelectProject(projectId) {
    setProjectState(prevState => {
    return {
      ...prevState,
      selectedProjectId: projectId,
    }

  })
  
}
function handleStartAddProject(project) {
  setProjectState(prevState => {
    return {
      ...prevState,
      selectedProjectId: null,
    }

  })
}

function handleCancelAddProject() {
   setProjectState(prevState => {
    return {
      ...prevState,
      selectedProjectId: undefined,
    }

  })

}

function handleAddProject(projectData) {
  setProjectState(prevState => {
    const newProjecT ={   
      ...projectData,
      id:Math.random()

    } 
    return {
      ...prevState,
      selectedProjectId: undefined,
      projects: [...prevState.projects, newProjecT],
    }
  })
}


function handleDeleteProject() {
  setProjectState(prevState => {
    return {
      ...prevState,
      selectedProjectId: undefined,
      projects:prevState.projects.filter(project => project.id !== prevState.selectedProjectId)
    }
  })
}
const selectedProject = projectState.projects.find(project => project.id === projectState.selectedProjectId);

let content = <SelectedProject project={selectedProject} onDelete={handleDeleteProject} onAddTask={handleAddTask} onDeleteTask={handleDeleteTask} tasks={projectState.tasks} />;

if(projectState.selectedProjectId === null) {
  content = <NewProject onAddProject={handleAddProject} onCancel={handleCancelAddProject} />
}else if(projectState.selectedProjectId === undefined) {
  content = <NoSelectedProject onStartAddProject={handleStartAddProject} />
}
//  else {
//   const selectedProject = projectState.projects.find(project => project.id === projectState.selectedProjectId);
//   content = <SelectedProject project={selectedProject} onAddTask={handleAddTask} onDeleteTask={handleDeleteTask} />;
// }

  return (
    <main className="h-screen flex gap-8">
      <ProjectSidebar onStartAddProject={handleStartAddProject} onSelectProject={handleSelectProject} projects={projectState.projects} selectedProjectId={projectState.selectedProjectId}/>
      {content}
    </main>
  );
}

export default App;
