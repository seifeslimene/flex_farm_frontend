import { Link } from 'react-router-dom';

import aboutImg from '../../assets/images/about03.png';

const About = () => {
  return (
    <section>
      <div className='container'>
        <div className='flex justify-between gap-[50px] lg:gap-[130px] xl:gap-20 flex-col lg:flex-row'>
          {/* ========== about img ========= */}
          <div className='relative w-3/4 lg:w-1/2 xl:w-[770px] z-10 order-2 lg:order-1'>
            <img src={aboutImg} className='rounded' alt='' />
          </div>
          {/* ============== about content =============== */}
          <div className='w-full lg:w-1/2 xl:w-[670px] order-1 lg:order-2'>
            <h2 className='heading'>About Us</h2>
            <p className='text__para'>
              This application is destined to farmers to find any machine or farm equipements they need.
            </p>

            <p className='text__para mt-[30px]'>
              You don&apos;t need any credit card or even need to pay to use this service.
            </p>

            <Link to='/about-us'>
              <button className='btn'>Learn More</button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
