import { useActionState } from "react";
import {
  isEmail,
  isNotEmpty,
  hasMinLength,
  isEqualsToOtherValue,
} from "../util/validation";

export default function Signup() {
  // function handleSubmit(event) {
  //   event.preventDefault();
  //   // new FormData(event.target).forEach((value, name) => {
  //   //   console.log(name, value);
  //   // });

  //   const formData = new FormData(event.target);
  //   // formData.forEach((value, name) => {
  //   //   console.log(name, value);
  //   // });

  //   const acquisitionChannel = formData.getAll("acquisition");
  //   const data = Object.fromEntries(formData.entries());
  //   data.acquisition = acquisitionChannel;
  //   console.log(data);
  // }

  function signupAction(prevFormState, formData) {
    const email = formData.get("email");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirm-password");
    const firstName = formData.get("first-name");
    const lastName = formData.get("last-name");
    const role = formData.get("role");
    const acquisitionChannel = formData.getAll("acquisition");
    const termsAndConditions = formData.get("terms");

    const errors = [];
    if (!isEmail(email)) {
      errors.push("Please enter a valid email address.");
    }

    if (!isNotEmpty(password) || !hasMinLength(password, 6)) {
      errors.push("You must be Provide a password with at least 6 characters.");
    }

    if (!isEqualsToOtherValue(password, confirmPassword)) {
      errors.push("Passwords do not match.");
    }

    if (!isNotEmpty(firstName) || !isNotEmpty(lastName)) {
      errors.push("Please enter your first and last name.");
    }

    if (!isNotEmpty(role)) {
      errors.push("Please select your role.");
    }

    if (acquisitionChannel.length === 0) {
      errors.push("Please let us know how you found us.");
    }

    if (!termsAndConditions) {
      errors.push("You must agree to the terms and conditions.");
    }

    if (errors.length > 0) {
      return {
        error: errors,
        enterdValues: {
          email,
          password,
          confirmPassword,
          firstName,
          lastName,
          role,
          acquisitionChannel,
          termsAndConditions,
        },
      };
    }

    return {
      error: null,
    };
  }

  const [formState, formAction] = useActionState(signupAction, {
    error: null,
  });

  // useActionState(signupAction, {
  //   onSuccess: (data) => {
  //     console.log("Signup successful:", data);
  //   },
  //   onError: (error) => {
  //     console.error("Signup failed:", error);
  //   },
  // });

  return (
    <form action={formAction}>
      <h2>Welcome on board!</h2>
      <p>We just need a little bit of data from you to get you started 🚀</p>

      <div className="control">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          defaultValue={formState.enterdValues?.email}
        />
      </div>

      <div className="control-row">
        <div className="control">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            defaultValue={formState.enterdValues?.password}
          />
        </div>

        <div className="control">
          <label htmlFor="confirm-password">Confirm Password</label>
          <input
            id="confirm-password"
            type="password"
            name="confirm-password"
            defaultValue={formState.enterdValues?.confirmPassword}
          />
        </div>
      </div>

      <hr />

      <div className="control-row">
        <div className="control">
          <label htmlFor="first-name">First Name</label>
          <input
            type="text"
            id="first-name"
            name="first-name"
            defaultValue={formState.enterdValues?.firstName}
          />
        </div>

        <div className="control">
          <label htmlFor="last-name">Last Name</label>
          <input
            type="text"
            id="last-name"
            name="last-name"
            defaultValue={formState.enterdValues?.lastName}
          />
        </div>
      </div>

      <div className="control">
        <label htmlFor="phone">What best describes your role?</label>
        <select
          id="role"
          name="role"
          defaultValue={formState.enterdValues?.role}
        >
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="employee">Employee</option>
          <option value="founder">Founder</option>
          <option value="other">Other</option>
        </select>
      </div>

      <fieldset>
        <legend>How did you find us?</legend>
        <div className="control">
          <input
            type="checkbox"
            id="google"
            name="acquisition"
            value="google"
            defaultChecked={formState.enterdValues?.acquisitionChannel?.includes(
              "google",
            )}
          />
          <label htmlFor="google">Google</label>
        </div>

        <div className="control">
          <input
            type="checkbox"
            id="friend"
            name="acquisition"
            value="friend"
            defaultChecked={formState.enterdValues?.acquisitionChannel?.includes(
              "friend",
            )}
          />
          <label htmlFor="friend">Referred by friend</label>
        </div>

        <div className="control">
          <input
            type="checkbox"
            id="other"
            name="acquisition"
            value="other"
            defaultChecked={formState.enterdValues?.acquisitionChannel?.includes(
              "other",
            )}
          />
          <label htmlFor="other">Other</label>
        </div>
      </fieldset>

      <div className="control">
        <label htmlFor="terms-and-conditions">
          <input
            type="checkbox"
            id="terms-and-conditions"
            name="terms"
            defaultChecked={formState.enterdValues?.termsAndConditions}
          />
          I agree to the terms and conditions
        </label>
      </div>

      {formState.error && (
        <ul className="form-errors">
          {formState.error.map((error, index) => (
            <li key={index}>{error}</li>
          ))}
        </ul>
      )}

      <p className="form-actions">
        <button type="reset" className="button button-flat">
          Reset
        </button>
        <button type="submit" className="button">
          Sign up
        </button>
      </p>
    </form>
  );
}
