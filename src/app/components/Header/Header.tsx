import styles from './Header.module.css';
import Image from "next/image";
import { navigationItems } from "@/components/Header/constants";
import MobileMenu from "@/components/Header/MobileMenu";
import MobileMenuButton from "@/components/Header/MobileMenuButton";

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <Image
                        src="/icons/logo.svg"
                        alt="Revmo"
                        width={199}
                        height={60}
                        className={styles.logoImage}
                        priority
                    />
                </div>

                <nav className={styles.nav}>
                    <ul className={styles.navList}>
                        {navigationItems.map((item) => (
                            <li key={item.id} className={styles.navItem}>
                                <a href={item.href} className={styles.navLink}>
                                    {item.icon && (
                                        <Image
                                            src={item.icon}
                                            alt=""
                                            width={16}
                                            height={16}
                                            className={styles.navIcon}
                                        />
                                    )}
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <button className={styles.downloadButton}>
                    <div className={styles.iconCircle}>
                        <Image
                            src="/icons/frame_white.svg"
                            alt="Download icon"
                            width={12}
                            height={12}
                        />
                    </div>
                    Download app
                    <div className={styles.arrowIcons}>
                        <Image
                            src="/icons/arrow-short-right.svg"
                            alt="Arrow light"
                            width={12}
                            height={12}
                            className={styles.arrowIcon + " " + styles.light}
                        />
                        <Image
                            src="/icons/arrow-short-right.svg"
                            alt="Arrow medium"
                            width={12}
                            height={12}
                            className={styles.arrowIcon + " " + styles.medium}
                        />
                        <Image
                            src="/icons/arrow-short-right.svg"
                            alt="Arrow dark"
                            width={12}
                            height={12}
                            className={styles.arrowIcon + " " + styles.dark}
                        />
                    </div>
                </button>

                <MobileMenu />
            </div>
            <MobileMenuButton />
        </header>
    )
}