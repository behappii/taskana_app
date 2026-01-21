import React from "react";
import Button from "../button/Button";
import styles from "./header.module.css";
import Logo from "../logo/Logo";

export default function Header() {
    return (
        <div className={styles.header}>
            <Logo />
            <Button text="Создать" />
        </div>
    );
}
