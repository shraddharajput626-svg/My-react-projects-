export default function Input(props) {
  return (
    <p className="control">
      <label htmlFor={props.id}>{props.label}</label>
      <input {...props} name={props.id} required />
    </p>
  );
}
