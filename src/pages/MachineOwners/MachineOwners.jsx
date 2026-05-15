import { useState } from 'react';
import MachineOwCard from '../../components/MachineOwners/MachineOwCard';
import { BASE_URL } from './../../config';
import useFetchData from '../../hooks/useFetchData';
import Loader from '../../components/Loader/Loading';
import Error from '../../components/Error/Error';

const MachineOwners = () => {
  const [query, setQuery] = useState('');

  const {
    data: machineOwners,
    loading,
    error,
  } = useFetchData(`${BASE_URL}/machineOwners?query=${query}`, true, 2000);

  const handleSearch = () => {
    setQuery(query.trim());
  };

  return (
    <>
      <section className='bg-[#fff9ea]'>
        <div className='container text-center '>
          <h2 className='heading'>Find a Machine Owner</h2>
          <div className='flex items-center justify-between max-w-[570px] mt-[30px] max-auto bg-[#0066ff2c] rounded-md xl:w-[470] mx-auto'>
            <input
              type='search'
              className='py-4 pl-4 pr-2 bg-transparent w-full focus:outline-none cursor-pointer
             placeholder:text-textColor'
              placeholder='Search Machine Owner by name'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              className='btn mt-0 rounded-[0px] rounded-r-md'
              onClick={handleSearch}
            >
              Search
            </button>
          </div>
        </div>
      </section>

      <section>
        <div className='container'>
          {loading && <Loader />}
          {error && <Error />}
          {!loading && !error && (
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
              {machineOwners.map((machineOwner) => (
                <MachineOwCard
                  key={machineOwner._id}
                  machineOwners={machineOwner}
                />
              ))}
            </div>
          )}
        </div>
      </section>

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
    </>
  );
};

export default MachineOwners;
