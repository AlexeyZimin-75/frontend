'use client';

import { motion } from 'framer-motion';
import { TypingText } from '../components';

import styles from '../styles';
import { fadeIn, staggerContainer } from '../utils/motion';

const About = () => (
  <section className={`${styles.paddings} relative z-10`} id="about">
    <div className="gradient-02 z-0" />
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      // Убрали flexCenter и добавили items-start для левостороннего выравнивания
      className={`${styles.innerWidth} mx-auto flex flex-col items-start`}
    >
      <TypingText title="О resource monitoring" textStyles="text-left" />

      <motion.p
        variants={fadeIn('right', 'tween', 0.2, 1)} // Изменил направление появления с up на right
        // Убрали text-center, добавили text-left и ограничили ширину (max-w-4xl) чтобы строка не была слишком длинной
        className="mt-[8px] font-normal sm:text-[32px] text-[20px] text-left text-secondary-white max-w-4xl"
      >
        <span className="font-extrabold text-white">Resource monitor</span> -
        это проект, который был создан на основе <span className="font-extrabold text-white">redis и celery</span>, за счет чего тесты и ответы от сервера приходят моментально.
        Попробуйте новый уровень скорости и исследуйте наши мощнейшие инструменты.
      </motion.p>

      <motion.img
        variants={fadeIn('up', 'tween', 0.3, 1)}
        src="/arrow-down.svg"
        alt="arrow down"
        // Убрали margin: auto (если он был) и просто оставили отступ сверху
        className="w-[18px] h-[28px] object-contain mt-[28px]"
      />
    </motion.div>
  </section>
);

export default About;