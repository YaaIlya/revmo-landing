"use client";

import 'keen-slider/keen-slider.min.css';
import { useKeenSlider } from 'keen-slider/react';
import styles from './ReviewsSlider.module.css';
import Image from 'next/image';
import { useState } from 'react';

type Review = {
    id: number;
    name: string;
    date: string;
    text: string;
    avatar: string;
    icon: string;
};

type ReviewsSliderClientProps = {
    reviews: Review[];
};

export default function ReviewsSliderClient({ reviews }: ReviewsSliderClientProps) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [sliderRef] = useKeenSlider<HTMLDivElement>({
        slides: {
            perView: 3.5,
            spacing: 12,
        },
        slideChanged(slider) {
            setCurrentSlide(slider.track.details.rel);
        },
        breakpoints: {
            '(max-width: 1024px)': {
                slides: { perView: 2, spacing: 12 },
            },
            '(max-width: 768px)': {
                slides: { perView: 1, spacing: 12 },
            },
        },
    });

    return (
        <section className={styles.reviews}>
            <div className={styles.container}>
                <div className={styles.heading}>
                    <h2 className={styles.title}>
                        Отзывы от врачей и пациен
                        <span className={styles.wordWrapper}>
                            тов
                            <Image
                                src="/images/feedback.png"
                                alt="feedback"
                                width={120}
                                height={120}
                                className={styles.feedbackImg}
                                unoptimized
                            />
                        </span>
                    </h2>
                    <p className={styles.subtitle}>на приложение revmo.info app</p>
                </div>

                <div ref={sliderRef} className={`keen-slider ${styles.slider}`}>
                    {reviews.map((review, index) => (
                        <div
                            key={review.id}
                            className={`keen-slider__slide ${styles.card} ${styles[`card${(index % 4) + 1}`]}`}
                        >
                            <div className={styles.header}>
                                <Image
                                    src={review.avatar}
                                    alt=""
                                    width={40}
                                    height={40}
                                    className={styles.avatar}
                                />
                                <span className={styles.name}>{review.name}</span>
                                <span className={styles.date}>{review.date}</span>
                                <Image
                                    src={review.icon}
                                    alt=""
                                    width={18}
                                    height={18}
                                    className={styles.icon}
                                />
                            </div>

                            <div className={styles.commentBox}>
                                <p className={styles.text}>{review.text}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.scrollBar}>
                    <div
                        className={styles.scrollActive}
                        style={{
                            width: `${100 / reviews.length}%`,
                            left: `${(100 / reviews.length) * currentSlide}%`,
                        }}
                    />
                </div>
            </div>
        </section>
    );
}