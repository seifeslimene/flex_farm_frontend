import PropTypes from 'prop-types';

const OrdersList = ({ orders }) => {

  if (orders) {
    <div className='p-3 lg:p-4'>
      <h2
        className='text-[18px] leading-[30px] lg:text-[26px] lg:leading-9 text-headingColor
  font-[700] mt-3 lg:mt-5'
      >
        Name
      </h2>
      <div className='mt-2 lg:mt-4 flex items-center justify-between'>
        <div className='flex items-center gap-[6px]'>
          <span
            className='flex items-center gap-[6px] text-[14px] leading-6  lg:text-[16px] lg:leading-7
        font-semibold text-headingColor'
          ></span>

          <span className='text-[14px] leading-6  lg:text-[16px] lg:leading-7 font-[400] text-textColor'>
            TotalRating
          </span>
        </div>
      </div>
    </div>;
  } else {
    <p>Coucou baba</p>;
  }
};

OrdersList.propTypes = {
  orders: PropTypes.object,
};

export default OrdersList;
