import { useState, useEffect } from 'react';
import Loader from '../../components/Loader/Loading';
import Error from '../../components/Error/Error';
import useFetchData from '../../hooks/useFetchData';
import getToken, { BASE_URL } from '../../config';
import Tabs from './Tabs.jsx';
import starIcon from '../../assets/images/Star.png';
import MachineOwAbout from './../../pages/MachineOwners/MachineOwAbout';
import Profile from './Profile';
import Orders from './Orders.jsx';
import Machines from './Machines.jsx';
import AddMachine from './AddMachine.jsx';

const Dashboard = () => {
  const { data, loading, error } = useFetchData(
    `${BASE_URL}/machineOwners/profile/me`
  );
  const [tab, setTab] = useState('overview');
  const [machines, setMachines] = useState([]);
  const [newMachineAdded, setNewMachineAdded] = useState(false);

  useEffect(() => {
    async function fetchAllMachines() {
      try {
        const data = await fetch(`${BASE_URL}/machines/`, {
          method: 'GET',
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${getToken()}`,
          },
        });
        const { data: machines } = await data.json();
        setMachines(machines);
        return machines
      } catch (e) {
        console.error(e);
      }
    }
    fetchAllMachines()
  }, [newMachineAdded]);

  console.log(' ⚔️⚔️ Rendered! ⚔️⚔️ ');
  console.log(` 🙆🙆 ${JSON.stringify(machines, null, 2)} 🙆🙆 `);

  return (
    <section>
      <div className='max-w-[1170] px-5 mx-auto'>
        {loading && !error && <Loader />}
        {error && !loading && <Error />}

        {!loading && !error && (
          <div className='grid lg:grid-cols-3 gap-[30px] lg:gap-[50px]'>
            <Tabs tab={tab} setTab={setTab} />
            <div className='lg:col-span-2'>
              {data.isApproved === 'pending' && (
                <div className='flex p-4 mb-4 text-yellow-800 bg-yellow-50 rounded-lg'>
                  <svg
                    aria-hidden='true'
                    className='flex-shrink-0 w-5 h-5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      fillRule='evenodd'
                      d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000
                      2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z'
                      clipRule='evenodd'
                    ></path>
                  </svg>

                  <span className='sr-only'>Info</span>
                  <div className='ml-3 text-sm font-medium'>
                    To get approval please complete your profile. we will review
                    manually and approve within 3 days.
                  </div>
                </div>
              )}

              <div className='mt-8'>
                {tab === 'overview' && (
                  <div>
                    <div className='flex items-start gap-4 mb-10'>
                      <figure className='max-w-[200px] max-h-[200px]'>
                        <div
                          style={{
                            background: `url(${data?.photo})`,
                            backgroundSize: 'cover',
                            height: '230px',
                            width: '200px',
                            backgroundRepeat: 'no-repeat',
                          }}
                          className='w-full'
                        />
                      </figure>

                      <div>
                        <h3 className='text-[22px] leading-9 font-bold text-headingColor'>
                          {data.name}
                        </h3>
                        <div>
                          <span
                            className='flex items-center gap-[6px] text-headingColor text-[14px] leading-5
                            lg:text-[16px] lg:leading-6 font-semibold mt-3 mb-3'
                          >
                            <img src={starIcon} alt='starIcon' />
                            {`Rating: ${data.averageRating}`}
                          </span>
                          <span className='flex text-black text-[14px] leading-5 lg:text-[16px] lg:leading-6 font-semibold items-center gap-[6px]'>
                            <div
                              style={{
                                display: 'inline-block',
                                background: `url(${starIcon})`,
                                height: '20px',
                                width: '20px',
                                backgroundRepeat: 'no-repeat',
                              }}
                            />
                            <span>{`Reviews: ${data.totalRating}`}</span>
                          </span>
                        </div>
                        <p className='text__para font-[15px] lg:max-w-[390px] leading-6'>
                          {data?.machine}
                        </p>
                      </div>
                    </div>
                    <MachineOwAbout
                      name={data.name}
                      about={data.about}
                      qualifications={data.qualifications}
                      experiences={data.experiences}
                    />
                  </div>
                )}

                {tab === 'orders' && (
                  <Orders Appointments={data.Appointments} />
                )}
                {tab === 'machines' && <Machines machines={machines} />}
                {tab === 'settings' && <Profile machineOwnerData={data} />}
                {tab === 'addMachine' && <AddMachine setTab={setTab} setNewMachineAdded={setNewMachineAdded} />}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Dashboard;
