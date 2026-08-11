import { useActionState, use } from "react";
import { OpinionsContext } from "../store/opinions-context";
import Submit from "./submit";

export function NewOpinion() {
  const { addOpinion } = use(OpinionsContext);
  // function handleSubmit(event) {
  //   event.preventDefault();
  //   const formData = new FormData(event.target);
  //   const opinion = {
  //     userName: formData.get("userName"),
  //     title: formData.get("title"),
  //     body: formData.get("body"),
  //   };
  //   console.log(opinion);
  // }

  async function shareOpenionAction(prevState, formData) {
    // This function will handle the form submission logic
    // For now, it can just log a message to the console
    const title = formData.get("title");
    const body = formData.get("body");
    const userName = formData.get("userName");

    let error = [];
    if (title.trim().length < 5) {
      error.push("Title must be at least 5 characters long");
    }
    if (body.trim().length < 10 || body.trim().length > 300) {
      error.push("Body must be between 10 and 300 characters long");
    }
    if (!userName.trim()) {
      error.push("User name must be at least 3 characters long");
    }

    if (error.length > 0) {
      return { error, enteredValues: { title, body, userName } };
    }

    await addOpinion({ userName, title, body });
    return { error: null };
  }

  const [formState, formAction] = useActionState(shareOpenionAction, {
    error: null,
  });

  return (
    <div id="new-opinion">
      <h2>Share your opinion!</h2>
      <form action={formAction}>
        <div className="control-row">
          <p className="control">
            <label htmlFor="userName">Your Name</label>
            <input
              type="text"
              id="userName"
              name="userName"
              defaultValue={formState.enteredValues?.userName}
            />
          </p>

          <p className="control">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              defaultValue={formState.enteredValues?.title}
            />
          </p>
        </div>
        <p className="control">
          <label htmlFor="body">Your Opinion</label>
          <textarea
            id="body"
            name="body"
            rows={5}
            defaultValue={formState.enteredValues?.body}
          ></textarea>
        </p>

        {formState.error && (
          <ul className="error">
            {formState.error.map((err, index) => (
              <li key={index}>{err}</li>
            ))}
          </ul>
        )}

        <Submit action={formAction} />
      </form>
    </div>
  );
}
