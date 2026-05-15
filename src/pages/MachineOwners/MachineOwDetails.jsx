import { useState } from 'react';
import starIcon from '../../assets/images/Star.png';
import MachineOwAbout from './MachineOwAbout';
import Feedback from './Feedback';
import { BASE_URL } from './../../config';
import useFetchData from '../../hooks/useFetchData';
import Loader from '../../components/Loader/Loading';
import Error from '../../components/Error/Error';
import { useParams } from 'react-router-dom';

const MachineOwDetails = () => {
  const [tab, setTab] = useState('about');
  const { id } = useParams();
  const [doneNewReview, setDoneNewReview] = useState(false);

  const {
    data: machineOwner,
    loading,
    error,
  } = useFetchData(`${BASE_URL}/machineOwners/${id}?newReview=${doneNewReview}`);

  const { name, bio, about, averageRating, totalRating, photo } = machineOwner;

  return (
    <section>
      <div className='max-w-[1170px] px-5 mx-auto'>
        {loading && <Loader />}
        {error && <Error />}
        {!loading && !error && (
          <div className='grid md:grid-cols-3 gap-[50px]'>
            <div className='md:col-span-3'>
              <div className='flex items-start gap-5'>
                <figure className='overflow-hidden max-w-[300px] max-h-[300px]'>
                  <img src={photo} alt='w-fill' width='200px' height='200px' />
                </figure>
                <div>
                  <h3 className='text-headingColor text-[22px] leading-9 mt-3 font-bold'>
                    {name}
                  </h3>
                  <div className='flex items-center gap-[6px]'>
                    <span
                      className='flex items-center gap-[6px] text-[14px] leading-5 lg:text-[16px]
                       lg:leading-7 font-semibold text-headingColor'
                    >
                      <img src={starIcon} alt='' />
                      {averageRating}
                    </span>
                    <span
                      className='text-[14px] leading-5 lg:text-[16px] lg:leading-7 font-[400]
                      text-textColor'
                    >
                      ({totalRating})
                    </span>
                  </div>
                  <p className='text__para text-[14px] leading-6 md:text-[15px] lg:max-w-[390px] '>
                    {bio}
                  </p>
                </div>
              </div>
              <div className='mt-[50px] border-b border-solid border-[#0066ff34]'>
                <button
                  onClick={() => setTab('machines')}
                  className={`${
                    tab === 'machines' &&
                    'border-b border-solid border-primaryColor'
                  } py-2 px-5 mr-5 text-[16px] leading-7 text-headingColor font-semibold`}
                >
                  All Machines
                </button>
                <button
                  onClick={() => setTab('feedback')}
                  className={`${
                    tab === 'feedback' &&
                    'border-b border-solid border-primaryColor'
                  } py-2 px-5 mr-5 text-[16px] leading-7 text-headingColor font-semibold`}
                >
                  Feedback
                </button>
                <button
                  onClick={() => setTab('about')}
                  className={`${
                    tab === 'about' &&
                    'border-b border-solid border-primaryColor'
                  } py-2 px-5 mr-5 text-[16px] leading-7 text-headingColor font-semibold`}
                >
                  About
                </button>
              </div>

              <div className='mt-[50px]'>
                {tab === 'about' && (
                  <MachineOwAbout name={name} about={about} />
                )}
                {tab === 'feedback' && (
                  <Feedback setDoneNewReview={setDoneNewReview} doneNewReview={doneNewReview} />
                )}
              </div>
            </div>

            {/* <div>
              <SidePanel setTab={setTab} />
            </div> */}
          </div>
        )}
      </div>
    </section>
  );
};

export default MachineOwDetails;
