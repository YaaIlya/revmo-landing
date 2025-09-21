
import 'keen-slider/keen-slider.min.css';
import ReviewsSliderClient from "@/components/ReviewsSlider/ReviewSliderClient";

async function fetchReviews() {
  const reviews = [
    {
      id: 1,
      name: 'Екатерина',
      date: '28.09.2025',
      text: 'Я привыкла быть в движении, но из-за болезни иногда приходится сбавлять темп. Приложение помогает отслеживать, как меняется состояние, и напоминает о лекарствах. Теперь могу строить планы более уверенно и не боюсь пропустить важные сигналы организма ❤️',
      avatar: '/images/users/user1.png',
      icon: '/icons/calendar.svg',
    },
    {
      id: 2,
      name: 'Александр',
      date: '04.10.2025',
      text: 'Для меня главное — простота. В приложении всё понятно: крупный шрифт, удобные напоминания, лёгкий доступ к записям. Теперь я спокойно контролирую приём препаратов и могу показать врачу точную картину своего самочувствия.',
      avatar: '/images/users/user2.png',
      icon: '/icons/calendar.svg',
    },
    {
      id: 3,
      name: 'Светлана',
      date: '01.11.2025',
      text: 'У моего сына диагностировали заболевание несколько лет назад. Благодаря приложению мы вместе следим за его состоянием: отмечаем боль, усталость, фиксируем анализы.',
      avatar: '/images/users/user3.png',
      icon: '/icons/calendar.svg',
    },
    {
      id: 4,
      name: 'Иван',
      date: '15.12.2025',
      text: 'Мне как врачу удобно, когда пациенты используют это приложение: у них есть дневники симптомов, данные по приёму лекарств и графики. Это делает консультацию более точной и экономит время на приёме.',
      avatar: '/images/users/user4.png',
      icon: '/icons/calendar.svg',
    },
  ];
  return reviews;
}


export default async function ReviewsSlider() {
  const reviews = await fetchReviews();
  return (
    <ReviewsSliderClient reviews={reviews}/>
  );
}