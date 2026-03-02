import { useEffect } from "react";
import { CheckCircle2, ArrowRight, Clock } from "lucide-react";
import logo from "./assets/logo.png";

export default function SuccessPage() {
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     window.location.href = "https://amber.lp.infra.1xl.com/";
  //   }, 5000); // 5 seconds redirect

  //   return () => clearTimeout(timer);
  // }, []);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl text-center">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src={logo} alt="1XL Infra" className="h-10" />
        </div>

        {/* Success Icon */}
        <div className="flex justify-center mb-5">
          <div className="bg-red-600 rounded-full p-4">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
          Assessment Completed Successfully
        </h1>

        {/* Subtitle */}
        <p className="text-gray-600 text-sm sm:text-base mb-6">
          Thank you for completing the Channel Partner eligibility assessment.
        </p>

        {/* Info Card */}
        <div className="bg-gray-100 rounded-2xl p-5 mb-6 text-left space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-1" />
            <p className="text-sm text-gray-700">
              Your responses have been securely recorded
            </p>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-1" />
            <p className="text-sm text-gray-700">
              Our team is reviewing your eligibility
            </p>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-1" />
            <p className="text-sm text-gray-700">
              You’ll now see detailed AMBER investment information
            </p>
          </div>
        </div>

        {/* Redirect Message */}
        {/* <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-6">
          <Clock className="w-4 h-4" />
          Redirecting you in 5 seconds…
        </div> */}

        {/* Manual CTA */}
        <button
          onClick={() =>
            (window.location.href = "https://amber.lp.infra.1xl.com/")
          }
          className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-yellow-500 hover:to-yellow-600
                     text-black font-bold cursor-pointer py-4 rounded-full transition-all duration-300
                     flex items-center justify-center gap-2"
        >
          Continue 
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Footer */}
        <p className="text-xs text-gray-400 mt-6">
          © {new Date().getFullYear()} 1XL Infra • Secure & Confidential
        </p>
      </div>
    </div>
  );
}
