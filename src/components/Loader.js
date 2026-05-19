function Loader({ label = 'Loading...' }) {
  return (
    <div className="loader-wrap" role="status" aria-live="polite">
      <div className="loader" aria-hidden="true" />
      <p className="loader-label">{label}</p>
    </div>
  );
}

export default Loader;
