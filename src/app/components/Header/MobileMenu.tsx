'use client';

import styles from "@/components/Header/Header.module.css";
import {navigationItems} from "@/components/Header/constants";
import {useEffect} from "react";
import {useMenuStore} from "@/lib/store";

export default function MobileMenu(){
    const { isMobileMenuOpen, setIsMobileMenuOpen } = useMenuStore();

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return <>
        {isMobileMenuOpen && (
            <div className={styles.mobileMenu}>
                <div className={styles.mobileMenuContent}>
                    {navigationItems.map((item) => (
                        <a
                            key={item.id}
                            href={item.href}
                            className={styles.mobileNavLink}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {item.label}
                        </a>
                    ))}
                </div>
            </div>
        )}</>
}