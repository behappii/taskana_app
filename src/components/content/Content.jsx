import React from "react";
import styles from "./content.module.css";
import Footer from "../footer/Footer";
import Header from "../Header/Header";

export default function Content() {
    return (
        <div className={styles.content}>
            <div className={styles.header}>
                <h1>Входящие</h1>
            </div>
            <div className={styles.main}>
                <h2>Все твои задачи организованы как надо</h2>
                <p className="body-lg-regular">
                    Отличная работа! Ты большой молодец!
                </p>
                <img
                    className={styles.img}
                    src="empty-task.svg"
                    alt="empty task img"
                />
            </div>
            <Footer />
        </div>
    );
}
