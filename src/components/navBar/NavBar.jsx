import React from "react";
import styles from "./navBar.module.css";

export default function NavBar() {
    return (
        <div className={styles.navbar}>
            <div className={styles.label}>
                <img className={styles.img} src="inbox.svg" alt="inbox img" />
                <p className="body-md-semibold">Входящие</p>
            </div>
        </div>
    );
}
