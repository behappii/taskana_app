import React from "react";
import styles from "./button.module.css";

export default function Button({ text = "Button" }) {
    return (
        <div className={styles.button}>
            <img className={styles.icon} src="plus-white.svg" alt="icon-plus" />
            <p className="body-md-semibold">{text}</p>
        </div>
    );
}
