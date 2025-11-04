import { useState } from 'react'

function GivePage() {
  const [showMomoModal, setShowMomoModal] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState(null)

  const givingTypes = [
    {
      title: 'Tithe & Offering',
      description: 'Regular giving to support ministry operations',
      amount: '10% of income',
      icon: '💰'
    },
    {
      title: 'Special Projects',
      description: 'Support specific ministry initiatives',
      amount: 'Any amount',
      icon: '🎯'
    },
    {
      title: 'Missions',
      description: 'Help us reach the world with the Gospel',
      amount: 'Any amount',
      icon: '🌍'
    }
  ]

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert('MOMO code copied to clipboard!')
  }

  return (
    <section className="min-h-screen bg-white text-gray-900 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Partner With Us
          </h1>
          <div className="mx-auto h-1 w-32 bg-orange-500" />
          <p className="mt-8 text-xl text-gray-600 max-w-3xl mx-auto">
            Your giving helps us reach more people with the Gospel, care for families, and expand God's kingdom.
          </p>
        </div>

      {/* Mobile Money Modal */}
{showMomoModal && (
  <div 
    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-2"
    onClick={() => setShowMomoModal(false)}
  >
    <div 
      className="bg-white rounded-3xl w-full max-w-md border border-gray-200 shadow-2xl max-h-[90vh] overflow-y-auto"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Mobile Money</h2>
          <button
            onClick={() => setShowMomoModal(false)}
            className="text-gray-400 hover:text-gray-900 text-3xl w-10 h-10 flex items-center justify-center"
          >
            ×
          </button>
        </div>

        <div className="space-y-6">
          {/* MOMO Icon */}
          <div className="flex justify-center mb-4 sm:mb-6">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200">
              <span className="text-4xl sm:text-5xl">📱</span>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">How to Give</h3>
            <ol className="space-y-3 text-gray-700 text-sm sm:text-base">
              <li className="flex items-start gap-3">
                <span className="bg-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
                <span>Dial the MOMO code on your mobile phone</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
                <span>Enter the amount you wish to donate</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
                <span>Confirm the transaction with your PIN</span>
              </li>
            </ol>
          </div>

          {/* MOMO Code */}
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200">
            <p className="text-sm text-gray-600 mb-3 text-center">Dial this code:</p>
            <div className="bg-white rounded-xl p-5 border border-gray-300">
              <p className="text-2xl sm:text-3xl font-mono font-bold text-center text-gray-900 tracking-wider">
                *182*8*1*032088#
              </p>
            </div>
            <button
              onClick={() => copyToClipboard('*182*8*1*032088#')}
              className="mt-4 w-full py-3 px-6 bg-gray-200 hover:bg-gray-300 text-gray-900 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <span>📋</span>
              Copy Code
            </button>
          </div>

          {/* Account Info */}
          <div className="bg-orange-50 rounded-2xl p-5 border border-orange-200">
            <p className="text-sm text-orange-700 text-center">
              <span className="font-semibold">Registered to:</span> PHD Ministry
            </p>
          </div>

          {/* Close Button */}
          <button
            onClick={() => setShowMomoModal(false)}
            className="w-full py-3 sm:py-4 px-6 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold text-lg transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  </div>
)}


        {/* Payment Method Card */}
        <div className="mb-10 max-w-md mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Give Now</h2>
          <div className="bg-white rounded-3xl p-8 border border-gray-200 hover:border-gray-300 transition-all shadow-lg hover:shadow-xl">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200">
                <span className="text-4xl">📱</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-3">Mobile Money</h3>
            <p className="text-gray-600 text-center mb-8">
              Quick and secure mobile payments via MTN Mobile Money
            </p>
            <button
              onClick={() => setShowMomoModal(true)}
              className="w-full py-4 px-6 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold text-lg transition-colors"
            >
              Give Now
            </button>
          </div>
        </div>

        {/* Ways to Give */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Ways to Give</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {givingTypes.map((type) => (
              <div key={type.title} className="bg-white rounded-3xl p-6 border border-gray-200 hover:border-gray-300 transition-all shadow-lg hover:shadow-xl">
                <div className="flex items-center mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mr-4 border border-gray-200">
                    <span className="text-2xl">{type.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{type.title}</h3>
                    <p className="text-gray-500 text-sm">{type.amount}</p>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">{type.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Statement */}
        <div className="bg-white rounded-3xl p-8 md:p-12 text-center border border-gray-200 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Your Impact</h2>
          <div className="grid gap-8 sm:grid-cols-3 mb-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-500 mb-2">500+</div>
              <p className="text-gray-600">Lives Transformed</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-500 mb-2">50+</div>
              <p className="text-gray-600">Community Programs</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-500 mb-2">10+</div>
              <p className="text-gray-600">Nations Reached</p>
            </div>
          </div>
          <p className="text-gray-600 text-lg mb-8 max-w-3xl mx-auto">
            Each contribution is securely processed and goes directly to ministry work and community outreach. 
            Together, we're making a difference in the world for God's kingdom.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="py-3 px-8 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold transition-colors inline-block"
            >
              Contact Us
            </a>
            <a 
              href="/about" 
              className="py-3 px-8 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-xl font-semibold transition-colors inline-block border border-gray-200"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default GivePage