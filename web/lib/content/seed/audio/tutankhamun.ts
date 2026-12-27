import type { AudioStop } from '../../../audio/types';

/** Tutankhamun, heard in the Grand Egyptian Museum: one chapter for each scene of the tomb's story. */
export const tutankhamunStop: AudioStop = {
  id: 'tutankhamun',
  attractionIds: ['gem'],
  articleIds: ['tutankhamun-tomb-and-treasure'],
  story: 'tutankhamun-tomb-and-treasure',
  primaryTourId: 'pyramids-gem',
  updatedAt: '2026-12-27T00:00:00.000Z',
  t: {
    en: {
      slug: 'tutankhamun-treasure',
      title: 'Tutankhamun audio guide: the tomb and the gold',
      name: 'Tutankhamun’s treasure',
      description:
        'A free audio guide to Tutankhamun for the Grand Egyptian Museum: the search, the first step, the candle and the gold mask, with the full text.',
      stand: 'Stand in front of the gold mask, in the Tutankhamun Galleries of the Grand Egyptian Museum.',
      chapters: [
        {
          title: 'The last chance',
          lines: [
            { text: 'You know this face. It may be the best-known face in Egypt.' },
            { text: 'Now go back to when nobody had seen it.', rewind: true },
            { text: 'Howard Carter has been searching the Valley of the Kings for years.' },
            { text: 'Lord Carnarvon is paying for it, and his money and his patience are nearly spent.' },
          ],
        },
        {
          title: 'One step',
          lines: [
            {
              text: 'Then, on 4 November 1922, a young Egyptian boy working for Carter uncovers something in the ground.',
              say: 'Then, on the fourth of November, nineteen twenty-two, a young Egyptian boy working for Carter uncovers something in the ground.',
            },
            { text: 'A step, cut into the rock. Just one.' },
          ],
        },
        {
          title: 'Down',
          lines: [
            { text: 'Under it, another. Then another. A staircase, going down.' },
            {
              text: 'From that first step to the first look inside, 22 days will pass.',
              say: 'From that first step to the first look inside, twenty-two days will pass.',
            },
            { text: 'Think about that wait.' },
          ],
        },
        {
          title: 'A candle',
          lines: [
            {
              text: 'It is 26 November. Carter holds up a candle, and looks.',
              say: 'It is the twenty-sixth of November. Carter holds up a candle, and looks.',
            },
            { text: 'And the light falls on gold.' },
          ],
        },
        {
          title: 'A room full to the roof',
          lines: [
            {
              text: 'There was so much of it. The last room alone held more than 2,000 items.',
              say: 'There was so much of it. The last room alone held more than two thousand items.',
            },
            { text: 'Many were so fragile that clearing the tomb took years.' },
            { text: 'All this for a king who came to the throne at the age of nine.' },
          ],
        },
        {
          title: 'The mask',
          lines: [
            { text: 'Now look at the mask itself. It is smaller than most people expect.' },
            { text: '54 centimetres high.', say: 'Fifty-four centimetres high.' },
            { text: 'Take your time with it.' },
          ],
        },
        {
          title: 'Together again',
          lines: [
            { text: 'The tomb itself is far from here, in the Valley of the Kings, near Luxor.' },
            {
              text: 'But what was inside it is around you now: more than 5,000 objects, shown together.',
              say: 'But what was inside it is around you now: more than five thousand objects, shown together.',
            },
            { text: 'Walk on slowly. All of this was buried with one young king.' },
          ],
        },
      ],
    },
    ar: {
      slug: 'كنوز-توت-عنخ-آمون',
      title: 'دليل صوتي لتوت عنخ آمون: المقبرة والذهب',
      name: 'كنوز توت عنخ آمون',
      description:
        'دليل صوتي مجاني لتوت عنخ آمون في المتحف المصري الكبير: البحث الطويل وأول درجة والشمعة والقناع الذهبي، مع النص كاملًا.',
      stand: 'قف أمام القناع الذهبي، في قاعات توت عنخ آمون بالمتحف المصري الكبير.',
      chapters: [
        {
          title: 'الفرصة الأخيرة',
          lines: [
            { text: 'أنت تعرف هذا الوجه. ربما كان أشهر وجه في مصر.' },
            { text: 'والآن، عُد إلى زمن لم يكن أحد قد رآه فيه.', rewind: true },
            { text: 'هوارد كارتر يبحث في وادي الملوك منذ سنوات.' },
            { text: 'واللورد كارنارفون يدفع التكاليف، وقد كاد ماله وصبره ينفدان.' },
          ],
        },
        {
          title: 'درجة واحدة',
          lines: [
            {
              text: 'ثم، في 4 نوفمبر 1922، يكشف صبي مصري يعمل مع كارتر شيئًا في الأرض.',
              say: 'ثم، في الرابع من نوفمبر، عام ألف وتسعمئة واثنين وعشرين، يكشف صبي مصري يعمل مع كارتر شيئًا في الأرض.',
            },
            { text: 'درجة سلم منحوتة في الصخر. درجة واحدة فقط.' },
          ],
        },
        {
          title: 'إلى الأسفل',
          lines: [
            { text: 'وتحتها درجة أخرى، ثم أخرى. سلم كامل ينزل في الأرض.' },
            {
              text: 'من تلك الدرجة إلى أول نظرة في الداخل، سيمر 22 يومًا.',
              say: 'من تلك الدرجة إلى أول نظرة في الداخل، سيمر اثنان وعشرون يومًا.',
            },
            { text: 'تخيّل هذا الانتظار.' },
          ],
        },
        {
          title: 'شمعة',
          lines: [
            {
              text: 'اليوم هو 26 نوفمبر. يرفع كارتر شمعة، وينظر.',
              say: 'اليوم هو السادس والعشرون من نوفمبر. يرفع كارتر شمعة، وينظر.',
            },
            { text: 'فيسقط الضوء على الذهب.' },
          ],
        },
        {
          title: 'غرفة ممتلئة',
          lines: [
            {
              text: 'كان الكنز كبيرًا جدًا. في الغرفة الأخيرة وحدها أكثر من 2000 قطعة.',
              say: 'كان الكنز كبيرًا جدًا. في الغرفة الأخيرة وحدها أكثر من ألفي قطعة.',
            },
            { text: 'وكان كثير منها هشًا، فاستغرق إخلاء المقبرة سنوات.' },
            { text: 'كل هذا لملك جلس على العرش وعمره تسع سنوات.' },
          ],
        },
        {
          title: 'القناع',
          lines: [
            { text: 'والآن انظر إلى القناع نفسه. إنه أصغر مما يتوقعه أغلب الناس.' },
            { text: 'ارتفاعه 54 سنتيمترًا.', say: 'ارتفاعه أربعة وخمسون سنتيمترًا.' },
            { text: 'خذ وقتك أمامه.' },
          ],
        },
        {
          title: 'معًا من جديد',
          lines: [
            { text: 'المقبرة نفسها بعيدة عن هنا، في وادي الملوك قرب الأقصر.' },
            {
              text: 'لكن ما كان بداخلها حولك الآن: أكثر من 5000 قطعة معروضة معًا.',
              say: 'لكن ما كان بداخلها حولك الآن: أكثر من خمسة آلاف قطعة معروضة معًا.',
            },
            { text: 'أكمل جولتك على مهل. كل هذا دُفن مع ملك شاب واحد.' },
          ],
        },
      ],
    },
  },
};
