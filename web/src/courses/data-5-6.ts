import type { CourseDef } from './types';

// Kurs 5 (3 dars, 15 bosqich) va Kurs 6 (3 dars, 15 bosqich) = 30 bosqich.
// Jami: 42 + 42 + 30 = 114 bosqich!
export const COURSES_5_6: CourseDef[] = [
  {
    id: 'c5',
    num: 5,
    title: { uz: 'Universal NAND siri', ru: 'Тайна универсального NAND' },
    sub: {
      uz: 'Butun kompyuter protsessorini faqat bitta chip turidan — NAND dan yig‘ish mumkin!',
      ru: 'Целый процессор можно собрать всего из одного типа элемента — NAND!',
    },
    levelTag: { uz: 'Chuqur mantiq', ru: 'Углублённо' },
    campaignChapter: 'nand',
    lessons: [
      {
        id: 'c5l1',
        courseId: 'c5',
        num: 1,
        title: { uz: '1× NAND dan NOT', ru: 'NOT из 1× NAND' },
        sub: { uz: 'Ikkala kirishni bitta simga ulasak, NAND invertorga aylanadi.', ru: 'Соединяем оба входа к одному сигналу — получаем инвертор.' },
        minutes: 2,
        steps: [
          {
            kind: 'learn',
            id: 'c5l1_l1',
            title: { uz: 'Bitta chip = hamma element!', ru: 'Один чип = вся логика!' },
            body: {
              uz: 'NAND ning ikkala kirishiga ham A ni ulasak: A=0 → NAND(0,0)=1, A=1 → NAND(1,1)=0. Bu haqiqiy NOT!',
              ru: 'Подадим A на оба входа NAND: A=0 → NAND(0,0)=1, A=1 → NAND(1,1)=0. Это настоящий NOT!',
            },
            analogy: {
              uz: 'Xuddi Lego ning bitta kubigidan uy ham, mashina ham yasash mumkinligi kabi.',
              ru: 'Как из одного вида деталей Lego можно построить и дом, и ракету.',
            },
            toy: 'NAND_NOT',
            takeaway: {
              uz: 'NAND(A, A) = ¬A.',
              ru: 'NAND(A, A) = ¬A.',
            },
          },
          {
            kind: 'explore',
            id: 'c5l1_e1',
            title: { uz: 'NAND(A, A) ni sinab ko‘ring', ru: 'Проверьте NAND(A, A)' },
            prompt: {
              uz: 'A ni 0 va 1 ga o‘zgartirib, u NOT kabi ishlashini ko‘ring.',
              ru: 'Переключайте A между 0 и 1 и убедитесь, что схема работает как NOT.',
            },
            spec: { inputs: ['A'], outputs: ['Q'], gates: ['NAND'] },
            circuit: {
              gates: [{ id: 'g1', type: 'NAND', x: 260, y: 120 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:A', to: 'g1:1' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
            targets: [0, 1],
          },
          {
            kind: 'predict',
            id: 'c5l1_p1',
            title: { uz: 'Ikkala kirishga 1 bersak?', ru: 'Если на оба входа подать 1?' },
            prompt: {
              uz: 'A = 1, va A ikkala NAND kirishiga ulangan. Chiqish nechaga teng?',
              ru: 'A = 1, и A подключён к обоим входам NAND. Что на выходе?',
            },
            visual: { kind: 'gate2', gate: 'NAND', a: 1, b: 1 },
            options: ['0', '1'],
            answer: 0,
            explain: {
              uz: 'To‘g‘ri! NAND(1,1) = 0 — xuddi NOT(1) kabi.',
              ru: 'Верно! NAND(1,1) = 0 — точно как NOT(1).',
            },
            wrongHint: {
              uz: 'Ikkisi ham 1 bo‘lganda NAND 0 chiqaradi.',
              ru: 'При двух единицах NAND выдаёт 0.',
            },
          },
          {
            kind: 'build',
            id: 'c5l1_b1',
            title: { uz: 'Tayyor NAND ni invertor qiling', ru: 'Сделайте инвертор из NAND' },
            task: {
              uz: 'A ni NAND ning ikkala kirishiga ham ulang va chiqishni Q ga torting.',
              ru: 'Соедините A с обоими входами NAND, а выход — с Q.',
            },
            hint: {
              uz: 'A dan yuqori kirishga va pastki kirishga sim torting.',
              ru: 'Проведите два провода от A к верхнему и нижнему входу NAND.',
            },
            inputs: ['A'],
            outputs: ['Q'],
            gates: ['NAND'],
            goal: 1,
            target: { Q: '10' },
            starter: { gates: [{ id: 'g1', type: 'NAND', x: 260, y: 120 }], wires: [] },
            starterLabel: { uz: 'Tayyor NAND chipi', ru: 'Готовый чип NAND' },
            solution: {
              gates: [{ id: 'g1', type: 'NAND', x: 260, y: 120 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:A', to: 'g1:1' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c5l1_b2',
            title: { uz: 'Ikki NAND invertor', ru: 'Два инвертора на NAND' },
            task: {
              uz: 'Faqat NAND bilan X = ¬A va Y = ¬B yig‘ing (2 element).',
              ru: 'Только из NAND соберите X = ¬A и Y = ¬B (2 элемента).',
            },
            hint: {
              uz: 'Har bir kanal uchun bittadan NAND(x, x).',
              ru: 'По одному NAND(x, x) на каждый канал.',
            },
            inputs: ['A', 'B'],
            outputs: ['X', 'Y'],
            gates: ['NAND'],
            goal: 2,
            target: { X: '1100', Y: '1010' },
            solution: {
              gates: [
                { id: 'g1', type: 'NAND', x: 260, y: 80 },
                { id: 'g2', type: 'NAND', x: 260, y: 200 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:A', to: 'g1:1' },
                { from: 'g1', to: 'out:X' },
                { from: 'in:B', to: 'g2:0' },
                { from: 'in:B', to: 'g2:1' },
                { from: 'g2', to: 'out:Y' },
              ],
            },
          },
        ],
      },
      {
        id: 'c5l2',
        courseId: 'c5',
        num: 2,
        title: { uz: '2× NAND dan AND', ru: 'AND из 2× NAND' },
        sub: { uz: 'NAND chiqishini o‘zimiz yasagan NOT dan o‘tkazamiz.', ru: 'Пропускаем выход NAND через наш же инвертор из NAND.' },
        minutes: 3,
        steps: [
          {
            kind: 'learn',
            id: 'c5l2_l1',
            title: { uz: 'Ikki NAND = AND!', ru: 'Два NAND = AND!' },
            body: {
              uz: 'NAND — bu teskari AND. Uni yana bir marta teskari qilsak (ikkinchi NAND invertor orqali), asl AND qaytadi!',
              ru: 'NAND — это перевёрнутый AND. Перевернув его ещё раз (вторым NAND-инвертором), получаем чистый AND!',
            },
            analogy: {
              uz: 'Rasmni ikki marta 180° aylantirsangiz — to‘g‘ri holiga qaytadi.',
              ru: 'Повернуть картинку на 180° дважды — и она снова стоит прямо.',
            },
            toy: 'NAND_AND',
            takeaway: {
              uz: 'AND = NAND(NAND(A,B), NAND(A,B)).',
              ru: 'AND = NAND(NAND(A,B), NAND(A,B)).',
            },
          },
          {
            kind: 'explore',
            id: 'c5l2_e1',
            title: { uz: '2-NAND AND ni sinang', ru: 'Проверьте AND на двух NAND' },
            prompt: {
              uz: 'Barcha 4 juftlikni sinang: chiroq faqat 11 da yonadi!',
              ru: 'Пройдите все 4 пары: лампа горит только при 11!',
            },
            spec: { inputs: ['A', 'B'], outputs: ['Q'], gates: ['NAND'] },
            circuit: {
              gates: [
                { id: 'g1', type: 'NAND', x: 200, y: 120 },
                { id: 'g2', type: 'NAND', x: 350, y: 120 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'g2:0' },
                { from: 'g1', to: 'g2:1' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
            targets: [0, 1, 2, 3],
          },
          {
            kind: 'predict',
            id: 'c5l2_p1',
            title: { uz: 'NAND(1, 1) → NAND invertor', ru: 'NAND(1, 1) → NAND-инвертор' },
            prompt: {
              uz: 'A=1, B=1. Ikkinchi NAND dan keyin chiqish nechaga teng?',
              ru: 'A=1, B=1. Чему равен выход после второго NAND?',
            },
            visual: {
              kind: 'combo',
              label: { uz: '2× NAND → AND', ru: '2× NAND → AND' },
              chips: [
                { name: 'NAND', inText: '1, 1' },
                { name: 'NAND (NOT)', inText: '?, ?' },
              ],
              outLabel: 'Q',
            },
            options: ['0', '1'],
            answer: 1,
            explain: {
              uz: 'Barakalla! NAND(1,1)=0 → NAND(0,0)=1.',
              ru: 'Верно! NAND(1,1)=0 → NAND(0,0)=1.',
            },
            wrongHint: {
              uz: 'Birinchi NAND 0 chiqaradi, ikkinchisi uni 1 ga aylantiradi.',
              ru: 'Первый NAND выдаёт 0, второй переворачивает его в 1.',
            },
          },
          {
            kind: 'build',
            id: 'c5l2_b1',
            title: { uz: 'AND yasashni tugating', ru: 'Завершите AND из NAND' },
            task: {
              uz: 'Birinchi NAND(A,B) ulangan. Ikkinchi NAND ni invertor sifatida ulab Q ga chiqaring.',
              ru: 'Первый NAND(A,B) уже подключён. Добавьте второй NAND как инвертор к Q.',
            },
            hint: {
              uz: '1-NAND chiqishini 2-NAND ning ikkala kirishiga ulang.',
              ru: 'Соедините выход первого NAND с обоими входами второго NAND.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['NAND'],
            goal: 2,
            target: { Q: '0001' },
            starter: {
              gates: [{ id: 'g1', type: 'NAND', x: 200, y: 120 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
              ],
            },
            starterLabel: { uz: 'Yarim tayyor: 1-NAND ulangan', ru: 'Половина готова: 1-й NAND подключён' },
            solution: {
              gates: [
                { id: 'g1', type: 'NAND', x: 200, y: 120 },
                { id: 'g2', type: 'NAND', x: 350, y: 120 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'g2:0' },
                { from: 'g1', to: 'g2:1' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c5l2_b2',
            title: { uz: '2× NAND AND (0 dan)', ru: 'AND из 2× NAND (с нуля)' },
            task: {
              uz: 'Faqat NAND yordamida Q = A ∧ B sxemasini 0 dan yig‘ing.',
              ru: 'Соберите Q = A ∧ B с нуля, используя только NAND.',
            },
            hint: {
              uz: 'A, B → NAND1 → (ikkala kirish) NAND2 → Q.',
              ru: 'A, B → NAND1 → (оба входа) NAND2 → Q.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['NAND'],
            goal: 2,
            target: { Q: '0001' },
            solution: {
              gates: [
                { id: 'g1', type: 'NAND', x: 200, y: 120 },
                { id: 'g2', type: 'NAND', x: 350, y: 120 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'g2:0' },
                { from: 'g1', to: 'g2:1' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
        ],
      },
      {
        id: 'c5l3',
        courseId: 'c5',
        num: 3,
        title: { uz: '3× NAND dan OR (De Morgan)', ru: 'OR из 3× NAND (де Морган)' },
        sub: { uz: 'De Morgan qoidasi bilan NAND dan OR yasaymiz — hamma narsa NAND dan!', ru: 'Собираем OR из NAND по закону де Моргана!' },
        minutes: 3,
        campaignLevel: 'n1',
        steps: [
          {
            kind: 'learn',
            id: 'c5l3_l1',
            title: { uz: 'Uch NAND = OR!', ru: 'Три NAND = OR!' },
            body: {
              uz: 'De Morgan esingizdami? A ∨ B = ¬(¬A ∧ ¬B) = NAND(¬A, ¬B)! Ikkita NAND kirishlarni aylantiradi, uchinchisi birlashtiradi.',
              ru: 'Помните де Моргана? A ∨ B = ¬(¬A ∧ ¬B) = NAND(¬A, ¬B)! Два NAND инвертируют входы, третий объединяет.',
            },
            analogy: {
              uz: 'Avval har bir signalni teskarisiga o‘girasiz, keyin NAND o‘zi OR bo‘lib ishlaydi!',
              ru: 'Переверните каждый вход — и NAND сам превратится в OR!',
            },
            toy: 'NAND_OR',
            takeaway: {
              uz: 'NOT + AND + OR hammasini bitta NAND bilan yasash mumkin!',
              ru: 'NOT, AND и OR — всё собирается из одного NAND!',
            },
          },
          {
            kind: 'explore',
            id: 'c5l3_e1',
            title: { uz: '3-NAND OR ni tekshiring', ru: 'Проверьте OR из 3 NAND' },
            prompt: {
              uz: '4 ta juftlikni sinang — bu oddiy OR (0111) ning aynan o‘zi!',
              ru: 'Проверьте 4 пары — это точная копия OR (0111)!',
            },
            spec: { inputs: ['A', 'B'], outputs: ['Q'], gates: ['NAND'] },
            circuit: {
              gates: [
                { id: 'g1', type: 'NAND', x: 180, y: 80 },
                { id: 'g2', type: 'NAND', x: 180, y: 200 },
                { id: 'g3', type: 'NAND', x: 340, y: 140 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:A', to: 'g1:1' },
                { from: 'in:B', to: 'g2:0' },
                { from: 'in:B', to: 'g2:1' },
                { from: 'g1', to: 'g3:0' },
                { from: 'g2', to: 'g3:1' },
                { from: 'g3', to: 'out:Q' },
              ],
            },
            targets: [0, 1, 2, 3],
          },
          {
            kind: 'predict',
            id: 'c5l3_p1',
            title: { uz: 'NAND(¬0, ¬1) nechaga teng?', ru: 'Чему равно NAND(¬0, ¬1)?' },
            prompt: {
              uz: 'A=0, B=1. Kirishlar aylantirilib NAND ga uzatildi.',
              ru: 'A=0, B=1. Входы инвертированы и поданы на NAND.',
            },
            visual: {
              kind: 'combo',
              label: { uz: '3× NAND → OR', ru: '3× NAND → OR' },
              chips: [
                { name: 'NOT, NOT', inText: '0, 1' },
                { name: 'NAND', inText: '1, 0' },
              ],
              outLabel: 'Q',
            },
            options: ['0', '1'],
            answer: 1,
            explain: {
              uz: 'Ajoyib! NAND(1, 0) = 1 — xuddi OR(0, 1) kabi!',
              ru: 'Отлично! NAND(1, 0) = 1 — прямо как OR(0, 1)!',
            },
            wrongHint: {
              uz: 'NAND faqat (1, 1) da 0 beradi.',
              ru: 'NAND выдаёт 0 только при (1, 1).',
            },
          },
          {
            kind: 'build',
            id: 'c5l3_b1',
            title: { uz: 'Oxirgi NAND ni qo‘shing', ru: 'Добавьте финальный NAND' },
            task: {
              uz: '¬A va ¬B tayyor! Uchinchi NAND qo‘yib birlashtiring (OR: 0111).',
              ru: '¬A и ¬B уже готовы! Добавьте третий NAND для объединения (OR: 0111).',
            },
            hint: {
              uz: '1-NAND va 2-NAND chiqishlarini 3-NAND ga ulang → Q.',
              ru: 'Соедините выходы первых двух NAND с третьим → Q.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['NAND'],
            goal: 3,
            target: { Q: '0111' },
            starter: {
              gates: [
                { id: 'g1', type: 'NAND', x: 180, y: 80 },
                { id: 'g2', type: 'NAND', x: 180, y: 200 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:A', to: 'g1:1' },
                { from: 'in:B', to: 'g2:0' },
                { from: 'in:B', to: 'g2:1' },
              ],
            },
            starterLabel: { uz: 'Yarim tayyor: ¬A va ¬B ulangan', ru: 'Почти готово: ¬A и ¬B собраны' },
            solution: {
              gates: [
                { id: 'g1', type: 'NAND', x: 180, y: 80 },
                { id: 'g2', type: 'NAND', x: 180, y: 200 },
                { id: 'g3', type: 'NAND', x: 340, y: 140 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:A', to: 'g1:1' },
                { from: 'in:B', to: 'g2:0' },
                { from: 'in:B', to: 'g2:1' },
                { from: 'g1', to: 'g3:0' },
                { from: 'g2', to: 'g3:1' },
                { from: 'g3', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c5l3_b2',
            title: { uz: '3× NAND OR (0 dan)', ru: 'OR из 3× NAND (с нуля)' },
            task: {
              uz: 'Faqat 3 ta NAND bilan OR (0111) yasang — 5-kurs finali!',
              ru: 'Сделайте OR (0111) ровно из 3 NAND — финал 5-го курса!',
            },
            hint: {
              uz: 'NAND(A,A) va NAND(B,B) → NAND3 → Q.',
              ru: 'NAND(A,A) и NAND(B,B) → NAND3 → Q.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['NAND'],
            goal: 3,
            target: { Q: '0111' },
            solution: {
              gates: [
                { id: 'g1', type: 'NAND', x: 180, y: 80 },
                { id: 'g2', type: 'NAND', x: 180, y: 200 },
                { id: 'g3', type: 'NAND', x: 340, y: 140 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:A', to: 'g1:1' },
                { from: 'in:B', to: 'g2:0' },
                { from: 'in:B', to: 'g2:1' },
                { from: 'g1', to: 'g3:0' },
                { from: 'g2', to: 'g3:1' },
                { from: 'g3', to: 'out:Q' },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'c6',
    num: 6,
    title: { uz: 'Vaqt va Xotira (D-trigger)', ru: 'Время и Память (D-триггер)' },
    sub: {
      uz: 'Kompyuter ma’lumotni qanday «eslab qoladi»? Takt, xotira, signalizatsiya va chekka detektori!',
      ru: 'Как компьютер «запоминает» биты? Такт, память, сигнализация и детектор фронта!',
    },
    levelTag: { uz: 'Usta daraja', ru: 'Мастер' },
    campaignChapter: 'memory',
    lessons: [
      {
        id: 'c6l1',
        courseId: 'c6',
        num: 1,
        title: { uz: 'DFF — 1 bitli xotira', ru: 'DFF — память на 1 бит' },
        sub: { uz: 'Kirishni o‘zgartirsangiz ham chiqish «Takt» bosilmaguncha o‘zgarmaydi!', ru: 'Выход держит старое значение, пока вы не нажмёте «Такт»!' },
        minutes: 4,
        steps: [
          {
            kind: 'learn',
            id: 'c6l1_l1',
            title: { uz: 'DFF vaqtni eslab qoladi', ru: 'DFF запоминает значение по такту' },
            body: {
              uz: 'D-trigger (DFF) — kompyuterning 1 bitli daftarchasi. «Takt» bosilgan lahzada u D dagi qiymatni yozib oladi va keyingi taktgacha ushlab turadi.',
              ru: 'D-триггер (DFF) — блокнот на 1 бит. В момент «Такта» он записывает значение D и хранит его до следующего такта.',
            },
            analogy: {
              uz: 'Fotoapparat kabi: sahna (D) o‘zgarsa ham, surat (Q) tugma (Takt) bosilmaguncha yangilanmaydi.',
              ru: 'Как фотоаппарат: сцена (D) меняется, но снимок (Q) обновляется только при нажатии затвора (Такт).',
            },
            toy: 'DFF',
            takeaway: {
              uz: 'Takt bosilganda: Q := D (eski D unutiladi, yangisi saqlanadi).',
              ru: 'По такту: Q := D (новое значение записывается в память).',
            },
          },
          {
            kind: 'explore',
            id: 'c6l1_e1',
            title: { uz: 'Takt bilan xotirani sinang', ru: 'Попробуйте память с тактом' },
            prompt: {
              uz: 'D=1 qilib «Takt» ni bosing (Q=1 bo‘ladi), so‘ng D=0 qilib yana «Takt» bosing!',
              ru: 'Включите D=1 и нажмите «Такт» (Q станет 1), потом D=0 и снова «Такт»!',
            },
            spec: { inputs: ['D'], outputs: ['Q'], gates: ['DFF'] },
            circuit: {
              gates: [{ id: 'g1', type: 'DFF', x: 260, y: 120 }],
              wires: [
                { from: 'in:D', to: 'g1:0' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
            seqGoals: [
              { id: 'init', label: { uz: 'Q = 0 boshida', ru: 'В начале Q = 0' }, check: (s) => s.history.length === 0 && s.outputs[0] === 0 },
              { id: 'hi', label: { uz: 'Q = 1 yozish', ru: 'Записать Q = 1' }, check: (s) => s.outputs[0] === 1 },
              { id: 'lo', label: { uz: 'Q = 0 ga qaytarish', ru: 'Сбросить в Q = 0' }, check: (s) => s.seenHigh && s.outputs[0] === 0 },
            ],
          },
          {
            kind: 'predict',
            id: 'c6l1_p1',
            title: { uz: 'Taktdan keyin Q nechaga teng?', ru: 'Чему равно Q после такта?' },
            prompt: {
              uz: 'Hozir Q = 0, kirish D = 1. «Takt» bosildi — yangi Q nima bo‘ladi?',
              ru: 'Сейчас Q = 0, на входе D = 1. Нажали «Такт» — каким станет Q?',
            },
            visual: {
              kind: 'seq',
              prevQ: 0,
              inputName: 'D',
              inputVal: 1,
              rule: { uz: 'Har taktda Q := D', ru: 'На каждом такте Q := D' },
            },
            options: ['0', '1'],
            answer: 1,
            explain: {
              uz: 'To‘g‘ri! Takt paytida D=1 bo‘lgani uchun DFF endi 1 ni saqlaydi.',
              ru: 'Верно! В момент такта D=1, поэтому DFF теперь хранит 1.',
            },
            wrongHint: {
              uz: 'D-trigger taktdan keyin kirish D dagi qiymatni qabul qiladi.',
              ru: 'После такта D-триггер принимает значение входа D.',
            },
          },
          {
            kind: 'build',
            id: 'c6l1_b1',
            title: { uz: '1 takt kechikish (DFF)', ru: 'Задержка на 1 такт (DFF)' },
            task: {
              uz: 'Tayyor DFF ni ulang: Q har taktda D ning oldingi qiymatini ko‘rsatsin.',
              ru: 'Подключите готовый DFF: пусть Q на каждом такте выдаёт прошлое значение D.',
            },
            hint: {
              uz: 'D → DFF kirishi, DFF chiqishi → Q.',
              ru: 'D → вход DFF, выход DFF → Q.',
            },
            inputs: ['D'],
            outputs: ['Q'],
            gates: ['DFF'],
            goal: 1,
            sequential: true,
            seqExample: [0, 1, 1, 0, 1, 0, 0],
            starter: { gates: [{ id: 'g1', type: 'DFF', x: 260, y: 120 }], wires: [] },
            starterLabel: { uz: 'Tayyor DFF — simlarni ulang', ru: 'Готовый DFF — соедините провода' },
            solution: {
              gates: [{ id: 'g1', type: 'DFF', x: 260, y: 120 }],
              wires: [
                { from: 'in:D', to: 'g1:0' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c6l1_b2',
            title: { uz: 'Teskari xotira', ru: 'Инверсная память' },
            task: {
              uz: 'Boshida Q=0, har taktdan keyin Q = ¬D bo‘lsin (NOT + DFF).',
              ru: 'В начале Q=0, после каждого такта Q = ¬D (NOT + DFF).',
            },
            hint: {
              uz: 'D → NOT → DFF → Q.',
              ru: 'D → NOT → DFF → Q.',
            },
            inputs: ['D'],
            outputs: ['Q'],
            gates: ['DFF', 'NOT'],
            goal: 2,
            sequential: true,
            seqExample: [0, 1, 0, 0, 1, 1, 0],
            solution: {
              gates: [
                { id: 'g1', type: 'NOT', x: 190, y: 120 },
                { id: 'g2', type: 'DFF', x: 340, y: 120 },
              ],
              wires: [
                { from: 'in:D', to: 'g1:0' },
                { from: 'g1', to: 'g2:0' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
        ],
      },
      {
        id: 'c6l2',
        courseId: 'c6',
        num: 2,
        title: { uz: 'Teskari aloqa: o‘zini eslash', ru: 'Обратная связь: помнить себя' },
        sub: { uz: 'DFF chiqishini orqaga — mantiqiy elementga ulash mumkin! Bu sikl emas.', ru: 'Выход DFF можно вернуть назад в логику! Это не цикл.' },
        minutes: 4,
        steps: [
          {
            kind: 'learn',
            id: 'c6l2_l1',
            title: { uz: 'Xotirali halqa = avtomat!', ru: 'Петля с памятью = автомат!' },
            body: {
              uz: 'DFF orqali qaytgan sim keyingi taktda ishlaydi. Shu bilan miltillovchi (NOT+DFF), signalizatsiya (OR+DFF) va sanagich yasaladi!',
              ru: 'Провод через DFF срабатывает на следующем такте. Так создают мигалку (NOT+DFF), сигнализацию (OR+DFF) и счётчики!',
            },
            analogy: {
              uz: 'Eshik signalizatsiyasi: A bir marta 1 bo‘lsa, keyin A=0 bo‘lsa ham chiroq yoniq qolaveradi.',
              ru: 'Сигнализация: стоит A один раз стать 1 — и лампа горит даже после возврата A в 0.',
            },
            toy: 'BLINK',
            takeaway: {
              uz: 'OR(A, Q) → DFF → Q: bir marta yoqilgan signal o‘chmaydi!',
              ru: 'OR(A, Q) → DFF → Q: один раз сработав, держит 1!',
            },
          },
          {
            kind: 'explore',
            id: 'c6l2_e1',
            title: { uz: 'Yoniq qoluvchi signalizatsiya', ru: 'Сигнализация с фиксацией' },
            prompt: {
              uz: 'A=1 qilib «Takt» bosing, so‘ng A=0 qilib yana «Takt» bosing — Q baribir 1 qoladi!',
              ru: 'Включите A=1 и нажмите «Такт», затем A=0 и снова «Такт» — Q останется 1!',
            },
            spec: { inputs: ['A'], outputs: ['Q'], gates: ['OR', 'DFF'] },
            circuit: {
              gates: [
                { id: 'g1', type: 'OR', x: 200, y: 120 },
                { id: 'g2', type: 'DFF', x: 350, y: 120 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'g2', to: 'g1:1' },
                { from: 'g1', to: 'g2:0' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
            seqGoals: [
              { id: 'init', label: { uz: 'Boshida tinch (Q=0)', ru: 'Сначала тихо (Q=0)' }, check: (s) => s.history.length === 0 && s.outputs[0] === 0 },
              { id: 'trig', label: { uz: 'A=1 + Takt → Q=1', ru: 'A=1 + Такт → Q=1' }, check: (s) => s.outputs[0] === 1 },
              { id: 'hold', label: { uz: 'A=0 da ham Q=1', ru: 'Даже при A=0, Q=1' }, check: (s) => s.seenHigh && s.bits[0] === 0 && s.history.length >= 2 && s.outputs[0] === 1 },
            ],
          },
          {
            kind: 'predict',
            id: 'c6l2_p1',
            title: { uz: 'Signalizatsiya A=0 da o‘chadimi?', ru: 'Погаснет ли сигнализация при A=0?' },
            prompt: {
              uz: 'Hozir Q = 1 (signal yoniq). A = 0 qilindi va «Takt» bosildi. Yangi Q?',
              ru: 'Сейчас Q = 1. Вход A сбросили в 0 и нажали «Такт». Каким станет Q?',
            },
            visual: {
              kind: 'seq',
              prevQ: 1,
              inputName: 'A',
              inputVal: 0,
              rule: { uz: 'Keyingi Q = OR(A, eski Q)', ru: 'Новый Q = OR(A, старый Q)' },
            },
            options: ['0', '1'],
            answer: 1,
            explain: {
              uz: 'Ajoyib! OR(0, 1) = 1 — eski Q o‘zini ushlab qoldi!',
              ru: 'Отлично! OR(0, 1) = 1 — старое Q удержало единицу!',
            },
            wrongHint: {
              uz: 'OR(A=0, eski Q=1) = ?',
              ru: 'OR(A=0, старый Q=1) = ?',
            },
          },
          {
            kind: 'build',
            id: 'c6l2_b1',
            title: { uz: 'Signalizatsiya halqasini ulang', ru: 'Соедините петлю сигнализации' },
            task: {
              uz: 'A bir marta 1 bo‘lgandan keyin Q abadiy 1 qolsin: OR(A, Q) → DFF → Q.',
              ru: 'После первого A=1 пусть Q навсегда остаётся 1: OR(A, Q) → DFF → Q.',
            },
            hint: {
              uz: 'A → OR:0, DFF → OR:1, OR → DFF:0, DFF → Q.',
              ru: 'A → OR:0, DFF → OR:1, OR → DFF:0, DFF → Q.',
            },
            inputs: ['A'],
            outputs: ['Q'],
            gates: ['OR', 'DFF'],
            goal: 2,
            sequential: true,
            seqExample: [0, 0, 1, 0, 0, 1, 0],
            starter: {
              gates: [
                { id: 'g1', type: 'OR', x: 200, y: 120 },
                { id: 'g2', type: 'DFF', x: 350, y: 120 },
              ],
              wires: [],
            },
            starterLabel: { uz: 'Tayyor OR va DFF — halqani ulang', ru: 'Готовые OR и DFF — замкните петлю' },
            solution: {
              gates: [
                { id: 'g1', type: 'OR', x: 200, y: 120 },
                { id: 'g2', type: 'DFF', x: 350, y: 120 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'g2', to: 'g1:1' },
                { from: 'g1', to: 'g2:0' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c6l2_b2',
            title: { uz: 'Ag‘dariluvchi bit (Toggle)', ru: 'Переключаемый бит (Toggle)' },
            task: {
              uz: 'T=1 bo‘lgan taktda Q teskarisiga o‘zgarsin, T=0 da saqlansin (XOR + DFF).',
              ru: 'При T=1 на такте Q меняется на противоположный, при T=0 хранится (XOR + DFF).',
            },
            hint: {
              uz: 'XOR(T, DFF) → DFF → Q.',
              ru: 'XOR(T, DFF) → DFF → Q.',
            },
            inputs: ['T'],
            outputs: ['Q'],
            gates: ['XOR', 'DFF'],
            goal: 2,
            sequential: true,
            seqExample: [0, 1, 0, 1, 1, 0, 1],
            solution: {
              gates: [
                { id: 'g1', type: 'XOR', x: 200, y: 120 },
                { id: 'g2', type: 'DFF', x: 350, y: 120 },
              ],
              wires: [
                { from: 'in:T', to: 'g1:0' },
                { from: 'g2', to: 'g1:1' },
                { from: 'g1', to: 'g2:0' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
        ],
      },
      {
        id: 'c6l3',
        courseId: 'c6',
        num: 3,
        title: { uz: '2 takt kechikish va front detektori', ru: 'Сдвиг на 2 такта и детектор фронта' },
        sub: { uz: 'Oxirgi kurs darsi: registr zanjiri va 72 darajali Kampaniyaga tayyorgarlik!', ru: 'Финал курса: сдвиговый регистр и переход к Кампании из 72 уровней!' },
        minutes: 4,
        campaignLevel: 'f1',
        steps: [
          {
            kind: 'learn',
            id: 'c6l3_l1',
            title: { uz: 'Ikki DFF — signal konveyeri!', ru: 'Два DFF — конвейер битов!' },
            body: {
              uz: 'Ikkita DFF ni ketma-ket ulasak, signal 1-taktda Q1 ga, 2-taktda esa Q2 ga yetib boradi. Bu siljitish registrining boshi!',
              ru: 'Соединив два DFF подряд, сигнал на 1-м такте попадёт в Q1, а на 2-м — в Q2. Это основа сдвигового регистра!',
            },
            analogy: {
              uz: 'Konveyer lentasi: har taktda quti bir qadam o‘ngga suriladi.',
              ru: 'Конвейер: на каждом такте коробка сдвигается на шаг вправо.',
            },
            toy: 'SHIFT2',
            takeaway: {
              uz: 'D → DFF1 → DFF2 → Q: signal 2 takt kechikadi.',
              ru: 'D → DFF1 → DFF2 → Q: сигнал задерживается на 2 такта.',
            },
          },
          {
            kind: 'explore',
            id: 'c6l3_e1',
            title: { uz: 'Signalni 2 taktda o‘tkazing', ru: 'Протолкните сигнал за 2 такта' },
            prompt: {
              uz: 'D=1 qilib «Takt» ni 2 marta bosing — birinchi taktda Q hali 0, ikkinchisida 1!',
              ru: 'Включите D=1 и нажмите «Такт» дважды: на 1-м такте Q ещё 0, на 2-м — 1!',
            },
            spec: { inputs: ['D'], outputs: ['Q'], gates: ['DFF'] },
            circuit: {
              gates: [
                { id: 'g1', type: 'DFF', x: 190, y: 120 },
                { id: 'g2', type: 'DFF', x: 350, y: 120 },
              ],
              wires: [
                { from: 'in:D', to: 'g1:0' },
                { from: 'g1', to: 'g2:0' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
            seqGoals: [
              { id: 's0', label: { uz: 'Boshida Q = 0', ru: 'В начале Q = 0' }, check: (s) => s.history.length === 0 && s.outputs[0] === 0 },
              { id: 's1', label: { uz: '1-takt (ichkarida)', ru: '1-й такт (внутри)' }, check: (s) => s.history.length >= 1 && s.history.includes(1) },
              { id: 's2', label: { uz: 'Q = 1 chiqdi!', ru: 'Q = 1 вышел!' }, check: (s) => s.outputs[0] === 1 },
            ],
          },
          {
            kind: 'predict',
            id: 'c6l3_p1',
            title: { uz: '2-taktli kechikish: D=1, 2 marta Takt', ru: 'Задержка 2 такта: D=1, два такта' },
            prompt: {
              uz: 'Boshida ikkala DFF ham 0. D=1 bo‘lib 2 marta Takt bosilsa, Q nechaga teng?',
              ru: 'Оба DFF в 0. Подали D=1 и нажали Такт два раза. Чему равно Q?',
            },
            visual: {
              kind: 'seq',
              prevQ: 0,
              inputName: 'D (×2)',
              inputVal: 1,
              rule: { uz: '1-takt → DFF1=1, 2-takt → Q=1', ru: '1-й такт → DFF1=1, 2-й такт → Q=1' },
            },
            options: ['0', '1'],
            answer: 1,
            explain: {
              uz: 'Barakalla! Birinchi taktda 1 DFF1 ga o‘tadi, ikkinchi taktda Q ga yetib keladi.',
              ru: 'Верно! На 1-м такте 1 входит в DFF1, на 2-м доходит до Q.',
            },
            wrongHint: {
              uz: '2 ta DFF bor — 2 taktda 1 chiqishga albatta yetib keladi.',
              ru: 'Здесь 2 триггера — за 2 такта единица успеет дойти до выхода.',
            },
          },
          {
            kind: 'build',
            id: 'c6l3_b1',
            title: { uz: '2-taktli kechikish yig‘ing', ru: 'Соберите задержку на 2 такта' },
            task: {
              uz: 'Birinchi DFF ulangan. Ikkinchi DFF ni ketma-ket ulab Q ga chiqaring.',
              ru: 'Первый DFF готов. Подключите второй DFF последовательно к выходу Q.',
            },
            hint: {
              uz: 'DFF1 chiqishi → DFF2 kirishi → Q.',
              ru: 'Выход DFF1 → вход DFF2 → Q.',
            },
            inputs: ['D'],
            outputs: ['Q'],
            gates: ['DFF'],
            goal: 2,
            sequential: true,
            seqExample: [0, 1, 0, 0, 1, 1, 0, 0],
            starter: {
              gates: [{ id: 'g1', type: 'DFF', x: 190, y: 120 }],
              wires: [{ from: 'in:D', to: 'g1:0' }],
            },
            starterLabel: { uz: 'Yarim tayyor: 1-DFF ulangan', ru: 'Половина готова: 1-й DFF подключён' },
            solution: {
              gates: [
                { id: 'g1', type: 'DFF', x: 190, y: 120 },
                { id: 'g2', type: 'DFF', x: 350, y: 120 },
              ],
              wires: [
                { from: 'in:D', to: 'g1:0' },
                { from: 'g1', to: 'g2:0' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c6l3_b2',
            title: { uz: 'Akademiya finali: Front detektori!', ru: 'Финал Академии: детектор фронта!' },
            task: {
              uz: 'A endi 0 dan 1 ga sakragan lahzada Q=1 bo‘lsin: Q = A ∧ ¬oldingi(A).',
              ru: 'Пусть Q=1 только в момент перехода A с 0 на 1: Q = A ∧ ¬прошлый(A).',
            },
            hint: {
              uz: 'DFF(A) oldingi qiymatni beradi → NOT → AND ga hozirgi A bilan ulang → Q!',
              ru: 'DFF(A) хранит прошлый бит → NOT → AND вместе с текущим A → Q!',
            },
            inputs: ['A'],
            outputs: ['Q'],
            gates: ['DFF', 'NOT', 'AND'],
            goal: 3,
            sequential: true,
            seqExample: [0, 1, 1, 0, 1, 0, 1, 1],
            solution: {
              gates: [
                { id: 'g1', type: 'DFF', x: 180, y: 190 },
                { id: 'g2', type: 'NOT', x: 300, y: 190 },
                { id: 'g3', type: 'AND', x: 420, y: 120 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'g1', to: 'g2:0' },
                { from: 'in:A', to: 'g3:0' },
                { from: 'g2', to: 'g3:1' },
                { from: 'g3', to: 'out:Q' },
              ],
            },
          },
        ],
      },
    ],
  },
];
