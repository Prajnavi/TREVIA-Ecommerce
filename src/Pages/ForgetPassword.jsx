import React from 'react';

const ForgetPassword = () => {
  return (
    <div className="reset-page">
      <div className="reset-card">
        <h1>Password Reset Unavailable</h1>
        <p className="reset-intro">
          We apologize for the inconvenience. At this time,
          password reset functionality is not available for your account.
        </p>
        <p className="reset-description">
          If you are unable to access your account, please contact our
          support team or system administrator for assistance. They will
          help verify your identity and guide you through the account
          recovery process.
        </p>
        <div className="support-section">
          <h3>Need Help?</h3>
          <p>support@trevia.com</p>
          <p>+91 XXXXX XXXXX</p>
          <p>Monday to Friday, 9:00 AM - 6:00 PM</p>
        </div>
        <p className="thank-you">
          Thank you for your understanding and patience.
        </p>

      </div>
    </div>
  );
};

export default ForgetPassword;