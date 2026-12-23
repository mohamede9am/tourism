import type { StoryTexts } from './types';

/**
 * The words of the story of the tomb, one entry per scene. Every fact and number is one the article "Tutankhamun:
 * the tomb, the discovery and the treasure" already gives, with its source in that article's list.
 */
export const tombStory: StoryTexts = {
  en: {
    name: 'The tomb of Tutankhamun, scene by scene',
    skip: 'Skip to the article',
    metre: 'cm',
    labels: [' days', '+'],
    steps: [
      {
        title: 'The last chance',
        text: 'Howard Carter had searched the Valley of the Kings for years. The money and the patience behind him were nearly spent.',
      },
      {
        title: 'One step in the rock',
        text: '4 November 1922. A young Egyptian boy working for Carter uncovers the first step of a staircase.',
      },
      {
        title: 'Down, for 22 days',
        text: 'Step after step, cut into the rock, to a door no one could yet see behind.',
      },
      {
        title: 'A candle, then gold',
        text: '26 November. Carter holds up a candle to look inside, and the light falls on gold.',
      },
      {
        title: 'A room full to the roof',
        text: 'The last room alone, the annex, held more than 2,000 items. Many were very fragile, and clearing the tomb took years.',
      },
      {
        title: 'The gold mask',
        text: 'The best-known piece of all, and smaller than most people expect: 54 centimetres high.',
      },
      {
        title: 'Now beside the pyramids',
        text: 'More than 5,000 objects from the tomb are shown together in the Grand Egyptian Museum. The tomb itself is near Luxor.',
      },
    ],
  },
  ar: {
    name: 'مقبرة توت عنخ آمون، مشهدًا بعد مشهد',
    skip: 'تخطَّ إلى المقال',
    metre: 'سم',
    labels: [' يومًا', '+'],
    steps: [
      { title: 'الفرصة الأخيرة', text: 'بحث هوارد كارتر في وادي الملوك سنوات، حتى كاد المال والصبر ينفدان.' },
      { title: 'درجة في الصخر', text: '4 نوفمبر 1922. صبي مصري يعمل مع كارتر يكشف أول درجة من سلم.' },
      { title: 'نزولًا 22 يومًا', text: 'درجة بعد درجة منحوتة في الصخر، إلى باب لا يعرف أحد ما وراءه.' },
      { title: 'شمعة ثم ذهب', text: '26 نوفمبر. يرفع كارتر شمعة لينظر إلى الداخل، فيسقط الضوء على الذهب.' },
      {
        title: 'غرفة ممتلئة',
        text: 'في الغرفة الأخيرة وحدها، الملحق، أكثر من 2000 قطعة. وكان كثير من القطع هشًّا، فاستغرق إخلاء المقبرة سنوات.',
      },
      { title: 'القناع الذهبي', text: 'أشهر القطع كلها، وأصغر مما يتوقعه أغلب الناس: ارتفاعه 54 سنتيمترًا.' },
      {
        title: 'اليوم بجوار الأهرامات',
        text: 'أكثر من 5000 قطعة من المقبرة معروضة معًا في المتحف المصري الكبير. أما المقبرة نفسها فقرب الأقصر.',
      },
    ],
  },
};
