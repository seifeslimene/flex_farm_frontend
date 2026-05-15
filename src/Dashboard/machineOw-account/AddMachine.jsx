/* eslint-disable react/prop-types */
import { useState, useContext } from 'react';
import uploadImageToCloudinary from './../../Utils/uploadCloudinary';
import getToken, { BASE_URL } from './../../config';
import { toast } from 'react-toastify';
import { authContext } from '../../context/constants.jsx';

const Profile = ({ setTab, setNewMachineAdded }) => {
  const { user } = useContext(authContext);

  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    price: '',
    about: '',
    photo: null,
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileInputChange = async (event) => {
    const file = event.target.files[0];
    const data = await uploadImageToCloudinary(file);
    setFormData({ ...formData, photo: data?.url });
  };

  const addMachineHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        `${BASE_URL}/machines/create`,
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${getToken()}`,
          },
          body: JSON.stringify({ ...formData, machineOwner: user._id }),
        }
      );

      const result = await res.json();
      if (!res.ok) {
        throw Error(result.message);
      }

      toast.success(result.message);
      setTab('machines');
      setNewMachineAdded(true)
    } catch (err) {
      toast.error(err.message);
    }
  };

  // reusable function for adding item
  const addItem = (key, item) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      [key]: [prevFormData[key], item],
    }));
  };

  // reusable input change function
  const handleReusableInputChangeFunc = (key, index, event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => {
      const updateItems = [...prevFormData[key]];
      updateItems[index][name] = value;
      return {
        ...prevFormData,
        [key]: updateItems,
      };
    });
  };

  // reusable function for deleting item
  const deleteItem = (key, index) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      [key]: prevFormData[key].filter((_, i) => i !== index),
    }));
  };

  return (
    <div>
      <h2 className='text-headingColor font-bold text-[24px] leading-9 mb-10'>
        Add A Machine
      </h2>

      <form>
        <div className='mb-5'>
          <p className='form-label'>Name*</p>
          <input
            type='text'
            name='name'
            value={formData.name}
            onChange={handleInputChange}
            placeholder='Machine Name'
            className='form__input'
          />
        </div>
        <div className='mb-5'>
          <p className='form-label'>Brand*</p>
          <input
            type='text'
            name='brand'
            value={formData.brand}
            onChange={handleInputChange}
            placeholder='Brand'
            className='form__input'
          />
        </div>
        <div className='mb-5'>
          <p className='form-label'>Price*</p>
          <input
            type='number'
            name='price'
            value={formData.price}
            onChange={handleInputChange}
            placeholder='Price'
            className='form__input'
          />
        </div>

        <div className='mb-5'>
          <p className='form__label'>About*</p>
          <textarea
            name='about'
            rows={5}
            value={formData.about}
            placeholder='Write about your machine'
            onChange={handleInputChange}
            className='form__input'
          ></textarea>
        </div>

        <div className='mb-5 flex items-center'>
          {formData.photo && (
            <figure
              className='w-[60px] h[60px] rounded-full border-2 border-solid border-primaryColor
               flex items-center justify-between'
            >
              <img
                src={formData.photo}
                alt=''
                className='w-full rounded-full'
              />
            </figure>
          )}

          <div className='relative w-[230px] h-[40px]'>
            <input
              type='file'
              name='photo'
              id='customFile'
              onChange={handleFileInputChange}
              accept='.jpg, .png'
              className='absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer'
            />
            <label
              htmlFor='customFile'
              className='absolute top-0 left-0 w-full h-full items-center text-center
                  px-[0.75rem] py-[0.375rem] text-[15px] leading-6 overflow-hidden bg-[#0066ff46]
                   text-headingColor font-semibold rounded-lg truncate cursor-pointer'
            >
              Upload Machine Photo
            </label>
          </div>
        </div>

        <div className='mt-7'>
          <button
            type='submit'
            onClick={addMachineHandler}
            className='bg-primaryColor text-white text-[18px] leading-[30px] w-full
                py-3 px-4 rounded-lg'
          >
            Add Machine
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
