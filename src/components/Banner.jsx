export default function Banner({ type, message }) {
  if (!message) return null;
  return <div className={`banner ${type}`}>{message}</div>;
}
