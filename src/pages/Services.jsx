import { services } from '../assets/data/services';
import ServiceCard from '../components/Services/ServiceCard';

const Services = () => {
  return (
    <section>
      <div className='container'>
        <div className='xl:w-[470px] mx-auto mb-8'>
          <h2 className='heading text-center'>Our Machine Owner Services</h2>
          <p className='text__para text-center'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci
            nihil ipsa et.
          </p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-[30px]'>
          {services.map((item, index) => (
            <ServiceCard item={item} index={index} key={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
