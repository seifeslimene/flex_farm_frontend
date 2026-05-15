/* eslint-disable react/prop-types */
import { useState } from 'react';
import FeedbackForm from './FeedbackForm.jsx';
import Reviews from './Reviews.jsx';

const Feedback = ({ doneNewReview, setDoneNewReview }) => {
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);

  return (
    <div>
      <Reviews doneNewReview={doneNewReview} setDoneNewReview={setDoneNewReview} />
      {!showFeedbackForm && (
        <div className='text-center'>
          <button className='btn mt-0' onClick={() => setShowFeedbackForm(true) }>
            Give Feedback
          </button>
        </div>
      )}
      {showFeedbackForm && (
        <FeedbackForm
          setShowFeedbackForm={setShowFeedbackForm}
          setDoneNewReview={setDoneNewReview}
        />
      )}
    </div>
  );
};

export default Feedback;
