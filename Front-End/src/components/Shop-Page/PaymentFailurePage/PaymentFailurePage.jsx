import styles from "./paymentFailurePage.module.css";
import GeneralBtn from "../../General/GeneralBtn/GeneralBtn";
import { useNavigate, useLocation } from "react-router-dom";

function PaymentFailurePage() {
  const navigate = useNavigate();
  const location = useLocation();

  const message =
    location.state?.message || "We couldn't complete your payment.";

  return (
    <div className={styles.container}>
      <div className={styles.failureCard}>
        <div className={styles.failureIcon}>
          <span className={styles.cross}>×</span>
        </div>

        <h1>Payment Failed</h1>

        <p>{message}</p>

        <p>Please return to your order summary to review your order.</p>

        <GeneralBtn
          text="Back to Order Summary"
          type="button"
          className={styles.backButton}
          onClick={() => navigate("/orderSummary", { replace: true })}
        />
      </div>
    </div>
  );
}

export default PaymentFailurePage;
