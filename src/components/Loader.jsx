export default function Loader({ done }) {
  return (
    <div className={done ? 'loader gone' : 'loader'}>
      <span />
    </div>
  );
}
