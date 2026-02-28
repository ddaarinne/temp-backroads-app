const Servise = ({ icon, title, text }) => {
  return (
    <article className="service">
      <div className="service-icon">
        <i className={icon}></i>
      </div>
      <div className="service-info">
        <h4 className="service-title">{title}</h4>
        <p className="service-text">{text}</p>
      </div>
    </article>
  );
};
export default Servise;
