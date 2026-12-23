import './Stars.scss';

export default function Stars() {
  return (
    <div className="stars" aria-hidden="true">
      {Array.from({ length: 50 }, (_, i) => <span key={i} />)}
    </div>
  );
}
