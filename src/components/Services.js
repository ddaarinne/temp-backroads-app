import Title from "./Title";
import { servises } from "../data";

const Services = () => {
  return (
    <section className="section services" id="services">
      <Title title="our" subTitle="services" />
      {servises.map((service) => {
        const { icon, title, text } = service;
        return (
          <article className="service" key={service.id}>
            <div className="service-icon">
              <i className={icon}></i>
            </div>
            <div className="service-info">
              <h4 className="service-title">{title}</h4>
              <p className="service-text">{text}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
};

export default Services;
