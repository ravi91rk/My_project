import React, { useState } from "react";

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  const handleGetOtp = () => {
    if (!emailOrPhone) {
      alert("Please enter your email or phone number");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
      setResendTimer(30);
      startResendTimer();
      alert("OTP sent successfully!");
    }, 1000);
  };

  const handleSubmitOtp = () => {
    if (!otp) {
      alert("Please enter the OTP");
      return;
    }
    alert("OTP verified successfully!");
  };

  const startResendTimer = () => {
    const timer = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleResendOtp = () => {
    if (resendTimer === 0) {
      alert("Resending OTP...");
      setResendTimer(30);
      startResendTimer();
    }
  };

  return (
    <div className="w-full max-w-sm sm:max-w-md mx-auto text-center px-2 sm:px-4">
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4">
        Forgot Password
      </h2>

      {step === 1 && (
        <>
          <input
            type="text"
            placeholder="Enter Email or Phone Number"
            value={emailOrPhone}
            onChange={(e) => setEmailOrPhone(e.target.value)}
            className="w-full px-3 sm:px-4 py-2 border text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 text-sm sm:text-base"
          />

          <button
            onClick={handleGetOtp}
            disabled={loading}
            className={`w-full py-2 rounded-md text-white font-medium transition ${
              loading
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            } text-sm sm:text-base`}
          >
            {loading ? "Sending OTP..." : "Get OTP"}
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full px-3 sm:px-4 py-2 border text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3 text-sm sm:text-base"
          />

          <div className="text-center mb-3">
            {resendTimer > 0 ? (
              <p className="text-sm text-gray-600">
                Resend OTP in{" "}
                <span className="font-semibold">{resendTimer}s</span>
              </p>
            ) : (
              <button
                onClick={handleResendOtp}
                className="text-sm text-blue-600 hover:underline"
              >
                Resend OTP
              </button>
            )}
          </div>

          <button
            onClick={handleSubmitOtp}
            className="w-full py-2 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium transition text-sm sm:text-base"
          >
            Submit OTP
          </button>
        </>
      )}
    </div>
  );
};

export default ForgotPassword;
