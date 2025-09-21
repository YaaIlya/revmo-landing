'use client';

import Image from 'next/image';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  const toggleMobileMenu = () => {
    if (typeof document !== 'undefined') {
      document.body.classList.toggle('mobile-menu-open');
    }
  };

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.mainBox}>
            <button
              className={styles.heroBurger}
              onClick={toggleMobileMenu}
              aria-label="Открыть меню"
            >
              <span className={styles.menuLine}></span>
              <span className={styles.menuLine}></span>
              <span className={styles.menuLine}></span>
            </button>

            <p className={styles.apkLink}>
              Скачать APK
              <Image
                src="/icons/frame.svg"
                alt=""
                width={16}
                height={16}
                className={styles.apkIcon}
              />
            </p>

            <h1 className={styles.title}>Ваш помощник</h1>

            <p className={styles.subtitle}>В борьбе с ревматическими заболеваниями</p>

            <div className={styles.downloadButtons}>
              <button className={styles.downloadButton}>
                <span className={styles.iconWrap}>
                  <Image
                    src="/icons/apple.svg"
                    alt=""
                    width={20}
                    height={20}
                    className={styles.buttonIcon}
                  />
                </span>
                Скачать для iOS
              </button>

              <button className={styles.downloadButton}>
                <span className={styles.iconWrap}>
                  <Image
                    src="/icons/google_icon.svg"
                    alt=""
                    width={20}
                    height={20}
                    className={styles.buttonIcon}
                  />
                </span>
                Скачать для Android
              </button>
            </div>
          </div>

          <div className={styles.mockupBox}>
          <video
            src="/videos/Block-1.mp4"
            className={styles.mockupVideo}
            autoPlay
            loop
            muted
            playsInline
          />
        </div>

          <div className={styles.actionBlocks}>
            <div className={styles.watchWrapper}>
              <Image
                src="/icons/watch_vid_block.svg"
                alt=""
                width={16}
                height={16}
                className={styles.playIcon}
              />
              <div className={styles.caption}>
                Смотреть видео<br />о приложении
              </div>
            </div>

            <div className={styles.qrWrapper}>
              <div className={styles.leftBlock}>
                <div className={styles.iconCircleGreen}>
                  <Image
                    src="/icons/scan-barcode.svg"
                    alt=""
                    width={16}
                    height={16}
                    className={styles.qrIcon}
                  />
                </div>
                <div className={styles.caption}>
                  Скачать<br />по QR коду
                </div>
              </div>
              <div className={styles.rightBlock}>
                <Image
                  src="/images/qr-code.png"
                  alt=""
                  width={120}
                  height={120}
                  className={styles.qrCode}
                />
              </div>
            </div>
          </div>
        </div>

        
      </div>
    </section>
  );
}