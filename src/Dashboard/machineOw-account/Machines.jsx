import PropTypes from 'prop-types';

const Machines = ({ machines }) => {
  return (
    <table className='w-full text-left text-sm text-gray-500'>
      <thead className='text-xs text-gray-700 uppercase bg-gray-50'>
        <tr>
          <th scope='col' className='px-6 py-3'>
            Name
          </th>
          <th scope='col' className='px-6 py-3'>
            Brand
          </th>
          <th scope='col' className='px-6 py-3'>
            Price
          </th>
          <th scope='col' className='px-6 py-3'>
            Approbation
          </th>
          <th scope='col' className='px-6 py-3'>
            Actions
          </th>
        </tr>
      </thead>

      <tbody>
        {machines?.map(({ _id, name, brand, price, isApproved }) => (
          <tr key={_id}>
            <td className='px-6 py-4'>{name}</td>
            <td className='px-6 py-4'>{brand}</td>
            <td className='px-6 py-4'>{price}</td>
            <td className='px-6 py-4'>
              {isApproved === 'pending' && (
                <div className='flex items-center'>
                  <div className='h2.5 w-2.5 rounded-full bg-green-500 mr-2'></div>
                  Pending
                </div>
              )}
              {isApproved === 'approved' && (
                <div className='flex items-center'>
                  <div className='h2.5 w-2.5 rounded-full bg-orange-500 mr-2'></div>
                  Approved
                </div>
              )}
              {isApproved === 'cancelled' && (
                <div className='flex items-center'>
                  <div className='h2.5 w-2.5 rounded-full bg-gray-500 mr-2'></div>
                  Cancelled
                </div>
              )}
            </td>
            <td className='px-6 py-4'></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

Machines.propTypes = {
  machines: PropTypes.array,
};

export default Machines;
