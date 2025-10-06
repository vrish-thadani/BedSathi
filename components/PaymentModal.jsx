import React, { useState } from 'react';
import Button from './shared/Button.jsx';
import Card from './shared/Card.jsx';
import { saveSubscription } from '../lib/realtimeDatabase.js';

const PaymentModal = ({ plan, hospitalId, onClose, onSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi', 'card', 'netbanking'
  const [transactionId, setTransactionId] = useState('');
  const [loading, setLoading] = useState(false);
  
  // UPI Details
  const UPI_ID = 'vrish@ptyes';
  const QR_CODE_URL = 'https://i.imgur.com/placeholder.png'; // Will use inline SVG/image

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    
    if (!transactionId) {
      alert('Please enter transaction ID');
      return;
    }

    setLoading(true);
    
    try {
      // Save subscription to database
      await saveSubscription(hospitalId, {
        plan: plan.id,
        planName: plan.name,
        amount: plan.price,
        status: 'pending', // Will be verified manually
        paymentMethod,
        transactionId,
        startDate: Date.now(),
        endDate: Date.now() + (365 * 24 * 60 * 60 * 1000) // 1 year
      });
      
      alert('✅ Payment submitted! We will verify and activate your subscription within 24 hours.');
      
      if (onSuccess) {
        onSuccess();
      }
      
      onClose();
    } catch (error) {
      console.error('Error saving payment:', error);
      alert('Error submitting payment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-blue-600 text-white p-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold">Complete Payment</h2>
              <p className="text-blue-100 mt-1">{plan.name} Plan</p>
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
        </div>

        {/* Body */}
        <div className="p-6">
          {/* Plan Summary */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Plan</p>
                <p className="text-xl font-bold text-gray-900">{plan.name}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Amount</p>
                <p className="text-3xl font-bold text-primary">₹{plan.price.toLocaleString('en-IN')}</p>
                <p className="text-xs text-gray-500">per year</p>
              </div>
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Select Payment Method</h3>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setPaymentMethod('upi')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  paymentMethod === 'upi'
                    ? 'border-primary bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-1">📱</div>
                  <p className="text-sm font-semibold">UPI</p>
                </div>
              </button>
              
              <button
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  paymentMethod === 'card'
                    ? 'border-primary bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-1">💳</div>
                  <p className="text-sm font-semibold">Card</p>
                </div>
              </button>
              
              <button
                onClick={() => setPaymentMethod('netbanking')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  paymentMethod === 'netbanking'
                    ? 'border-primary bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-1">🏦</div>
                  <p className="text-sm font-semibold">Net Banking</p>
                </div>
              </button>
            </div>
          </div>

          {/* UPI Payment Details */}
          {paymentMethod === 'upi' && (
            <div className="mb-6">
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4 text-center">Scan QR Code to Pay</h3>
                
                {/* QR Code - Actual QR Code */}
                <div className="bg-gradient-to-br from-blue-400 to-blue-600 p-6 rounded-xl shadow-lg mb-4 flex justify-center">
                  <div className="bg-white p-6 rounded-2xl shadow-xl">
                    <div className="flex flex-col items-center">
                      {/* Instructions for adding QR */}
                      <div className="text-center mb-4">
                        <p className="text-sm font-semibold text-gray-700">Scan with any UPI app</p>
                      </div>
                      
                      {/* QR Code Image */}
                      <img 
                        src="/payment-qr.png" 
                        alt="Payment QR Code - vrish@ptyes"
                        className="w-72 h-72 rounded-lg object-contain"
                        onError={(e) => {
                          // Fallback if image not found
                          e.target.style.display = 'none';
                          e.target.nextElementSibling.style.display = 'flex';
                        }}
                      />
                      
                      {/* Fallback UI if QR image not found */}
                      <div style={{display: 'none'}} className="w-72 h-72 bg-white rounded-lg flex flex-col items-center justify-center border-4 border-gray-200 p-4">
                        <div className="text-center">
                          <div className="text-6xl mb-4">📱</div>
                          <p className="font-bold text-gray-900 text-lg mb-2">Use UPI ID to Pay</p>
                          <div className="bg-gradient-to-r from-orange-400 to-orange-500 px-6 py-3 rounded-lg inline-flex items-center gap-2 mb-4">
                            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                            </svg>
                            <span className="font-bold text-white text-xl">vrish@ptyes</span>
                          </div>
                          <p className="text-sm text-gray-600">Open any UPI app and enter this ID</p>
                          <p className="text-xs text-gray-500 mt-4">
                            💡 Add <code className="bg-gray-100 px-2 py-1 rounded">payment-qr.png</code> to public folder
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* UPI Details */}
                <div className="space-y-3 text-center">
                  <p className="text-sm font-semibold text-gray-700">Pay using UPI ID:</p>
                  <div className="bg-white px-6 py-3 rounded-lg border-2 border-purple-300 shadow-sm">
                    <p className="font-mono font-bold text-gray-900 text-lg">vrish@ptyes</p>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText('vrish@ptyes');
                      alert('✅ UPI ID copied to clipboard!');
                    }}
                    className="inline-flex items-center gap-2 text-sm text-white bg-primary hover:bg-blue-700 px-4 py-2 rounded-lg font-semibold transition-all"
                  >
                    📋 Copy UPI ID
                  </button>
                </div>

                <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-xs text-yellow-800">
                    <strong>⚠️ Important:</strong> After payment, enter the transaction ID below to complete your subscription.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Card Payment */}
          {paymentMethod === 'card' && (
            <div className="mb-6 p-6 bg-gray-50 rounded-lg border">
              <p className="text-center text-gray-600">
                💳 Card payment integration coming soon!
              </p>
              <p className="text-center text-sm text-gray-500 mt-2">
                Please use UPI for now
              </p>
            </div>
          )}

          {/* Net Banking */}
          {paymentMethod === 'netbanking' && (
            <div className="mb-6 p-6 bg-gray-50 rounded-lg border">
              <p className="text-center text-gray-600">
                🏦 Net Banking integration coming soon!
              </p>
              <p className="text-center text-sm text-gray-500 mt-2">
                Please use UPI for now
              </p>
            </div>
          )}

          {/* Transaction ID Input */}
          <form onSubmit={handlePaymentSubmit}>
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Transaction ID / Reference Number *
              </label>
              <input
                type="text"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                placeholder="Enter transaction ID after payment"
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                You'll receive this after completing the payment
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                type="button"
                variant="secondary"
                onClick={onClose}
                disabled={loading}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading || !transactionId}
                className="flex-1"
              >
                {loading ? '⏳ Processing...' : '✅ Confirm Payment'}
              </Button>
            </div>
          </form>

          {/* Instructions */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-blue-900 mb-2">📋 Payment Steps:</h4>
            <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
              <li>Scan the QR code or use UPI ID</li>
              <li>Complete payment in your UPI app</li>
              <li>Copy the transaction ID from payment confirmation</li>
              <li>Enter transaction ID above and click "Confirm Payment"</li>
              <li>We'll verify and activate within 24 hours</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
