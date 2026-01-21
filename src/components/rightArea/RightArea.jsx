import React from "react";
import styles from "./rightArea.module.css";

export default function RightArea() {
    return (
        <div className={styles.rightarea}>
            <img src="notebook.svg" alt="notebook img" />
            <p className="body-md-regular">
                Здесь мы поможем тебе управлять твоими
                <br />
                задачами, отслеживать статистику
                <br />и самочувствие.
            </p>
        </div>
    );
}
