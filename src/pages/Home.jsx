// import heroImg01 from "../assets/images/hero-img01.png";
import heroImg04 from '../assets/images/hero-img04.png';
import heroImg02 from '../assets/images/hero-img02.png';
import heroImg03 from '../assets/images/hero-img03.png';
import icon01 from '../assets/images/icon01.png';
import icon02 from '../assets/images/icon02.png';
import icon03 from '../assets/images/icon03.png';
import faqImg from '../assets/images/faq-img2.png';
import { Link } from 'react-router-dom';
import { BsArrowRight } from 'react-icons/bs';
import About from '../components/About/About';
// import ServiceList from "../components/Services/ServiceList";
import MachineOwList from '../components/MachineOwners/MachineOwList';
import FaqList from '../components/Faq/FaqList';
import Testimonial from '../components/Testimonial/Testimonial';

const Home = () => {
  return (
    <>
      {/* =========== hero section start========== */}
      <section className='hero__section pt-[60px] 2xl:h-[800px]'>
        <div className='container'>
          <div className='flex flex-col lg:flex-row gap-[90px] items-center justify-between'>
            {/* ========== hero content========= */}
            <div>
              <div className='lg:w-[500px] pt-[60px]'>
                <h1
                  className='text-[36px] leading-[46px] text-headingColor font-[700] md:text-[60px]
                    md:leading-[70px]'
                >
                  We help farmers for find machines.
                </h1>
                <p className='text__para'>
                  Our goal is to match any random farmer to their lovely
                  machines and that by let them find those ones here using our
                  tools.
                </p>
                <button className='btn'>Start Finding Machines</button>
              </div>

              {/* ============= hero counter =========== */}
              <div className='mt-[30px] lg:mt-[70px] flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-[20px]'>
                {/* <div>
                  <h2 className="text-[36px] leading-[56px] lg:text-[44px] lg:leading-[54px] font-[700]
                   text-headingColor">
                    30+
                  </h2>

                  <span className="w-[100px] h-2 bg-yellowColor rounded-full black mt-[-14px]"></span>
                  <p className="text__para  mt-[-8px]">years of experience </p>
              </div> */}
                <div>
                  <h2
                    className='text-[36px] leading-[56px] lg:text-[44px] lg:leading-[54px] font-[700]
                   text-headingColor'
                  >
                    15+
                  </h2>
                  {/* not show span */}
                  <span className='w-[100px] h-2 bg-purpleColor rounded-full black mt-[-14px]'></span>
                  <p className='text__para  mt-[-8px]'>years of experience </p>
                </div>
                <div>
                  <h2
                    className='text-[36px] leading-[56px] lg:text-[44px] lg:leading-[54px] font-[700]
                   text-headingColor'
                  >
                    100%
                  </h2>
                  {/* not show span */}
                  <span className='w-[100px] h-2 bg-irisBlueColor rounded-full black mt-[-14px]'></span>
                  <p className='text__para  mt-[-8px]'>farmer satisfaction </p>
                </div>
              </div>
            </div>

            {/* ========== hero content========= */}
            <div className='flex gap-[30px] justify-end'>
              <div>
                {/* <img className="w-full" src={heroImg01} alt="" /> */}
                <img
                  className='w-full mt-[80px] rounded'
                  src={heroImg04}
                  alt=''
                />
              </div>
              <div className='mt-[30px]'>
                <img
                  src={heroImg02}
                  className='w-full mb-[20px] rounded'
                  alt=''
                />
                <img src={heroImg03} className='w-full rounded' alt='' />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* =========== hero section end========== */}

      <section>
        <div className='container'>
          <div className='lg:w-[470px] mx-auto'>
            <h2 className='heading text-center'>
              Providing the best farm services
            </h2>
            <p className='text__para text-center'>
              You can pick any of the option below to your needs:
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 lg:gap-[30px] mt-[30px] lg:mt-[55px]'>
            <div className='py-[30px] px-5'>
              <div className='flex items-center justify-center'>
                <img src={icon01} className='w-[272px] h-[150px]' alt='' />
              </div>
              <div className='mt-[30px]'>
                <h2 className='text-[26px] leading-9 text-headingColor font-[700] text-center'>
                  Find a Machine Owner
                </h2>
                <p className='text-[16px] leading-7 text-textColor font-[400] mt-4 text-center'>
                  Need to find a machine owner? Use this option to filter by
                  machine owner.
                </p>
                <Link
                  to='/find-a-machine-owner'
                  className='w-[44px] h-[44px] rounded-full border border-solid
               border-[#181A1E] mt-[30px] mx-auto flex items-center justify-center group hover:bg-primaryColor
                hover:border-none'
                >
                  <BsArrowRight className='gruop-hover:text-white w-6 h-5' />
                </Link>
              </div>
            </div>

            <div className='py-[30px] px-5'>
              <div className='flex items-center justify-center'>
                <img src={icon02} alt='' />
              </div>
              <div className='mt-[30px]'>
                <h2 className='text-[26px] leading-9 text-headingColor font-[700] text-center'>
                  Find a Machine
                </h2>
                <p className='text-[16px] leading-7 text-textColor font-[400] mt-4 text-center'>
                  Need to find a machine? Use this option to filter by machine.
                </p>

                <Link
                  to='/machineOwners'
                  className='w-[44px] h-[44px] rounded-full border border-solid
                border-[#181A1E] mt-[30px] mx-auto flex items-center justify-center
                group hover:bg-primaryColor hover:border-none'
                >
                  <BsArrowRight className='gruop-hover:text-white w-6 h-5' />
                </Link>
              </div>
            </div>

            {/* <div className='py-[30px] px-5'>
              <div className='flex items-center justify-center'>
                <img src={icon03} alt='' />
              </div>
              <div className='mt-[30px]'>
                <h2 className='text-[26px] leading-9 text-headingColor font-[700] text-center'>
                  book appointment
                </h2>
                <p className='text-[16px] leading-7 text-textColor font-[400] mt-4 text-center'>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Tempore incidunt velit corporis?
                </p>

                <Link
                  to='/machineOwners'
                  className='w-[44px] h-[44px] rounded-full border border-solid
                border-[#181A1E] mt-[30px] mx-auto flex items-center justify-center
                 group hover:bg-primaryColor hover:border-none'
                >
                  <BsArrowRight className='gruop-hover:text-white w-6 h-5' />
                </Link>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      <About />

      {/* =========== servicrs section start ========== */}
      {/* <section>
      <div className="container">
        <div className="xl:w-[470px] mx-auto">
          <h2 className="heading text-center">Our Machine Owner Services</h2>
          <p className="text__para text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci nihil ipsa et. Lorem ipsum dolor
             sit amet consectetur.
          </p>
        </div>
      <ServiceList />
      </div>
    </section> */}
      {/* =========== servicrs section end ========== */}

      {/* =========== Our great machine owners section start ========== */}
      {/* <section>
        <div className='container'>
          <div className='xl:w-[470px] mx-auto'>
            <h2 className='heading text-center'>Our great machine owners</h2>
            <p className='text__para text-center'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci
              nihil ipsa et. Lorem ipsum dolor sit amet consectetur.
            </p>
          </div>
          <MachineOwList />
        </div>
      </section> */}
      {/* =========== Our great machine owners section end ========== */}

      {/* =========== faq section  start ========== */}
      {/* <section>
        <div className='container'>
          <div className='flex items-center justify-between gap-[50px] lg:gap-20'>
            <div className='w-1/2 hidden md:block '>
              <h2 className='heading text-center'>
                Most questions by beloved farmers
              </h2>
              <img src={faqImg} className='rounded' alt='' />
            </div>

            <div className='w-full md:w-1/2'>
              <FaqList />
            </div>
          </div>
        </div>
      </section> */}
      {/* =========== faq section  end ========== */}

      {/* =========== testimonial section  start ========== */}
      {/* <section>
        <div className='container'>
          <div className='xl:w-[470px] mx-auto'>
            <h2 className='heading text-center'>What our farmers say</h2>
            <p className='text__para text-center'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci
              nihil ipsa et. Lorem ipsum dolor sit amet consectetur.
            </p>
          </div>

          <Testimonial />
        </div>
      </section> */}
      {/* =========== testimonial section  end ========== */}
    </>
  );
};
export default Home;
