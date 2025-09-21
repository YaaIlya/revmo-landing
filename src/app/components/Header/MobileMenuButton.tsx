'use client';

import styles from "@/components/Header/Header.module.css";
import { useMenuStore } from "@/lib/store";
import Image from "next/image";

export default function MobileMenuButton() {
    const { toggleMobileMenu } = useMenuStore();
    return <button
        className={styles.mobileMenuButton}
        onClick={toggleMobileMenu}
        aria-label="Открыть меню"
    >
        <div className={styles.iconCircle}>
            <Image
                src="/icons/menu.svg"
                alt="Menu"
                width={16}
                height={16}
                className={styles.qrIcon}
            />
        </div>
    </button>
}