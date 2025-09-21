import Image from 'next/image';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Image
            src="/icons/logo.svg"
            alt="Revmo"
            width={199}
            height={60}
            className={styles.logoImage}
          />
        </div>

        <div className={styles.socialIcons}>
          <a href="#" className={styles.socialLink}>
            <Image
              src="/icons/icon_vk.svg"
              alt="VK"
              width={24}
              height={24}
            />
          </a>
          <a href="#" className={styles.socialLink}>
            <Image
              src="/icons/icon_tg.svg"
              alt="Telegram"
              width={24}
              height={24}
            />
          </a>
          <a href="#" className={styles.socialLink}>
            <Image
              src="/icons/icon-zen.svg"
              alt="Mail"
              width={24}
              height={24}
            />
          </a>
          <a href="#" className={styles.socialLink}>
            <Image
              src="/icons/youtube.svg"
              alt="YouTube"
              width={24}
              height={24}
            />
          </a>
        </div>
      </div>
    </footer>
  );
}