import React from "react";
import styles from "./userform.module.css";

type UserPaymentFormType = {
  className?: string;
};

function UserPaymentForm(props: UserPaymentFormType) {
  const { className } = props;
  return (
    <section className={`max-w-[30.125rem] flex text-center ${className}`}>
      <form>
        <section className={styles.inputContainer}>
          <label className="text-white">Таны нэр:</label>
          <input type="text" name="name" className={styles.inputStyle} />
        </section>
        <section className={styles.inputContainer}>
          <label className="text-white">Утас:</label>
          <input
            type="number"
            name="phoneNumber"
            className={styles.inputStyle}
          />
        </section>
        <section className={styles.inputContainer}>
          <label className="text-white">И-мэйл:</label>
          <input type="email" name="email" className={styles.inputStyle} />
        </section>
      </form>
    </section>
  );
}

export default UserPaymentForm;
