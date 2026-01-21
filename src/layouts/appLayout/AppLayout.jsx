import Content from "../../components/content/Content";
import Footer from "../../components/footer/Footer";
import Header from "../../components/Header/Header";
import NavBar from "../../components/NavBar/NavBar";
import RightArea from "../../components/rightArea/RightArea";

import styles from "./appLayout.module.css";

export default function AppLayout() {
    return (
        <div className={styles.app_layout}>
            <Header />
            <div className={styles.main_container}>
                <NavBar />
                <Content />
                <RightArea />
            </div>
        </div>
    );
}
