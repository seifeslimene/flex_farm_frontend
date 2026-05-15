const SidePanel = () => {
  return (
    <div className='shadow-panelShadow p-3 lg:p-5 rounded-md'>
      <div className='mt-[30px]'>
        <div>
          <p className='text__para mt-0 font-semibold text-headingColor'>
            location of the machine:
          </p>
          <ul className='mt-3'>
            <li className='flex items-center justify-between mb-2'>
              <p className='text-[15px] leading-6 text-textColor font-semibold'>
                Postal Code:
              </p>
              <p className='text-[15px] leading-6 text-textColor font-semibold'>
                28000
              </p>
            </li>
            <li className='flex items-center justify-between mb-2'>
              <p className='text-[15px] leading-6 text-textColor font-semibold'>
                city:
              </p>
              <p className='text-[15px] leading-6 text-textColor font-semibold'>
                mtarfa
              </p>
            </li>
            <li className='flex items-center justify-between mb-2'>
              <p className='text-[15px] leading-6 text-textColor font-semibold'>
                willaya:
              </p>
              <p className='text-[15px] leading-6 text-textColor font-semibold'>
                Msila
              </p>
            </li>
          </ul>
        </div>
      </div>

      <button className='btn-yellow px-2 w-full rounded-md'>Rate Me</button>
    </div>
  );
};

export default SidePanel;
