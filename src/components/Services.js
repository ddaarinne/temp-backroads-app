import Title from "./Title";
import { servises } from "../data";
import Servise from "./Servise";

const Services = () => {
  return (
    <section className="section services" id="services">
      <Title title="our" subTitle="services" />
      {servises.map((service) => {
       
        return (
          <Servise key={servise.id} {...servise}/>
        );
      })}
    </section>
  );
};

export default Services;
