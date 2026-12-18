import Image from 'next/image';
import { Poppy } from '@/components/poppy';
import { ArrowDown } from 'lucide-react';
export function Portrait() {
  return (
    <figure className="portrait">
      <Image src="/images/logo_3.jpg" width={853} height={1280} alt="Ольга Жалтырова" />
      <Poppy className="flower" />
    </figure>
  );
}
export function AboutSection() {
  return (
    <section id="olga" className="block-section about wrap split">
      <Portrait />
      <div>
        <span className="hand">Всех приветствую!</span>
        <h2>Я Ольга Жалтырова</h2>
        <p>
          Однажды меня спросили, кто для меня самый важный человек. Я сразу назвала детей и внука. А
          себя в этот список даже не включила.
        </p>
        <p>
          С тех пор я часто думаю о том, как легко мы находим время для других. И как трудно порой
          ответить на простой вопрос о том, чего хочется нам самим.
        </p>
        <p>
          Я психолог-консультант. Ко мне приходят, когда в семье повторяются одни и те же ссоры,
          трудно решиться на перемены или хочется наконец сделать что-то для себя.
        </p>
        <a href="#process" className="textlink">
          Как проходит встреча <ArrowDown size={20} />
        </a>
      </div>
    </section>
  );
}
