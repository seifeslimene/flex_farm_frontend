/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import uploadImageToCloudinary from './../../Utils/uploadCloudinary';
import getToken, { BASE_URL } from './../../config';
import { toast } from 'react-toastify';

const Profile = ({ machineOwnerData }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    bio: '',
    gender: '',
    about: '',
    photo: null,
  });

  useEffect(() => {
    setFormData({
      name: machineOwnerData?.name,
      email: machineOwnerData?.email,
      password: '',
      phone: '',
      bio: '',
      gender: '',
      about: machineOwnerData?.about,
      photo: machineOwnerData?.photo,
    });
  }, [machineOwnerData]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleFileInputChange = async (event) => {
    const file = event.target.files[0];
    const data = await uploadImageToCloudinary(file);
    setFormData({ ...formData, photo: data?.url });
  };

  const updateProfileHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        `${BASE_URL}/machineOwners/${machineOwnerData._id}`,
        {
          method: 'PUT',
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${getToken()}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await res.json();
      if (!res.ok) {
        throw Error(result.message);
      }

      toast.success(result.message);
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

  const addQualification = (e) => {
    e.preventDefault();

    addItem('qualifications', {
      startingDate: '',
      endingDate: '',
      degree: 'PHD',
      university: 'msila',
    });
  };

  const handleQualificationChange = (event, index) => {
    handleReusableInputChangeFunc('qualifications', index, event);
  };

  const deleteQualification = (e, index) => {
    e.preventDefault();
    deleteItem('qualifications', index);
  };

  const addExperience = (e) => {
    e.preventDefault();

    addItem('experiences', {
      startingDate: '',
      endingDate: '',
      position: 'senior surgeon',
      hosbital: 'msila',
    });
  };

  const handleExperienceChange = (event, index) => {
    handleReusableInputChangeFunc('experiences', index, event);
  };

  const deleteExperience = (e, index) => {
    e.preventDefault();
    deleteItem('experiences', index);
  };

  const addTimeSlot = (e) => {
    e.preventDefault();

    addItem('timeSlots', {
      day: 'sunday',
      startingTime: '10:00',
      endingTime: '03:00',
    });
  };

  const handleTimeSlotChange = (event, index) => {
    handleReusableInputChangeFunc('timeSlots', index, event);
  };

  const deleteTimeSlot = (e, index) => {
    e.preventDefault();
    deleteItem('timeSlots', index);
  };

  return (
    <div>
      <h2 className='text-headingColor font-bold text-[24px] leading-9 mb-10'>
        Profile Information
      </h2>

      <form>
        <div className='mb-5'>
          <p className='form-label'>Name*</p>
          <input
            type='text'
            name='name'
            value={formData.name}
            onChange={handleInputChange}
            placeholder='Full Name'
            className='form__input'
          />
        </div>
        <div className='mb-5'>
          <p className='form-label'>Email*</p>
          <input
            type='email'
            name='email'
            value={formData.email}
            onChange={handleInputChange}
            placeholder='Email'
            className='form__input'
            readOnly
            aria-readonly
            disabled={true}
          />
        </div>
        <div className='mb-5'>
          <p className='form-label'>Phone*</p>
          <input
            type='number'
            name='number'
            value={formData.phone}
            onChange={handleInputChange}
            placeholder='Phone number'
            className='form__input'
          />
        </div>
        <div className='mb-5'>
          <p className='form-label'>Bio*</p>
          <input
            type='text'
            name='boi'
            value={formData.bio}
            onChange={handleInputChange}
            placeholder='Bio'
            className='form__input'
            maxLength={100}
          />
        </div>

        <div className='mb-5'>
          <div className='grid grid-cols-3 gap-5 mb-[30px]'>
            <div>
              <p className='form__lable'>Gender*</p>
              <select
                name='gender'
                value={formData.gender}
                onChange={handleInputChange}
                className='form__input py-3.5'
              >
                <option value=''>Select</option>
                <option value='male'>Male</option>
                <option value='female'>Female</option>
              </select>
            </div>
          </div>
        </div>

        <div className='mb-5'>
          <p className='form__label'>About*</p>
          <textarea
            name='about'
            rows={5}
            value={formData.about}
            placeholder='Write about you'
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

          <div className='relative w-[130px] h-[36px]'>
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
              Upload Photo
            </label>
          </div>
        </div>

        <div className='mt-7'>
          <button
            type='submit'
            onClick={updateProfileHandler}
            className='bg-primaryColor text-white text-[18px] leading-[30px] w-full
                py-3 px-4 rounded-lg'
          >
            Update Profile
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
