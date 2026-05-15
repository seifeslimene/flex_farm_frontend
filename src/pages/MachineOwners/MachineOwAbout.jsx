import PropTypes from 'prop-types';

const MachineOwAbout = ({ name, about }) => {
  return (
    <div>
      <div>
        <h3 className='text-[20px] leading-[30px] text-headingColor font-semibold flex items-center gap-2'>
          About of
          <span className='text-[#1c6434] font-Bold text-[24px] leading-9'>
            {name}
          </span>
        </h3>
        <p className='text__para'>{about}</p>
      </div>
    </div>
  );
};

MachineOwAbout.propTypes = {
  name: PropTypes.string,
  about: PropTypes.string,
};

export default MachineOwAbout;
