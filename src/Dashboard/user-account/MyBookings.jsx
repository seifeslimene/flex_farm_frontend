import useFetchData from '../../hooks/useFetchData';
import { BASE_URL } from '../../config';
import Loading from '../../components/Loader/Loading';
import Error from '../../components/Error/Error';
import Orders from '../../components/Orders/OrdersList';

const MyBookings = () => {
  const {
    data: orders,
    loading,
    error,
  } = useFetchData(`${BASE_URL}/users/orders/my-orders`);
  return (
    <div>
      {loading && !error && <Loading />}

      {error && !loading && <Error errMessage={error} />}

      {!loading && !error && (
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-5'>
          {orders.map((order) => (
            <Orders order={order} key={order._id} />
          ))}
        </div>
      )}
      {!loading && !error && orders.length === 0 && (
        <h2
          className='mt-5 text-center leading-7 text-[20px] font-semibold
        text-primaryColor'
        >
          You don&apos;t have any orders yet!
        </h2>
      )}
    </div>
  );
};

export default MyBookings;
