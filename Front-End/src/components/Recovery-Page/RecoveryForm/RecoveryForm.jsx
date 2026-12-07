//RecoveryForm.jsx
//responsible for managing the recovery code verification form.
//handles code verification, expiration, resend requests and recovery messages.

import styles from "./recoveryForm.module.css";
import BackLink from "../../General/BackLink/BackLink.jsx";
import PageIntro from "../../General/PageIntro/PageIntro.jsx";
import GeneralBtn from "../../General/GeneralBtn/GeneralBtn.jsx";
import MessagePopup from "../../General/MessagePopup/MessagePopup.jsx";
import RecoveryCodeInput from "../RecoveryCodeInput/RecoveryCodeInput.jsx";
import RecoveryTimer from "../RecoveryTimer/RecoveryTimer.jsx";
import { useNavigate } from "react-router-dom";
import { useState, useCallback, useEffect } from "react";
import { validateRecoveryCode } from "./recoveryValidation.js";
import { recoveryCode } from "./recoveryFormReqs.js";
import {
  getRecoveryStatus,
  handleInvalidRecoveryCode,
  resendRecoveryCode,
} from "./recoveryForm.js";

//managing the recovery code verification process
function RecoveryForm() {
  const navigate = useNavigate();

  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [expiresAt, setExpiresAt] = useState(null);
  const [isExpired, setIsExpired] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);

  //This state is for displaying recovery process messages
  const [displayMessagePopup, setDisplayMessagePopup] = useState({
    show: false,
    message: "",
    type: "",
  });

  const isFormValid = validateRecoveryCode(code) === "";

  //marking the recovery code as expired
  const handleTimerExpire = useCallback(() => {
    setIsExpired(true);
  }, []);

  //gets the expiration time from the server
  useEffect(() => {
    getRecoveryStatus(
      setExpiresAt,
      setIsExpired,
      setDisplayMessagePopup,
      setIsLoading,
    );
  }, []);

  //updates the recovery code input
  function handleChange(value) {
    setCode(value);
    setError("");
  }

  //submitting the recovery code
  async function handleSubmit(e) {
    e.preventDefault();
    if (!isFormValid || isSubmitting || isLoading || isExpired || !expiresAt)
      return;
    setIsSubmitting(true);
    try {
      const data = await recoveryCode(code);
      if (data.success) navigate("/ResetPasswordPage");
      else {
        handleInvalidRecoveryCode(
          data,
          setCode,
          setError,
          setDisplayMessagePopup,
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  //requests a new code after expiration
  async function handleResendCode() {
    if (!expiresAt || !isExpired || isResending) return;
    setIsResending(true);
    try {
      await resendRecoveryCode({
        setExpiresAt,
        setIsExpired,
        setCode,
        setError,
        setDisplayMessagePopup,
      });
    } finally {
      setIsResending(false);
    }
  }

  return (
    <div className={styles.recoveryForm}>
      <div className={styles.back}>
        <BackLink path="/ForgotPasswordPage" text="BACK" />
      </div>

      <PageIntro
        title="Verify your email."
        description="Enter the 6-digit code we sent to your email."
      />

      <form onSubmit={handleSubmit} className={styles.form}>
        <RecoveryCodeInput
          value={code}
          onChange={handleChange}
          onBlur={() => {
            if (code) setError(validateRecoveryCode(code));
          }}
          error={error}
        />

        {isLoading ? (
          <p className={styles.loading}>Loading timer...</p>
        ) : (
          expiresAt && (
            <RecoveryTimer expiresAt={expiresAt} onExpire={handleTimerExpire} />
          )
        )}

        <div className={styles.verify}>
          <GeneralBtn
            text={isSubmitting ? "VERIFYING..." : "VERIFY"}
            disabled={
              !isFormValid ||
              isSubmitting ||
              isLoading ||
              isExpired ||
              !expiresAt
            }
          />
        </div>
      </form>

      {isExpired && expiresAt && (
        <button
          type="button"
          className={styles.resend}
          onClick={handleResendCode}
          disabled={isResending}
        >
          {isResending ? "SENDING..." : "RESEND CODE"}
        </button>
      )}

      {displayMessagePopup.show && (
        <MessagePopup
          message={displayMessagePopup.message}
          type={displayMessagePopup.type}
          onClose={() =>
            setDisplayMessagePopup({
              show: false,
              message: "",
              type: "",
            })
          }
        />
      )}
    </div>
  );
}

export default RecoveryForm;
