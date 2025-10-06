import React, { useState } from 'react';
import Button from './shared/Button.jsx';
import Card from './shared/Card.jsx';

const StarRating = ({ rating, setRating }) => {
  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => setRating(star)}
          className={`text-3xl transition-colors ${star <= rating ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-300'}`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

const ReviewModal = ({ hospital, onClose, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [author, setAuthor] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating > 0 && comment && author) {
      onSubmit(hospital.id, { author, rating, comment });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center pb-4 border-b">
          <h2 className="text-2xl font-bold text-primary">{hospital.name} - Reviews</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
        </div>

        <div className="flex-grow overflow-y-auto my-6 pr-2 space-y-4">
            {hospital.reviews.length > 0 ? (
                hospital.reviews.map(r => (
                    <div key={r.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between">
                            <p className="font-semibold">{r.author}</p>
                            <div className="flex text-yellow-400">
                                {'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}
                            </div>
                        </div>
                        <p className="text-gray-600 mt-1">{r.comment}</p>
                    </div>
                ))
            ) : (
                <p className="text-gray-500 text-center">No reviews yet. Be the first to add one!</p>
            )}
        </div>

        <form onSubmit={handleSubmit} className="pt-4 border-t">
            <h3 className="text-lg font-semibold mb-3">Write Your Review</h3>
            <div className="mb-3">
                <input
                    type="text"
                    placeholder="Your Name"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full p-2 border rounded-lg focus:ring-primary focus:outline-none"
                    required
                />
            </div>
            <div className="mb-3">
                <StarRating rating={rating} setRating={setRating} />
            </div>
            <textarea
                placeholder="Share your experience..."
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full p-2 border rounded-lg focus:ring-primary focus:outline-none"
                required
            />
            <div className="flex justify-end gap-3 mt-4">
                <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                <Button type="submit" disabled={!rating || !comment || !author}>Submit Review</Button>
            </div>
        </form>
      </Card>
    </div>
  );
};

export default ReviewModal;


