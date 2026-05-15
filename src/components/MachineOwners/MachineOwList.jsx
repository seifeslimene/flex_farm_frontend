// import { machineOwners } from "./../../assets/data/machineOwners";
import MachineOwCard from '../../components/MachineOwners/MachineOwCard';
import { BASE_URL } from './../../config';
import useFetchData from '../../hooks/useFetchData';
import Loader from '../../components/Loader/Loading';
import Error from '../../components/Error/Error';

const MachineOwList = () => {
  const {
    data: machineOwners,
    loading,
    error,
  } = useFetchData(`${BASE_URL}/machineOwners`);
  return (
    <>
      {loading && <Loader />}
      {error && <Error />}

      {!loading && !error && (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 lg:gap-[30px] mt-[30px] lg:mt-[55px]'>
          {machineOwners.map((machineOwner, index) => (
            <MachineOwCard key={index} machineOwners={machineOwner} />
          ))}
        </div>
      )}
    </>
  );
};

export default MachineOwList;
