const Loader = ({ full }) => {
  return (
    <section className={`dots-container ${full}`}>
      <div className="dot"></div>
      <div className="dot"></div>
      <div className="dot"></div>
      <div className="dot"></div>
      <div className="dot"></div>
    </section>
  );
};

export default Loader;
