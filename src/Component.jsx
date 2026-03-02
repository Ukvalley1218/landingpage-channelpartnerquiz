import React, { useState, useEffect } from 'react';
import { FileText, TrendingUp, Shield, X, ChevronRight, Clock, Lock, DollarSign, Building2, Key, CheckCircle2, StepBackIcon, SendToBack, Users } from 'lucide-react';
import logo from './assets/logo.png'
import bgImage from './assets/bg.png'
import { useNavigate } from 'react-router-dom';
// import logo from './assets/logo.png'

const InvestmentCTA = () => {
  const [showQuiz, setShowQuiz] = useState(false);
  const [showIntro, setShowIntro] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [questions, setQuestions] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
  fullName: "",
  email: "",
  phoneCode: "+91",
  phone: "",
  // timeline: ""
});
const navigate = useNavigate();
useEffect(() => {
  const fetchQuestions = async () => {
    try {
      const res = await fetch(
        "https://drmamatajain.valleyhoster.com/api/channel_partner_questions"
      );
      const data = await res.json();

      if (data.success) {
        setQuestions(data.data);
      } else {
        setError("Failed to load questions");
      }
    } catch (err) {
      setError("Server error while fetching questions");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  fetchQuestions();
}, []);

  const startAssessment = () => {
    setShowIntro(true);
  };

  const beginQuiz = () => {
    setShowIntro(false);
    setShowQuiz(true);
  };



  // const handleAnswer = (answer) => {
  //   setAnswers({ ...answers, [currentQuestion]: answer });
    
  //   if (currentQuestion < questions.length - 1) {
  //     setCurrentQuestion(currentQuestion + 1);
  //   } else {
  //     // Quiz completed - show form
  //     setShowQuiz(false);
  //     setShowForm(true);
  //   }
  // };

  const handleAnswer = (answer) => {
    // Get the actual question ID from the API data
    const questionId = questions[currentQuestion].id;
    
    // Store answer with the real question ID as the key
    setAnswers({ ...answers, [questionId]: answer });
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Quiz completed - show form
      setShowQuiz(false);
      setShowForm(true);
    }
  };

 const [isSubmitting, setIsSubmitting] = useState(false);

const handleFormSubmit = async (e) => {
  e.preventDefault();
  
  // Prevent double submission
  if (isSubmitting) return;
  setIsSubmitting(true);
  
  const payload = {
      name: formData.fullName,
      email: formData.email,
      phone_code: formData.phoneCode.replace("+", ""),
      mobile: formData.phone,
      quiz_responses: Object.entries(answers).map(([qid, ans]) => ({
        question_id: Number(qid),
        answer: ans,
      })),
  };

  console.log("Payload being sent:", payload);

  try {
    const res = await fetch(
      "https://drmamatajain.valleyhoster.com/api/channel_partner_quize_post",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    const data = await res.json();
    console.log("Backend response:", data);

    if (data.success) {
      alert("Response submitted successfully!");
      navigate('/success');
    } else {
      alert(data.message || "Submission failed. Try again.");
      setIsSubmitting(false); // Re-enable only on failure
    }
  } catch (err) {
    console.error(err);
    alert("Server error while submitting.");
    setIsSubmitting(false); // Re-enable only on error
  }
};


  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  return (
    <>
      {/* Main CTA Component */}
     
    <div className="relative w-full min-h-screen text-white py-6 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden bg-black">

  {/* Background Image (Laptop & Above) */}
  <img
    src={bgImage}
    alt="Background"
    className=" opacity-25 xl:opacity-55 lg:block absolute inset-0 w-full h-full object-cover z-0"
  />

  {/* Dark Overlay for readability */}
  <div className="hidden lg:block absolute inset-0 bg-black/70 z-10"></div>

  {/* Content */}
  <div className="relative z-20 max-w-md lg:max-w-2xl xl:max-w-3xl w-full">

    {/* Logo */}
    <div className="flex justify-center mb-2 xl:-mt-4">
      <img src={logo} alt="1XL Infra Logo" className="w-50 h-auto" />
    </div>

    {/* Main Content */}
    <div className="text-center mb-4 xl:-mt-2">
      <h1 style={{fontFamily: 'Plus Jakarta Sans'}} className="font-bold text-[32px] sm:text-4xl xl:text-5xl  leading-tight mb-6 lg:mb-8 xl:mb-2 lg:px-8 xl:px-0">
        See If You Qualify To Become A High-Earning Fully-Leased Asset Generating{" "}
        <span className="text-[#E4000B]">Channel Partner</span> with{" "}
        <span className="underline decoration-[#E4000B]">
          1XL Infra
        </span>
      </h1>

      <p
        className="text-[18px]"
        style={{ fontFamily: "Plus Jakarta Sans" }}
      >
        Answer a 2-minute private assessment to check your eligibility.
      </p>
    </div>

    {/* Features */}
    <div className="grid grid-cols-3 gap-4 lg:gap-8 xl:gap-12 mt-12 lg:mt-2 lg:max-w-4xl xl:h-[140px] lg:mx-auto">

      <div className="text-center bg-[#FFFFFF1A] rounded-xl p-4">
        <div className="flex justify-center mb-3 lg:mb-4">
          <Users className="w-6 h-6 lg:w-8 lg:h-8 xl:w-10 xl:h-10 text-[#BF1E2E]" />
        </div>
        <p className="text-gray-400 text-[12px] lg:text-sm xl:text-base">
          <span className="text-[18px] text-white">200+</span><br />
          Active Partners
        </p>
      </div>

      <div className="text-center bg-[#FFFFFF1A] rounded-xl p-4">
        <div className="flex justify-center mb-3 lg:mb-4">
          <DollarSign className="w-6 h-6 lg:w-8 lg:h-8 xl:w-10 xl:h-10 text-[#BF1E2E]" />
        </div>
        <p className="text-gray-400 text-[12px] lg:text-sm xl:text-base">
          <span className="text-[18px] text-white">AED</span><br />
          <span className="text-[18px] text-white">2.5B+</span><br />
          Deals Closed
        </p>
      </div>

      <div className="text-center bg-[#FFFFFF1A] rounded-xl p-4">
        <div className="flex justify-center mb-3 lg:mb-4">
          <TrendingUp className="w-6 h-6 lg:w-8 lg:h-8 xl:w-10 xl:h-10 text-[#BF1E2E]" />
        </div>
        <p className="text-gray-400 text-xs lg:text-sm xl:text-base">
          <span className="text-[18px] text-white">5%+</span><br />
          Avg.<br /> Commission
        </p>
      </div>

    </div>

    {/* CTA Button */}
  <div>
      {/* Your existing content */}
      <button
        onClick={startAssessment}
        className="w-full mt-5 xl:mt-10 cursor-pointer lg:max-w-lg xl:max-w-3xl mx-auto
                   bg-gradient-to-r from-[#E7000B] to-[#C10007]
                   hover:from-yellow-500 hover:to-yellow-600
                   text-white font-bold text-base sm:text-lg lg:text-xl
                   py-4 lg:py-5 xl:py-3 px-10
                   rounded-2xl transition-all duration-300 transform hover:scale-105
                   shadow-lg hover:shadow-xl mb-4
                   flex items-center justify-center gap-3"
      >
        <span className="text-center leading-tight">
          Start Channel Partner
          <br />
          Eligibility Assessment
        </span>

        <svg
          width="7"
          height="11"
          viewBox="0 0 7 11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="ml-2"
        >
          <path
            d="M0.785156 10.2065L5.49586 5.49583L0.785156 0.785126"
            stroke="white"
            strokeWidth="1.57024"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>


    {/* Disclaimer */}
    <p className="text-gray-500 text-center text-xs xl:-mt-2 sm:text-sm lg:text-base">
      • Private • No Obligation • Partner-only access
    </p>

  </div>
</div>


      {/* Intro Modal */}
      {showIntro && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
          <div className="bg-black rounded-3xl max-w-sm md:max-w-md lg:max-w-lg w-full p-8 md:p-10 lg:p-12 relative border-2 border-gray-800">
            {/* Close Button */}
            <button
              onClick={() => setShowIntro(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 cursor-pointer h-6" />
            </button>

            {/* Content */}
            <div className="text-white">
              <p className='text-center text-red-500 bg-gray-100 mx-20 rounded-full py-3 mb-5'>Partner  Assesment</p>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 md:mb-10 text-gray-100 leading-tight">
                This Assessment Helps You Understand
              </h2>

              {/* Benefits List */}
              <ul className="space-y-4 md:space-y-5 mb-8 md:mb-10">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-600 mt-2 flex-shrink-0"></div>
                  <span className="text-gray-300 text-base md:text-lg lg:text-xl leading-relaxed">
                    Your experience level
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-600 mt-2 flex-shrink-0"></div>
                  <span className="text-gray-300 text-base md:text-lg lg:text-xl leading-relaxed">
                    Client profile
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-600 mt-2 flex-shrink-0"></div>
                  <span className="text-gray-300 text-base md:text-lg lg:text-xl leading-relaxed">
                    Deal size compatibility
                  </span>
                </li>
              </ul>

              {/* Time Indicator */}
              <div className="flex items-center gap-2 mb-6 md:mb-8">
                <Clock className="w-5 h-5 md:w-6 md:h-6 text-red-500" />
                <span className="text-gray-400 text-sm md:text-base lg:text-lg">2 Minutes</span>
              </div>

              {/* Begin Button */}
              <button
                onClick={beginQuiz}
                className="w-full cursor-pointer bg-gradient-to-r from-red-400 to-red-600 hover:from-red-600 hover:to-red-600 text-black font-bold text-base md:text-lg lg:text-xl py-4 md:py-5 px-8 rounded-2xl md:rounded-3xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Begin Assessment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quiz Modal */}
      {showQuiz && (
        <div className="fixed inset-0 bg-white z-50 flex mb-5 items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl h-auto max-w-md xl:mt-15 mt-30 xl:max-w-3xl w-full p-6 sm:p-8 md:p-10 relative  ">
            {/* Close Button */}
            <button
              onClick={() => {
                setShowQuiz(false);
                setShowIntro(false);
                setCurrentQuestion(0);
                setAnswers({});
              }}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
  {/* Back Button */}
            {currentQuestion > 0 && (
              <button
                onClick={handleBack}
                className="text-gray-400 top-0 left-0 hover:text-gray-600 text-sm font-medium transition-colors"
              >
                <svg width="33" height="33" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.4062 0C17.9215 0 19.3742 0.193685 20.7642 0.581055C22.1541 0.968424 23.4644 1.5153 24.6948 2.22168C25.9253 2.92806 27.0304 3.78255 28.0103 4.78516C28.9901 5.78776 29.8446 6.8986 30.5737 8.11768C31.3029 9.33675 31.8555 10.6413 32.2314 12.0312C32.6074 13.4212 32.8011 14.8796 32.8125 16.4062C32.8125 17.9215 32.6188 19.3742 32.2314 20.7642C31.8441 22.1541 31.2972 23.4644 30.5908 24.6948C29.8844 25.9253 29.0299 27.0304 28.0273 28.0103C27.0247 28.9901 25.9139 29.8446 24.6948 30.5737C23.4757 31.3029 22.1712 31.8555 20.7812 32.2314C19.3913 32.6074 17.9329 32.8011 16.4062 32.8125C14.891 32.8125 13.4383 32.6188 12.0483 32.2314C10.6584 31.8441 9.34814 31.2972 8.11768 30.5908C6.88721 29.8844 5.78206 29.0299 4.80225 28.0273C3.82243 27.0247 2.96794 25.9139 2.23877 24.6948C1.5096 23.4757 0.957031 22.1712 0.581055 20.7812C0.205078 19.3913 0.0113945 17.9329 0 16.4062C0 14.891 0.193684 13.4383 0.581055 12.0483C0.968424 10.6584 1.5153 9.34814 2.22168 8.11768C2.92806 6.88721 3.78255 5.78206 4.78516 4.80225C5.78776 3.82243 6.8986 2.96794 8.11768 2.23877C9.33675 1.5096 10.6413 0.957031 12.0312 0.581055C13.4212 0.205078 14.8796 0.0113932 16.4062 0ZM16.4062 30.625C17.7165 30.625 18.9754 30.4541 20.1831 30.1123C21.3908 29.7705 22.5187 29.292 23.5669 28.6768C24.6151 28.0615 25.5778 27.321 26.4551 26.4551C27.3324 25.5892 28.0729 24.6322 28.6768 23.584C29.2806 22.5358 29.7591 21.4022 30.1123 20.1831C30.4655 18.964 30.6364 17.7051 30.625 16.4062C30.625 15.096 30.4541 13.8371 30.1123 12.6294C29.7705 11.4217 29.292 10.2938 28.6768 9.24561C28.0615 8.19743 27.321 7.2347 26.4551 6.35742C25.5892 5.48014 24.6322 4.73958 23.584 4.13574C22.5358 3.5319 21.4022 3.05339 20.1831 2.7002C18.964 2.34701 17.7051 2.17611 16.4062 2.1875C15.096 2.1875 13.8371 2.3584 12.6294 2.7002C11.4217 3.04199 10.2938 3.52051 9.24561 4.13574C8.19743 4.75098 7.2347 5.49154 6.35742 6.35742C5.48014 7.22331 4.73958 8.18034 4.13574 9.22852C3.5319 10.2767 3.05338 11.4103 2.7002 12.6294C2.34701 13.8485 2.17611 15.1074 2.1875 16.4062C2.1875 17.7165 2.3584 18.9754 2.7002 20.1831C3.04199 21.3908 3.52051 22.5187 4.13574 23.5669C4.75098 24.6151 5.49154 25.5778 6.35742 26.4551C7.22331 27.3324 8.18034 28.0729 9.22852 28.6768C10.2767 29.2806 11.4103 29.7591 12.6294 30.1123C13.8485 30.4655 15.1074 30.6364 16.4062 30.625ZM12.4243 15.3125H24.0625V17.5H12.4243L17.1753 22.1826L15.6372 23.7549L8.22021 16.4062L15.6372 9.05762L17.1753 10.6299L12.4243 15.3125Z" fill="black" fill-opacity="0.7"/>
</svg>

              </button>
            )}
            <p className='text-center text-sm mb-5 text-[#8A8A8A] '>Channel Partner</p>
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div
                  className="bg-red-600 cursor-pointer  h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Number */}
            <div className="text-center mb-6">
              <span className="text-gray-400 text-sm font-medium">
                QUESTION {currentQuestion + 1}/{questions.length}
              </span>
            </div>

            {/* Question */}
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 text-center leading-tight">
              {questions[currentQuestion].question}
            </h2>

            {/* Subtitle */}
            <p className="text-gray-500 text-sm sm:text-base text-center mb-8">
              {questions[currentQuestion].subtitle}
            </p>

            {/* Options */}
            <div className="space-y-3 mb-6">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className="w-full bg-black cursor-pointer hover:bg-gray-800 text-white text-base sm:text-lg font-medium py-4 px-6 rounded-full transition-all duration-200 text-center"
                >
                  {option}
                </button>
              ))}
            </div>

          
          </div>
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-gray-100 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl mt-20 max-w-md w-full p-6 sm:p-8 md:p-10 relative shadow-2xl ">
            {/* Back Button */}
            <button
              onClick={() => {
                setShowForm(false);
                setShowQuiz(true);
                setCurrentQuestion(questions.length - 1);
              }}
              className="absolute top-6 left-6 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>

            {/* Lock Icon */}
            <div className="flex justify-center mb-6">
              <div className="bg-red-600 rounded-full p-4">
                <Lock className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Title */}
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 text-center leading-tight">
              Your Investor Summary Is Ready
            </h2>

            {/* Subtitle */}
            <p className="text-gray-500 text-sm sm:text-base text-center mb-8">
              Enter your details to receive your personalized investment analysis
            </p>

            {/* Form */}
            <form onSubmit={handleFormSubmit} className="space-y-4 mb-6">
  {/* Full Name */}
  <div>
    <label className="block text-gray-700 text-sm font-medium mb-2">
      Full Name *
    </label>
    <input
      type="text"
      name="fullName"
      value={formData.fullName}
      onChange={handleInputChange}
      placeholder="Your full name"
      required
      className="w-full bg-black text-white px-6 py-4 rounded-full text-base placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
    />
  </div>

  {/* Email */}
  <div>
    <label className="block text-gray-700 text-sm font-medium mb-2">
      Email Address *
    </label>
    <input
      type="email"
      name="email"
      value={formData.email}
      onChange={handleInputChange}
      placeholder="your@email.com"
      required
      className="w-full bg-black text-white px-6 py-4 rounded-full text-base placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
    />
  </div>

  {/* Phone with Country Code (REQUIRED) */}
  <div>
    <label className="block text-gray-700 text-sm font-medium mb-2">
      Phone Number *
    </label>

    <div className="flex gap-3">
      <select
        name="phoneCode"
        value={formData.phoneCode}
        onChange={handleInputChange}
        required
        className="bg-black text-white px-4 py-4 rounded-full text-base border border-gray-700"
      >
        <option value="+971">🇦🇪 +971</option>
        <option value="+91">🇮🇳 +91</option>
        <option value="+1">🇺🇸 +1</option>
        <option value="+44">🇬🇧 +44</option>
      </select>

      <input
        type="tel"
        name="phone"
        value={formData.phone}
        onChange={handleInputChange}
        placeholder="Enter phone number"
        required
        className="w-full bg-black text-white px-6 py-4 rounded-full text-base placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
      />
    </div>
  </div>

  {/* Timeline to Purchase */}
  

  {/* Submit Button */}
  <button
  type="submit" 
  disabled={isSubmitting}
  className={`w-full ${isSubmitting ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'} bg-gradient-to-r from-red-500 to-red-600 hover:from-yellow-500 hover:to-yellow-600 text-black font-bold text-base sm:text-lg py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg disabled:hover:scale-100 disabled:hover:from-red-500 disabled:hover:to-red-600`}
>
  {isSubmitting ? 'Submitting...' : 'Submit Response'}
</button>
</form>

            {/* Privacy Notice */}
            <div className="flex items-start gap-2 text-xs text-gray-500">
              <Lock className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <p>
                Your information is encrypted and will never be shared. We respect your privacy and only use this to send you the investment summary.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Summary Modal */}
      {showSummary && (
        <div className="fixed inset-0 bg-gray-100 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 md:p-10 mb-20 relative shadow-2xl my-8">
            {/* Close Button */}
            <button
              onClick={() => {
                setShowSummary(false);
                setShowQuiz(false);
                setShowForm(false);
                setShowIntro(false);
                setCurrentQuestion(0);
                setAnswers({});
                setFormData({ fullName: '', email: '', phone: '' });
              }}
              className="absolute top-6 right-6 text-blue-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Logo */}
            <div className="flex justify-center mb-2 mt-5">
             <img src={logo} alt="" className='w-50 h-auto' />
            </div>

            {/* Success Icon */}
            <div className="flex justify-center mb-2 mt-35">
              <div className="bg-red-400 rounded-full p-4">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Title */}
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 text-center leading-tight">
              AMBER Aligns With Your Investment Profile
            </h2>

            {/* Subtitle */}
            <p className="text-gray-500 text-sm sm:text-base text-center mb-8">
              Based on your responses, this opportunity matches your criteria
            </p>

            {/* Investment Details Card */}
            <div className="bg-black rounded-2xl p-6 mb-6 space-y-4">
              {/* Annual Income */}
              <div className="flex items-start gap-3">
                <DollarSign className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-xs mb-1">Annual Income Potential</p>
                  <p className="text-white font-bold text-lg">AED 6M</p>
                </div>
              </div>

              {/* Asset Type */}
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-xs mb-1">Asset Type</p>
                  <p className="text-white font-bold text-lg">Fully Leased G+8 Tower</p>
                </div>
              </div>

              {/* Ownership */}
              <div className="flex items-start gap-3">
                <Key className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-xs mb-1">Ownership</p>
                  <p className="text-white font-bold text-lg">Freehold Ownership</p>
                </div>
              </div>

              {/* Lease Status */}
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-xs mb-1">Lease Status</p>
                  <p className="text-white font-bold text-lg">100% Occupied</p>
                </div>
              </div>
            </div>

            {/* Why AMBER Card */}
            <div className="bg-black rounded-2xl p-6 mb-6">
              <h3 className="text-white font-bold text-lg mb-4">Why AMBER Fits Your Profile</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0 mt-2"></div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Institutional-grade asset with proven track record
                  </p>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0 mt-2"></div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Prime location in Dubai's premium business district
                  </p>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0 mt-2"></div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Professional asset management with quarterly reporting
                  </p>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0 mt-2"></div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Diversified tenant mix across corporate sectors
                  </p>
                </li>
              </ul>
            </div>

            {/* Footer Note */}
            <p className="text-gray-500 text-xs text-center leading-relaxed">
              Our investment team will contact you within 24 hours to discuss deal details
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default InvestmentCTA;