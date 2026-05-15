import { useRef, useEffect } from 'react';
import { AiFillStar } from 'react-icons/ai';
import { formateDate } from '../../Utils/formateDate';
import { BASE_URL } from './../../config';
import useFetchData from '../../hooks/useFetchData';
import { useParams } from 'react-router-dom';
import PropTypes from 'prop-types';
import scrollToView from '../../Utils/scroll-to-view';
import Spinner from '../../components/Spinner/Spinner';

const Reviews = ({ doneNewReview, setDoneNewReview }) => {
  const { id } = useParams();
  const allReviewsRef = useRef(null);

  const {
    data: machineOwner,
    loading,
    // error,
  } = useFetchData(
    `${BASE_URL}/machineOwners/${id}?newReview=${doneNewReview}`
  );

  useEffect(() => {
    if (doneNewReview) {
      scrollToView({ element: allReviewsRef.current, delay: 500 });
      setDoneNewReview(false);
    }
  }, [doneNewReview, setDoneNewReview]);

  const { reviews, totalRating } = machineOwner;

  return (
    <div className='mb-[50px]'>
      {loading ? (
        <Spinner color='green' style={{ textAlign: 'center' }} />
      ) : (
        <>
          {reviews && (
            <h4
              ref={allReviewsRef}
              className='text-[20px] leading-[30px] font-bold text-headingColor mb-[30px]'
            >
              All reviews ({totalRating})
            </h4>
          )}
          {reviews?.map((review, index) => (
            <div key={index} className='flex justify-between gap-10 mb-[30px]'>
              <div className='flex gap-3'>
                <figure className='w-10 h-10 rounded-full'>
                  <img className='w-full' src={review?.user?.photo} alt='' />
                </figure>

                <div>
                  <h5 className='text-[16px] leading-6 text-primaryColor font-bold'>
                    {review?.user?.name}
                  </h5>
                  <p className='text-[14px] leading-6 text-textColor'>
                    {formateDate(review?.createdAt)}
                  </p>
                  <p className='text__para mt-3 font-medium text-[15px]'>
                    {review.reviewText}
                  </p>
                </div>
              </div>

              <div className='flex gap-1'>
                {[...Array(review?.rating).keys()].map((_, index) => (
                  <AiFillStar key={index} color='#0067FF' />
                ))}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

Reviews.propTypes = {
  doneNewReview: PropTypes.bool,
  setDoneNewReview: PropTypes.func,
};

export default Reviews;
