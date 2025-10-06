import React, { useState } from 'react';
import Card from './shared/Card.jsx';
import Button from './shared/Button.jsx';
import PaymentModal from './PaymentModal.jsx';

const PricingPage = ({ currentPlan = 'free', onSelectPlan, hospitalId }) => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const plans = [
    {
      id: 'pro',
      name: 'Professional',
      price: 14999,
      description: 'Advanced features for growing hospitals',
      features: [
        'Unlimited bed updates',
        'Advanced analytics & insights',
        'Priority email & phone support',
        'Up to 5 admin users',
        'Priority hospital listing',
        'Custom branding',
        'API access',
        'Real-time notifications',
        'Patient request management',
      ],
      limitations: [],
      color: 'blue',
      popular: true,
      badge: 'Most Popular',
    },
  ];

  const formatPrice = (price) => {
    return `₹${price.toLocaleString('en-IN')}`;
  };

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    if (onSelectPlan) {
      onSelectPlan(selectedPlan.id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Select the perfect plan for your hospital's needs
          </p>

        </div>

        {/* Pricing Cards */}
        <div className="flex justify-center mb-12">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative max-w-md w-full ${
                plan.popular
                  ? 'ring-2 ring-primary shadow-xl scale-105'
                  : 'hover:shadow-lg'
              } transition-all duration-200`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-6 pt-4">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                
                {/* Price */}
                <div className="mb-4">
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-gray-900">
                      {formatPrice(plan.price)}
                    </span>
                    <span className="text-gray-600 ml-2">
                      /year
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    ₹{(plan.price / 12).toLocaleString('en-IN')}/month billed annually
                  </p>
                </div>

                {/* CTA Button */}
                <Button
                  onClick={() => handleSelectPlan(plan)}
                  variant={plan.popular ? 'primary' : 'secondary'}
                  className="w-full"
                  disabled={currentPlan === plan.id}
                >
                  {currentPlan === plan.id ? 'Current Plan' : `Choose ${plan.name}`}
                </Button>
              </div>

              {/* Features List */}
              <div className="border-t pt-6">
                <p className="font-semibold text-gray-900 mb-3">
                  What's included:
                </p>
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                  {plan.limitations.map((limitation, index) => (
                    <li key={`limit-${index}`} className="flex items-start opacity-50">
                      <svg
                        className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                      <span className="text-gray-500 text-sm line-through">
                        {limitation}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>


        {/* FAQ Section */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            <FAQItem
              question="Can I change my plan later?"
              answer="Yes! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle."
            />
            <FAQItem
              question="What payment methods do you accept?"
              answer="We accept all major credit cards, debit cards, UPI, net banking, and bank transfers for enterprise plans."
            />
            <FAQItem
              question="Is there a contract or can I cancel anytime?"
              answer="No long-term contracts required. You can cancel your subscription at any time with no cancellation fees."
            />
            <FAQItem
              question="Do you offer refunds?"
              answer="Yes, we offer a 30-day money-back guarantee for all paid plans. If you're not satisfied, we'll refund your payment."
            />
            <FAQItem
              question="What happens if I exceed my plan limits?"
              answer="We'll notify you when you're approaching your limits. You can upgrade your plan or purchase additional capacity as needed."
            />
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && selectedPlan && (
        <PaymentModal
          plan={selectedPlan}
          hospitalId={hospitalId}
          onClose={() => {
            setShowPaymentModal(false);
            setSelectedPlan(null);
          }}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
};

// Helper component for FAQ items
const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 pb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full text-left"
      >
        <h3 className="text-lg font-semibold text-gray-900">{question}</h3>
        <svg
          className={`w-5 h-5 text-gray-500 transition-transform ${
            isOpen ? 'transform rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && <p className="mt-3 text-gray-600">{answer}</p>}
    </div>
  );
};

export default PricingPage;
