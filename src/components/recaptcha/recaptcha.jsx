import React, { useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import "./recaptcha.css";

export default function ReCAPTCHAContainer() {
  const recaptchaRef = useRef();

  const handleVerify = (value) => {
    console.log("token:", value);
  };

  return (
    <div className="reCAPTCHA-container">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Verificación reCAPTCHA
      </h2>

      <p className="info">Completa el reCAPTCHA para continuar</p>

      <ReCAPTCHA
        ref={recaptchaRef}
        sitekey="6LensAIsAAAAAIR76HcOoG_vhu_Wk3ULmIQjRusS"
        onChange={handleVerify}
      />
    </div>
  );
}
