import Input from "./Input";
import { useRef } from "react";
import Modal from "./Modal";
export default function NewProject({ onAddProject, onCancel }) {

    const modalRef = useRef();

    const titleRef = useRef();
    const descriptionRef = useRef();
    const dueDateRef = useRef();

    function handleSave() {
        const EnteredTitle = titleRef.current.value;
        const EnteredDescription = descriptionRef.current.value;
        const EnteredDueDate = dueDateRef.current.value;
        if(EnteredTitle.trim() === '' || EnteredDescription.trim() === '' || EnteredDueDate.trim() === '') {
           modalRef.current.open();
           return;
        }

        onAddProject({
            title: EnteredTitle,
            description: EnteredDescription,
            dueDate: EnteredDueDate
        });
    }

    return (
        <>
            <Modal ref={modalRef} buttonCaption="Okay">
                <h2 className="text-2xl font-bold text-stone-700 my-4">Invalid Output</h2>
                <p className="text-stone-600 mb-4">ooops... you look life forgot to enter the values</p>
                <p className="text-stone-600 mb-4">please make sure you provide all the required information</p>
            </Modal>
            <div className="w-[35rem] mt-16">
                <div className="flex items-center justify-end gap-4 my-4">
                    <button className="text-stone-800 hover:text-stone-950" onClick={onCancel}>Cancel</button>
                    <button className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950 hover:text-stone-50" onClick={handleSave}>Save</button>
                </div>
                <div>
                    <Input label="Title" ref={titleRef} />
                    <Input label="Description" isTextarea ref={descriptionRef} />
                    <Input label="Due Date" type="date" ref={dueDateRef} />
                </div>
            </div>
        </>
    );
  
}