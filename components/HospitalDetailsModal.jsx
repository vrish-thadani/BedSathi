import React, { useState } from 'react';
import Button from './shared/Button.jsx';
import Card from './shared/Card.jsx';
import { addPatientRequest, addReview } from '../lib/realtimeDatabase.js';
import { PatientSeverity } from '../types.js';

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

const HospitalDetailsModal = ({ hospital, user, onClose, onSubmitReview }) => {
  const [activeTab, setActiveTab] = useState('book'); // 'book' or 'reviews'
  
  // Review state
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [author, setAuthor] = useState(user?.displayName || '');
  
  // Booking state
  const [patientName, setPatientName] = useState(user?.displayName || '');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [address, setAddress] = useState('');
  const [bedType, setBedType] = useState('general');
  const [severity, setSeverity] = useState(PatientSeverity.MEDIUM);
  const [symptoms, setSymptoms] = useState('');
  const [medicalHistory, setMedicalHistory] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (rating > 0 && comment && author) {
      setLoading(true);
      try {
        await addReview(hospital.id, {
          author,
          rating,
          comment,
          userId: user?.uid || 'guest'
        });
        setSuccessMessage('✅ Review submitted successfully!');
        setTimeout(() => {
          onSubmitReview(hospital.id, { author, rating, comment });
          onClose();
        }, 1500);
      } catch (error) {
        alert('Error submitting review: ' + error.message);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const requestData = {
        name: patientName,
        age: parseInt(age),
        gender,
        contact,
        email,
        address,
        severity,
        bedType,
        symptoms,
        medicalHistory,
        hospitalId: hospital.id,
        hospitalName: hospital.name,
        userId: user?.uid || 'guest',
        status: 'pending'
      };
      
      await addPatientRequest(requestData);
      setSuccessMessage('✅ Bed request submitted! Admin will review your request.');
      
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      alert('Error submitting request: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-blue-600 text-white p-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold">{hospital.name}</h2>
              <p className="text-blue-100 mt-1">📍 {hospital.location}</p>
            </div>
            <button 
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Tabs */}
          <div className="flex gap-4 mt-4">
            <button
              onClick={() => setActiveTab('book')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                activeTab === 'book'
                  ? 'bg-white text-primary'
                  : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
              }`}
            >
              🏥 Book Bed
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                activeTab === 'reviews'
                  ? 'bg-white text-primary'
                  : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
              }`}
            >
              ⭐ Reviews
            </button>
          </div>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 m-6">
            <p className="text-green-800 font-semibold">{successMessage}</p>
          </div>
        )}

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {activeTab === 'book' ? (
            /* Bed Booking Form */
            <form onSubmit={handleBookingSubmit} className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-blue-900 mb-2">📋 Available Beds</h3>
                <div className="grid grid-cols-4 gap-3">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">{hospital.beds.general}</p>
                    <p className="text-xs text-gray-600">General</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{hospital.beds.oxygen}</p>
                    <p className="text-xs text-gray-600">Oxygen</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-orange-600">{hospital.beds.icu}</p>
                    <p className="text-xs text-gray-600">ICU</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-red-600">{hospital.beds.ventilator}</p>
                    <p className="text-xs text-gray-600">Ventilator</p>
                  </div>
                </div>
              </div>

              <h3 className="text-lg font-bold text-gray-900">Patient Information</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Patient Name *</label>
                  <input
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Age *</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                    required
                    min="1"
                    max="120"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Gender *</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Contact Number *</label>
                  <input
                    type="tel"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91-9876543210"
                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Address *</label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={2}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Required Bed Type *</label>
                  <select
                    value={bedType}
                    onChange={(e) => setBedType(e.target.value)}
                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                  >
                    <option value="general">General Bed</option>
                    <option value="oxygen">Oxygen Bed</option>
                    <option value="icu">ICU Bed</option>
                    <option value="ventilator">Ventilator Bed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Severity *</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(parseInt(e.target.value))}
                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                  >
                    <option value={PatientSeverity.LOW}>Low</option>
                    <option value={PatientSeverity.MEDIUM}>Medium</option>
                    <option value={PatientSeverity.HIGH}>High</option>
                    <option value={PatientSeverity.CRITICAL}>Critical</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Symptoms *</label>
                <textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Describe current symptoms..."
                  rows={2}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Medical History</label>
                <textarea
                  value={medicalHistory}
                  onChange={(e) => setMedicalHistory(e.target.value)}
                  placeholder="Any existing medical conditions..."
                  rows={2}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button type="button" variant="secondary" onClick={onClose} disabled={loading}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? 'Submitting...' : '🏥 Request Bed'}
                </Button>
              </div>
            </form>
          ) : (
            /* Reviews Section */
            <div>
              <div className="space-y-4 mb-6">
                {hospital.reviews && hospital.reviews.length > 0 ? (
                  hospital.reviews.map((r, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg border">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-gray-900">{r.author}</p>
                        <div className="flex text-yellow-400 text-lg">
                          {'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}
                        </div>
                      </div>
                      <p className="text-gray-700">{r.comment}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to add one!</p>
                )}
              </div>

              <form onSubmit={handleReviewSubmit} className="pt-6 border-t">
                <h3 className="text-lg font-semibold mb-4">Write Your Review</h3>
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                    required
                  />
                </div>
                <div className="mb-4">
                  <StarRating rating={rating} setRating={setRating} />
                </div>
                <textarea
                  placeholder="Share your experience..."
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none mb-4"
                  required
                />
                <div className="flex justify-end gap-3">
                  <Button type="button" variant="secondary" onClick={onClose} disabled={loading}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={!rating || !comment || !author || loading}>
                    {loading ? 'Submitting...' : 'Submit Review'}
                  </Button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HospitalDetailsModal;
