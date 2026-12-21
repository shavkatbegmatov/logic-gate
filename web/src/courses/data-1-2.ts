import type { CourseDef } from './types';

// Kurs 1 (4 dars, 20 bosqich) va Kurs 2 (4 dars, 22 bosqich) = 42 bosqich.
export const COURSES_1_2: CourseDef[] = [
  {
    id: 'c1',
    num: 1,
    title: { uz: 'Elektr va 0/1 olami', ru: 'Мир электричества и 0/1' },
    sub: {
      uz: "Kompyuter eng oddiy narsadan boshlanadi: tok bor (1) yoki yo'q (0), birinchi sim va NOT elementi.",
      ru: 'Компьютер начинается с простого: ток есть (1) или нет (0), первый провод и элемент NOT.',
    },
    levelTag: { uz: '0-dan · Juda oson', ru: 'С нуля · Очень легко' },
    campaignChapter: 'basics',
    lessons: [
      {
        id: 'c1l1',
        courseId: 'c1',
        num: 1,
        title: { uz: 'Signal va birinchi sim', ru: 'Сигнал и первый провод' },
        sub: { uz: '0 va 1 nimani anglatadi? Birinchi chiroqni yoqamiz.', ru: 'Что означают 0 и 1? Зажигаем первую лампочку.' },
        minutes: 2,
        steps: [
          {
            kind: 'learn',
            id: 'c1l1_l1',
            title: { uz: 'Kompyuter faqat 0 va 1 ni biladi', ru: 'Компьютер понимает только 0 и 1' },
            body: {
              uz: "Elektr zanjirida ikki holat bor: tok yo'q bo'lsa — 0, tok bor bo'lsa — 1. Bu bitta «bit» deyiladi.",
              ru: 'В электрической цепи два состояния: нет тока — 0, есть ток — 1. Это один «бит».',
            },
            analogy: {
              uz: "Xona chirog'i kaliti kabi: pastga — o'chiq (0), tepaga — yoniq (1).",
              ru: 'Как выключатель света: выключено (0) или включено (1).',
            },
            toy: 'bit',
            takeaway: {
              uz: '0 = tok yo‘q (O‘chiq), 1 = tok bor (Yoniq).',
              ru: '0 = нет тока (Выкл), 1 = есть ток (Вкл).',
            },
          },
          {
            kind: 'explore',
            id: 'c1l1_e1',
            title: { uz: 'Kalitni yoqib ko‘ring', ru: 'Попробуйте включить переключатель' },
            prompt: {
              uz: 'Maydondagi A kalitini bosib, 0 va 1 holatlarini sinab ko‘ring.',
              ru: 'Нажимайте на переключатель A, чтобы проверить оба состояния: 0 и 1.',
            },
            spec: { inputs: ['A'], outputs: ['Q'], gates: [] },
            circuit: { gates: [], wires: [{ from: 'in:A', to: 'out:Q' }] },
            targets: [0, 1],
          },
          {
            kind: 'predict',
            id: 'c1l1_p1',
            title: { uz: 'Chiqishda nima bo‘ladi?', ru: 'Что будет на выходе?' },
            prompt: {
              uz: 'A kaliti 1 ga yoqilgan. Sim to‘g‘ridan-to‘g‘ri Q lampasiga ulangan. Q nechaga teng?',
              ru: 'Переключатель A включён (1). Провод идёт прямо к лампе Q. Чему равно Q?',
            },
            visual: { kind: 'wire', a: 1 },
            options: ['0', '1'],
            answer: 1,
            explain: {
              uz: "To'g'ri! Oddiy sim signalni o'zgartirmasdan o'tkazadi: 1 kirsa, 1 chiqadi.",
              ru: 'Верно! Обычный провод передаёт сигнал без изменений: вошла 1 — вышла 1.',
            },
            wrongHint: {
              uz: "Simda hech qanday element yo'q, shuning uchun A dagi signal aynan Q ga o'tadi.",
              ru: 'На проводе нет элементов, поэтому сигнал с A напрямую попадает на Q.',
            },
          },
          {
            kind: 'build',
            id: 'c1l1_b1',
            title: { uz: 'Birinchi simni ulang', ru: 'Подключите первый провод' },
            task: {
              uz: 'A kirish nuqtasidan Q chiqish nuqtasiga bitta sim torting (element kerak emas).',
              ru: 'Протяните один провод от входа A к выходу Q (элементы не нужны).',
            },
            hint: {
              uz: "A ning o'ng tomonidagi doirachani bosing, keyin Q ning chap tomonidagi doirachani bosing.",
              ru: 'Нажмите на точку справа от A, затем на точку слева от Q.',
            },
            inputs: ['A'],
            outputs: ['Q'],
            gates: [],
            goal: 0,
            target: { Q: '01' },
            solution: { gates: [], wires: [{ from: 'in:A', to: 'out:Q' }] },
          },
          {
            kind: 'build',
            id: 'c1l1_b2',
            title: { uz: 'Bitta signalni ikkiga bo‘ling', ru: 'Разделите один сигнал на два' },
            task: {
              uz: 'A kirishini ham Q1 ga, ham Q2 ga ulang — bitta nuqtadan ikki sim chiqarish mumkin!',
              ru: 'Подключите вход A одновременно к Q1 и Q2 — от одной точки можно вести несколько проводов!',
            },
            hint: {
              uz: 'Avval A → Q1 simini ulang, keyin yana A dan Q2 ga ikkinchi sim torting.',
              ru: 'Сначала проведите провод A → Q1, затем ещё один провод от A к Q2.',
            },
            inputs: ['A'],
            outputs: ['Q1', 'Q2'],
            gates: [],
            goal: 0,
            target: { Q1: '01', Q2: '01' },
            solution: {
              gates: [],
              wires: [
                { from: 'in:A', to: 'out:Q1' },
                { from: 'in:A', to: 'out:Q2' },
              ],
            },
          },
        ],
      },
      {
        id: 'c1l2',
        courseId: 'c1',
        num: 2,
        title: { uz: 'NOT — teskarisiga o‘girgich', ru: 'NOT — инвертор сигнала' },
        sub: { uz: 'Birinchi mantiqiy element: 0 ni 1 ga, 1 ni 0 ga aylantiradi.', ru: 'Первый логический элемент: превращает 0 в 1, а 1 в 0.' },
        minutes: 3,
        steps: [
          {
            kind: 'learn',
            id: 'c1l2_l1',
            title: { uz: 'NOT elementi hamma narsani teskari qiladi', ru: 'Элемент NOT переворачивает сигнал' },
            body: {
              uz: 'NOT (EMAS) eng oddiy element: uning 1 ta kirishi va 1 ta chiqishi bor. Kirish 0 bo‘lsa chiqish 1, kirish 1 bo‘lsa chiqish 0 bo‘ladi.',
              ru: 'NOT (НЕ) — самый простой элемент: один вход и один выход. Если на входе 0 — на выходе 1, если 1 — будет 0.',
            },
            analogy: {
              uz: 'Tungi ko‘cha chirog‘i: quyosh chiqsa (1) — o‘chadi (0), qorong‘i tushsa (0) — yonadi (1).',
              ru: 'Ночной фонарь: светло (1) — он гаснет (0), темно (0) — загорается (1).',
            },
            toy: 'NOT',
            takeaway: {
              uz: 'NOT(0) = 1,  NOT(1) = 0  (belgisi: ¬A).',
              ru: 'NOT(0) = 1,  NOT(1) = 0  (обозначение: ¬A).',
            },
          },
          {
            kind: 'explore',
            id: 'c1l2_e1',
            title: { uz: 'NOT qanday ishlashini kuzating', ru: 'Понаблюдайте за работой NOT' },
            prompt: {
              uz: 'A kalitini 0 va 1 holatlariga o‘tkazib, Q lampasi teskari ishlashini ko‘ring.',
              ru: 'Переключите A в 0 и 1 и убедитесь, что лампа Q работает наоборот.',
            },
            spec: { inputs: ['A'], outputs: ['Q'], gates: ['NOT'] },
            circuit: {
              gates: [{ id: 'g1', type: 'NOT', x: 260, y: 120 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
            targets: [0, 1],
          },
          {
            kind: 'predict',
            id: 'c1l2_p1',
            title: { uz: 'Tez sinov: NOT(1)', ru: 'Быстрая проверка: NOT(1)' },
            prompt: {
              uz: 'NOT elementiga 1 yubordik. Chiqishda nima paydo bo‘ladi?',
              ru: 'Мы подали 1 на вход элемента NOT. Что появится на выходе?',
            },
            visual: { kind: 'gate1', gate: 'NOT', a: 1 },
            options: ['0', '1'],
            answer: 0,
            explain: {
              uz: 'Barakalla! NOT 1 ni 0 ga aylantiradi.',
              ru: 'Отлично! NOT превращает 1 в 0.',
            },
            wrongHint: {
              uz: 'NOT doim teskari qiymat chiqaradi: 1 kirsa — 0.',
              ru: 'NOT всегда выдаёт противоположное значение: для 1 это 0.',
            },
          },
          {
            kind: 'build',
            id: 'c1l2_b1',
            title: { uz: 'Tayyor NOT ni ulang', ru: 'Подключите готовый NOT' },
            task: {
              uz: 'NOT allaqachon platada turibdi! A ni uning kirishiga, chiqishini esa Q ga ulang.',
              ru: 'Элемент NOT уже на плате! Соедините A с его входом, а его выход — с Q.',
            },
            hint: {
              uz: '2 ta sim kerak: A → NOT kirishi va NOT chiqishi → Q.',
              ru: 'Нужно 2 провода: A → вход NOT и выход NOT → Q.',
            },
            inputs: ['A'],
            outputs: ['Q'],
            gates: ['NOT'],
            goal: 1,
            target: { Q: '10' },
            starter: { gates: [{ id: 'g1', type: 'NOT', x: 260, y: 120 }], wires: [] },
            starterLabel: { uz: 'Tayyor chip — faqat sim ulang', ru: 'Чип уже стоит — соедините провода' },
            solution: {
              gates: [{ id: 'g1', type: 'NOT', x: 260, y: 120 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c1l2_b2',
            title: { uz: 'NOT ni o‘zingiz qo‘ying', ru: 'Поставьте NOT сами' },
            task: {
              uz: 'Pastdagi palitradan NOT elementini olib qo‘ying va Q = ¬A sxemasini yig‘ing.',
              ru: 'Возьмите NOT из палитры внизу и соберите схему Q = ¬A.',
            },
            hint: {
              uz: 'Pastdagi NOT tugmasini bosing, keyin A → NOT → Q qilib ulang.',
              ru: 'Нажмите на NOT внизу, затем соедините A → NOT → Q.',
            },
            inputs: ['A'],
            outputs: ['Q'],
            gates: ['NOT'],
            goal: 1,
            target: { Q: '10' },
            solution: {
              gates: [{ id: 'g1', type: 'NOT', x: 260, y: 120 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
          },
        ],
      },
      {
        id: 'c1l3',
        courseId: 'c1',
        num: 3,
        title: { uz: 'Ikki NOT va tarmoqlanish', ru: 'Два NOT и разветвление' },
        sub: { uz: 'Ikki marta teskari qilish nimaga teng? Buzilgan sxemani ham tuzatamiz.', ru: 'Что даст двойное отрицание? И починим сломанную схему.' },
        minutes: 3,
        steps: [
          {
            kind: 'learn',
            id: 'c1l3_l1',
            title: { uz: 'Ikki marta inkor = asl holat!', ru: 'Двойное отрицание = исходный сигнал!' },
            body: {
              uz: 'Signalni ketma-ket ikkita NOT dan o‘tkazsak: 0 → 1 → 0 va 1 → 0 → 1. Natija yana avvalgisidek bo‘lib qoladi.',
              ru: 'Если пропустить сигнал через два NOT подряд: 0 → 1 → 0 и 1 → 0 → 1. Сигнал возвращается в исходное состояние.',
            },
            analogy: {
              uz: 'Matematikadagi minusga o‘xshaydi: −(−5) = +5.',
              ru: 'Как два минуса в математике: −(−5) = +5.',
            },
            toy: 'NOT2',
            takeaway: {
              uz: '¬(¬A) = A — ortiqcha ikki NOT ni olib tashlash mumkin.',
              ru: '¬(¬A) = A — пару лишних NOT можно убрать.',
            },
          },
          {
            kind: 'predict',
            id: 'c1l3_p1',
            title: { uz: 'Zanjir natijasi', ru: 'Результат цепочки' },
            prompt: {
              uz: 'A = 0 bo‘lsa, ketma-ket ikkita NOT dan keyin Q nechaga teng?',
              ru: 'Если A = 0, что будет на выходе после двух NOT подряд?',
            },
            visual: { kind: 'chain', gates: ['NOT', 'NOT'], a: 0 },
            options: ['0', '1'],
            answer: 0,
            explain: {
              uz: 'Ajoyib! 0 → birinchi NOT: 1 → ikkinchi NOT: yana 0.',
              ru: 'Верно! 0 → первый NOT: 1 → второй NOT: снова 0.',
            },
            wrongHint: {
              uz: 'Qadam-baqadam boring: 0 ni bir marta aylantiring (1), keyin yana aylantiring.',
              ru: 'Идите по шагам: переверните 0 один раз (1), затем ещё раз.',
            },
          },
          {
            kind: 'build',
            id: 'c1l3_b1',
            title: { uz: 'Ham asli, ham teskarisi', ru: 'И прямой, и обратный' },
            task: {
              uz: 'Q1 da A ning o‘zi, Q2 da esa ¬A chiqsin (faqat 1 ta NOT ishlating).',
              ru: 'Пусть на Q1 будет сам A, а на Q2 — его инверсия ¬A (всего 1 NOT).',
            },
            hint: {
              uz: 'A dan ikkita sim chiqaring: biri to‘g‘ri Q1 ga, ikkinchisi NOT orqali Q2 ga.',
              ru: 'Проведите два провода от A: один прямо к Q1, второй через NOT к Q2.',
            },
            inputs: ['A'],
            outputs: ['Q1', 'Q2'],
            gates: ['NOT'],
            goal: 1,
            target: { Q1: '01', Q2: '10' },
            solution: {
              gates: [{ id: 'g1', type: 'NOT', x: 260, y: 180 }],
              wires: [
                { from: 'in:A', to: 'out:Q1' },
                { from: 'in:A', to: 'g1:0' },
                { from: 'g1', to: 'out:Q2' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c1l3_b2',
            title: { uz: 'Ikki kanalni aylantiring', ru: 'Инвертируйте два канала' },
            task: {
              uz: 'X = ¬A va Y = ¬B bo‘ladigan ikki mustaqil yo‘l yig‘ing.',
              ru: 'Соберите два независимых канала: X = ¬A и Y = ¬B.',
            },
            hint: {
              uz: 'Ikkita NOT qo‘ying: birinchisi A→X, ikkinchisi B→Y.',
              ru: 'Поставьте два NOT: первый для A→X, второй для B→Y.',
            },
            inputs: ['A', 'B'],
            outputs: ['X', 'Y'],
            gates: ['NOT'],
            goal: 2,
            target: { X: '1100', Y: '1010' },
            solution: {
              gates: [
                { id: 'g1', type: 'NOT', x: 260, y: 80 },
                { id: 'g2', type: 'NOT', x: 260, y: 200 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'g1', to: 'out:X' },
                { from: 'in:B', to: 'g2:0' },
                { from: 'g2', to: 'out:Y' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c1l3_b3',
            title: { uz: 'Buzilgan sxemani tuzating', ru: 'Почините сломанную схему' },
            task: {
              uz: 'Sim NOT chipini chetlab o‘tib Q ga ulangan! Noto‘g‘ri simni o‘chirib, NOT orqali ulang.',
              ru: 'Провод идёт мимо чипа NOT прямо на Q! Удалите лишний провод и проведите через NOT.',
            },
            hint: {
              uz: 'To‘g‘ri simni bosib o‘chiring, keyin A → NOT → Q ulang.',
              ru: 'Нажмите на прямой провод и удалите его, затем соедините A → NOT → Q.',
            },
            inputs: ['A'],
            outputs: ['Q'],
            gates: ['NOT'],
            goal: 1,
            target: { Q: '10' },
            starter: {
              gates: [{ id: 'g1', type: 'NOT', x: 260, y: 150 }],
              wires: [{ from: 'in:A', to: 'out:Q' }],
            },
            starterLabel: { uz: 'Ta’mirlash: sim chipni chetlab o‘tgan', ru: 'Ремонт: провод идёт мимо чипа' },
            solution: {
              gates: [{ id: 'g1', type: 'NOT', x: 260, y: 150 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
          },
        ],
      },
      {
        id: 'c1l4',
        courseId: 'c1',
        num: 4,
        title: { uz: '1-kurs sinovi va optimallashtirish', ru: 'Практика и оптимизация (Курс 1)' },
        sub: { uz: 'Ortiqcha elementni olib tashlash va ikki kirishli sxemalar.', ru: 'Убираем лишние элементы и работаем с двумя входами.' },
        minutes: 3,
        campaignLevel: 'b1',
        steps: [
          {
            kind: 'predict',
            id: 'c1l4_p1',
            title: { uz: 'Uchta NOT ketma-ket', ru: 'Три NOT подряд' },
            prompt: {
              uz: 'A = 1. Uchta NOT dan o‘tgach Q nechaga teng bo‘ladi?',
              ru: 'A = 1. Чему будет равно Q после трёх элементов NOT подряд?',
            },
            visual: { kind: 'chain', gates: ['NOT', 'NOT', 'NOT'], a: 1 },
            options: ['0', '1'],
            answer: 0,
            explain: {
              uz: 'To‘g‘ri! Toq sonli NOT (1, 3, 5…) signalni teskarisiga o‘giradi: 1 → 0 → 1 → 0.',
              ru: 'Верно! Нечётное число NOT (1, 3, 5…) инвертирует сигнал: 1 → 0 → 1 → 0.',
            },
            wrongHint: {
              uz: 'Birinchi NOT: 0, ikkinchisi: 1, uchinchisi esa…?',
              ru: 'Первый NOT: 0, второй: 1, а третий…?',
            },
          },
          {
            kind: 'predict',
            id: 'c1l4_p2',
            title: { uz: 'Sirli quticha', ru: 'Загадочный чип' },
            prompt: {
              uz: 'Jadvalga qarang: quticha ichida qaysi element yashiringan?',
              ru: 'Посмотрите на таблицу: какой элемент спрятан внутри чипа?',
            },
            visual: {
              kind: 'mystery',
              inputs: [1],
              rows: [
                { ins: [0], out: 1 },
                { ins: [1], out: 0 },
              ],
            },
            options: ['SIM', 'NOT', 'AND'],
            answer: 1,
            explain: {
              uz: 'Ajoyib! 0 ni 1 ga, 1 ni 0 ga aylantiradigan yagona element — NOT.',
              ru: 'Отлично! Единственный элемент, меняющий 0→1 и 1→0, — это NOT.',
            },
            wrongHint: {
              uz: 'Kirish va chiqish bir-birining teskarisi ekaniga e’tibor bering.',
              ru: 'Обратите внимание: вход и выход всегда противоположны.',
            },
          },
          {
            kind: 'build',
            id: 'c1l4_b1',
            title: { uz: 'Simlarni chalkashtirmay ulang', ru: 'Не перепутайте каналы' },
            task: {
              uz: 'Q1 ga B to‘g‘ridan-to‘g‘ri borsin, Q2 ga esa ¬A borsin.',
              ru: 'Пусть на Q1 идёт прямой B, а на Q2 — инвертированный ¬A.',
            },
            hint: {
              uz: 'B → Q1 (to‘g‘ri sim), A → NOT → Q2.',
              ru: 'B → Q1 (прямой провод), A → NOT → Q2.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q1', 'Q2'],
            gates: ['NOT'],
            goal: 1,
            target: { Q1: '0101', Q2: '1100' },
            solution: {
              gates: [{ id: 'g1', type: 'NOT', x: 260, y: 180 }],
              wires: [
                { from: 'in:B', to: 'out:Q1' },
                { from: 'in:A', to: 'g1:0' },
                { from: 'g1', to: 'out:Q2' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c1l4_b2',
            title: { uz: 'Ta’mirlash: ortiqcha NOT', ru: 'Ремонт: лишний NOT' },
            task: {
              uz: 'Sxemada 2 ta NOT bor, shuning uchun u A ni o‘zgartirmayapti. Bizga Q = ¬A kerak!',
              ru: 'В схеме два NOT, поэтому она ничего не меняет. Нам нужно Q = ¬A!',
            },
            hint: {
              uz: 'Bitta NOT ni o‘chiring va qolgan NOT chiqishini Q ga ulang.',
              ru: 'Удалите один NOT и подключите выход оставшегося прямо к Q.',
            },
            inputs: ['A'],
            outputs: ['Q'],
            gates: ['NOT'],
            goal: 1,
            target: { Q: '10' },
            starter: {
              gates: [
                { id: 'g1', type: 'NOT', x: 200, y: 120 },
                { id: 'g2', type: 'NOT', x: 350, y: 120 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'g1', to: 'g2:0' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
            starterLabel: { uz: 'Ta’mirlash: 1 ta NOT ortiqcha', ru: 'Ремонт: один NOT лишний' },
            solution: {
              gates: [{ id: 'g1', type: 'NOT', x: 260, y: 120 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c1l4_b3',
            title: { uz: 'Kross-invertor (1-kurs finali)', ru: 'Кросс-инвертор (финал курса 1)' },
            task: {
              uz: 'Chiqishlarni almashtirib inkor qiling: Q1 = ¬B va Q2 = ¬A.',
              ru: 'Перекрестите и инвертируйте сигналы: Q1 = ¬B и Q2 = ¬A.',
            },
            hint: {
              uz: 'B → NOT → Q1, A → NOT → Q2. Diqqat: simlar kesishadi, lekin ulanmaydi.',
              ru: 'B → NOT → Q1, A → NOT → Q2. Пересекающиеся провода не соединяются.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q1', 'Q2'],
            gates: ['NOT'],
            goal: 2,
            target: { Q1: '1010', Q2: '1100' },
            solution: {
              gates: [
                { id: 'g1', type: 'NOT', x: 260, y: 80 },
                { id: 'g2', type: 'NOT', x: 260, y: 200 },
              ],
              wires: [
                { from: 'in:B', to: 'g1:0' },
                { from: 'g1', to: 'out:Q1' },
                { from: 'in:A', to: 'g2:0' },
                { from: 'g2', to: 'out:Q2' },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'c2',
    num: 2,
    title: { uz: 'AND va OR asoslari', ru: 'Основы AND и OR' },
    sub: {
      uz: 'Ikki kirishli qarorlar: «ikkisi ham 1 bo‘lsin» (AND) va «hech bo‘lmasa bittasi 1» (OR).',
      ru: 'Решения из двух входов: «оба равны 1» (AND) и «хотя бы один равен 1» (OR).',
    },
    levelTag: { uz: 'Boshlang‘ich', ru: 'Начальный' },
    campaignChapter: 'basics',
    lessons: [
      {
        id: 'c2l1',
        courseId: 'c2',
        num: 1,
        title: { uz: 'AND — «VA» elementi', ru: 'AND — элемент «И»' },
        sub: { uz: 'Faqat ikkala kirish 1 bo‘lgandagina chiqish 1 bo‘ladi.', ru: 'Выход равен 1 только когда оба входа равны 1.' },
        minutes: 3,
        steps: [
          {
            kind: 'learn',
            id: 'c2l1_l1',
            title: { uz: 'AND: ikkisi ham kerak!', ru: 'AND: нужны оба!' },
            body: {
              uz: 'AND (VA) qoidasi juda oddiy: A ham 1, B ham 1 bo‘lsa — Q = 1. Bitta 0 bo‘lsa ham natija 0.',
              ru: 'Правило AND (И) простое: если и A=1, и B=1 — то Q=1. Если хотя бы один 0 — на выходе 0.',
            },
            analogy: {
              uz: 'Bank seyfi: faqat 1-kalit VA 2-kalit ikkalasi burilganda ochiladi.',
              ru: 'Банковский сейф: откроется, только если повернуть И первый, И второй ключ.',
            },
            toy: 'AND',
            takeaway: {
              uz: '00→0, 01→0, 10→0, 11→1  (belgisi: A ∧ B).',
              ru: '00→0, 01→0, 10→0, 11→1  (обозначение: A ∧ B).',
            },
          },
          {
            kind: 'explore',
            id: 'c2l1_e1',
            title: { uz: 'AND ning 4 holatini kashf qiling', ru: 'Откройте все 4 режима AND' },
            prompt: {
              uz: 'A va B kalitlarini almashtirib barcha 4 juftlikni (00, 01, 10, 11) sinab ko‘ring.',
              ru: 'Переключайте A и B, чтобы проверить все 4 комбинации (00, 01, 10, 11).',
            },
            spec: { inputs: ['A', 'B'], outputs: ['Q'], gates: ['AND'] },
            circuit: {
              gates: [{ id: 'g1', type: 'AND', x: 260, y: 120 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
            targets: [0, 1, 2, 3],
          },
          {
            kind: 'predict',
            id: 'c2l1_p1',
            title: { uz: 'AND(1, 0) nechaga teng?', ru: 'Чему равно AND(1, 0)?' },
            prompt: {
              uz: 'Birinchi kalit yoqilgan (1), ikkinchisi o‘chiq (0). Chiroq yonadimi?',
              ru: 'Первый ключ включён (1), второй выключен (0). Загорится ли лампа?',
            },
            visual: { kind: 'gate2', gate: 'AND', a: 1, b: 0 },
            options: ['0', '1'],
            answer: 0,
            explain: {
              uz: 'To‘g‘ri! AND uchun bittagina 0 ham natijani 0 qilib qo‘yadi.',
              ru: 'Верно! Для AND даже одного нуля достаточно, чтобы выход был 0.',
            },
            wrongHint: {
              uz: 'Seyfni eslang: bitta kalit yetarlimi?',
              ru: 'Вспомните сейф: хватит ли одного ключа?',
            },
          },
          {
            kind: 'predict',
            id: 'c2l1_p2',
            title: { uz: 'AND(1, 1) nechaga teng?', ru: 'Чему равно AND(1, 1)?' },
            prompt: {
              uz: 'Endi ikkala kalit ham yoqilgan (1 va 1).',
              ru: 'Теперь включены оба ключа (1 и 1).',
            },
            visual: { kind: 'gate2', gate: 'AND', a: 1, b: 1 },
            options: ['0', '1'],
            answer: 1,
            explain: {
              uz: 'Yashang! Ikkala shart bajarilganda AND 1 chiqaradi.',
              ru: 'Отлично! Когда выполнены оба условия, AND выдаёт 1.',
            },
            wrongHint: {
              uz: 'Ikkala kirish 1 bo‘lganda AND albatta yonadi.',
              ru: 'При двух единицах AND обязательно включается.',
            },
          },
          {
            kind: 'build',
            id: 'c2l1_b1',
            title: { uz: 'Tayyor AND ni ulang', ru: 'Подключите готовый AND' },
            task: {
              uz: 'A va B ni AND ning kirishlariga, AND chiqishini esa Q ga ulang.',
              ru: 'Подключите A и B к входам AND, а выход AND — к Q.',
            },
            hint: {
              uz: 'AND da 2 ta kirish (chapda) va 1 ta chiqish (o‘ngda) bor.',
              ru: 'У AND 2 входа слева и 1 выход справа.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['AND'],
            goal: 1,
            target: { Q: '0001' },
            starter: { gates: [{ id: 'g1', type: 'AND', x: 260, y: 120 }], wires: [] },
            starterLabel: { uz: 'Tayyor AND chipi', ru: 'Готовый чип AND' },
            solution: {
              gates: [{ id: 'g1', type: 'AND', x: 260, y: 120 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c2l1_b2',
            title: { uz: 'O‘zingiz AND yig‘ing', ru: 'Соберите AND с нуля' },
            task: {
              uz: 'Palitradan AND qo‘yib, Q = A ∧ B sxemasini yig‘ing.',
              ru: 'Поставьте AND из палитры и соберите Q = A ∧ B.',
            },
            hint: {
              uz: 'AND ni o‘rtaga qo‘ying, A va B ni kirishlarga, chiqishni Q ga ulang.',
              ru: 'Поставьте AND в центр, соедините A и B со входами, выход — с Q.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['AND'],
            goal: 1,
            target: { Q: '0001' },
            solution: {
              gates: [{ id: 'g1', type: 'AND', x: 260, y: 120 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
          },
        ],
      },
      {
        id: 'c2l2',
        courseId: 'c2',
        num: 2,
        title: { uz: 'OR — «YOKI» elementi', ru: 'OR — элемент «ИЛИ»' },
        sub: { uz: 'Hech bo‘lmasa bitta kirish 1 bo‘lsa kifoya!', ru: 'Достаточно, чтобы хотя бы один вход был равен 1!' },
        minutes: 3,
        steps: [
          {
            kind: 'learn',
            id: 'c2l2_l1',
            title: { uz: 'OR: bittasi ham yetadi!', ru: 'OR: хватит и одного!' },
            body: {
              uz: 'OR (YOKI) faqat ikkala kirish 0 bo‘lganda 0 beradi. Qolgan barcha holatlarda chiqish 1!',
              ru: 'OR (ИЛИ) даёт 0 только когда оба входа 0. Во всех остальных случаях на выходе 1!',
            },
            analogy: {
              uz: 'Eshik qo‘ng‘irog‘i: old eshikdagi YOKI orqa eshikdagi tugma bosilsa ham jiringlaydi.',
              ru: 'Дверной звонок: прозвонит, если нажать кнопку у парадной ИЛИ у задней двери.',
            },
            toy: 'OR',
            takeaway: {
              uz: '00→0, 01→1, 10→1, 11→1  (belgisi: A ∨ B).',
              ru: '00→0, 01→1, 10→1, 11→1  (обозначение: A ∨ B).',
            },
          },
          {
            kind: 'explore',
            id: 'c2l2_e1',
            title: { uz: 'OR ning 4 holatini sinab ko‘ring', ru: 'Проверьте все 4 режима OR' },
            prompt: {
              uz: 'Barcha 4 juftlikni (00, 01, 10, 11) bosing va chiroq qachon o‘chiq qolishini ko‘ring.',
              ru: 'Пройдите все 4 комбинации (00, 01, 10, 11) и найдите единственный случай, когда лампа не горит.',
            },
            spec: { inputs: ['A', 'B'], outputs: ['Q'], gates: ['OR'] },
            circuit: {
              gates: [{ id: 'g1', type: 'OR', x: 260, y: 120 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
            targets: [0, 1, 2, 3],
          },
          {
            kind: 'predict',
            id: 'c2l2_p1',
            title: { uz: 'OR(0, 1) nechaga teng?', ru: 'Чему равно OR(0, 1)?' },
            prompt: {
              uz: 'A = 0, B = 1. OR chiqishida qaysi raqam bo‘ladi?',
              ru: 'A = 0, B = 1. Какая цифра будет на выходе OR?',
            },
            visual: { kind: 'gate2', gate: 'OR', a: 0, b: 1 },
            options: ['0', '1'],
            answer: 1,
            explain: {
              uz: 'Barakalla! B = 1 bo‘lgani uchun OR darhol 1 chiqaradi.',
              ru: 'Молодец! Так как B = 1, OR сразу выдаёт 1.',
            },
            wrongHint: {
              uz: 'OR uchun bitta 1 ham yetarli!',
              ru: 'Для OR достаточно одной единицы!',
            },
          },
          {
            kind: 'predict',
            id: 'c2l2_p2',
            title: { uz: 'Qaysi element bu?', ru: 'Какой это элемент?' },
            prompt: {
              uz: 'Jadvalga qarab sirli elementni toping.',
              ru: 'Угадайте элемент по таблице истинности.',
            },
            visual: {
              kind: 'mystery',
              inputs: [2],
              rows: [
                { ins: [0, 0], out: 0 },
                { ins: [0, 1], out: 1 },
                { ins: [1, 0], out: 1 },
                { ins: [1, 1], out: 1 },
              ],
            },
            options: ['NOT', 'AND', 'OR'],
            answer: 2,
            explain: {
              uz: 'Ajoyib! Faqat 00 da 0 beradigan element — OR.',
              ru: 'Точно! Элемент, который даёт 0 только при 00, — это OR.',
            },
            wrongHint: {
              uz: '01 va 10 da natija 1 chiqayotganiga qarang.',
              ru: 'Обратите внимание: при 01 и 10 на выходе получается 1.',
            },
          },
          {
            kind: 'build',
            id: 'c2l2_b1',
            title: { uz: 'Tayyor OR ni ulang', ru: 'Подключите готовый OR' },
            task: {
              uz: 'A va B ni OR kirishlariga, OR chiqishini Q ga ulang.',
              ru: 'Соедините A и B со входами OR, а выход OR — с Q.',
            },
            hint: {
              uz: '3 ta sim: A→OR, B→OR, OR→Q.',
              ru: '3 провода: A→OR, B→OR, OR→Q.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['OR'],
            goal: 1,
            target: { Q: '0111' },
            starter: { gates: [{ id: 'g1', type: 'OR', x: 260, y: 120 }], wires: [] },
            starterLabel: { uz: 'Tayyor OR chipi', ru: 'Готовый чип OR' },
            solution: {
              gates: [{ id: 'g1', type: 'OR', x: 260, y: 120 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c2l2_b2',
            title: { uz: 'Ta’mirlash: noto‘g‘ri chip!', ru: 'Ремонт: не тот чип!' },
            task: {
              uz: 'Muhandis adashib AND qo‘yib ketgan, lekin jadval OR (0111) ni talab qilyapti. Chipni almashtiring!',
              ru: 'Инженер по ошибке поставил AND, а таблица требует OR (0111). Замените чип!',
            },
            hint: {
              uz: 'AND ni bosib o‘chiring, o‘rniga OR qo‘ying va simlarni ulang.',
              ru: 'Удалите AND, поставьте OR и подключите провода.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['AND', 'OR'],
            goal: 1,
            target: { Q: '0111' },
            starter: {
              gates: [{ id: 'g1', type: 'AND', x: 260, y: 120 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
            starterLabel: { uz: 'Ta’mirlash: AND o‘rniga OR kerak', ru: 'Ремонт: нужен OR вместо AND' },
            solution: {
              gates: [{ id: 'g1', type: 'OR', x: 260, y: 120 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
          },
        ],
      },
      {
        id: 'c2l3',
        courseId: 'c2',
        num: 3,
        title: { uz: 'Uch kirishli zanjirlar', ru: 'Цепочки из трёх входов' },
        sub: { uz: 'Ikkita elementni bir-biriga ulab murakkabroq qaror qilamiz.', ru: 'Соединяем два элемента подряд для более умных решений.' },
        minutes: 4,
        steps: [
          {
            kind: 'learn',
            id: 'c2l3_l1',
            title: { uz: '2 kirishli AND dan 3 kirishli yasaymiz!', ru: 'Делаем 3-входовый AND из двух!' },
            body: {
              uz: 'Agar 3 ta tugma (A, B, C) bo‘lsa, avval A va B ni birinchi AND ga ulaymiz, keyin uning natijasini C bilan ikkinchi AND ga ulaymiz.',
              ru: 'Если кнопок три (A, B, C), сначала объединяем A и B в первом AND, а результат соединяем с C во втором AND.',
            },
            analogy: {
              uz: 'Estafeta kabi: birinchi chip natijani keyingisiga uzatadi.',
              ru: 'Как эстафета: первый чип передаёт свой результат следующему.',
            },
            toy: 'AND3',
            takeaway: {
              uz: 'A ∧ B ∧ C faqat uchalasi ham 1 bo‘lganda 1 bo‘ladi.',
              ru: 'A ∧ B ∧ C даёт 1 только когда все три входа равны 1.',
            },
          },
          {
            kind: 'predict',
            id: 'c2l3_p1',
            title: { uz: 'Zanjirni hisoblang', ru: 'Посчитайте цепочку' },
            prompt: {
              uz: 'A=1, B=1, C=0 bo‘lsa, (A AND B) AND C nechaga teng?',
              ru: 'Если A=1, B=1, C=0, чему равно (A AND B) AND C?',
            },
            visual: {
              kind: 'combo',
              label: { uz: '2 bosqichli AND zanjiri', ru: '2-ступенчатая цепочка AND' },
              chips: [
                { name: 'AND', inText: '1, 1' },
                { name: 'AND', inText: '?, 0' },
              ],
              outLabel: 'Q',
            },
            options: ['0', '1'],
            answer: 0,
            explain: {
              uz: 'Birinchi AND 1 chiqaradi, lekin ikkinchi AND ga C=0 kirgani uchun oxiri 0 bo‘ladi.',
              ru: 'Первый AND выдаст 1, но во второй входит C=0, поэтому итог — 0.',
            },
            wrongHint: {
              uz: 'AND(1, 1) = 1. Endi AND(1, 0) ni hisoblang.',
              ru: 'AND(1, 1) = 1. Теперь посчитайте AND(1, 0).',
            },
          },
          {
            kind: 'build',
            id: 'c2l3_b1',
            title: { uz: '3-kirishli AND ni tugating', ru: 'Завершите 3-входовый AND' },
            task: {
              uz: 'A ∧ B qismi tayyor! Yana bitta AND qo‘yib C bilan birlashtiring.',
              ru: 'Часть A ∧ B готова! Добавьте второй AND и подключите C.',
            },
            hint: {
              uz: 'Yangi AND qo‘ying: 1-kirishga mavjud AND chiqishi, 2-kirishga C, chiqishni Q ga ulang.',
              ru: 'Добавьте AND: на входы подайте выход первого AND и вход C, а выход — к Q.',
            },
            inputs: ['A', 'B', 'C'],
            outputs: ['Q'],
            gates: ['AND'],
            goal: 2,
            target: { Q: '00000001' },
            starter: {
              gates: [{ id: 'g1', type: 'AND', x: 200, y: 100 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
              ],
            },
            starterLabel: { uz: 'Yarim tayyor: A ∧ B ulangan', ru: 'Половина готова: A ∧ B подключён' },
            solution: {
              gates: [
                { id: 'g1', type: 'AND', x: 200, y: 100 },
                { id: 'g2', type: 'AND', x: 350, y: 150 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'g2:0' },
                { from: 'in:C', to: 'g2:1' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c2l3_b2',
            title: { uz: '3-kirishli OR yig‘ing', ru: 'Соберите 3-входовый OR' },
            task: {
              uz: 'Q = A ∨ B ∨ C — uch tugmadan kamida bittasi bosilsa Q = 1 bo‘lsin.',
              ru: 'Q = A ∨ B ∨ C — лампа горит, если нажата хотя бы одна из трёх кнопок.',
            },
            hint: {
              uz: '2 ta OR qo‘ying: OR1(A, B) → OR2(OR1, C) → Q.',
              ru: 'Поставьте 2 элемента OR: OR1(A, B) → OR2(OR1, C) → Q.',
            },
            inputs: ['A', 'B', 'C'],
            outputs: ['Q'],
            gates: ['OR'],
            goal: 2,
            target: { Q: '01111111' },
            solution: {
              gates: [
                { id: 'g1', type: 'OR', x: 200, y: 100 },
                { id: 'g2', type: 'OR', x: 350, y: 150 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'g2:0' },
                { from: 'in:C', to: 'g2:1' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c2l3_b3',
            title: { uz: 'Aralash zanjir: (A∧B) ∨ C', ru: 'Смешанная схема: (A∧B) ∨ C' },
            task: {
              uz: 'A VA B ikkalasi 1 bo‘lsa YOKI C ning o‘zi 1 bo‘lsa — Q = 1.',
              ru: 'Q = 1, если включены И A, И B, ИЛИ просто включён C.',
            },
            hint: {
              uz: 'Avval AND(A, B), keyin uning chiqishi va C ni OR ga ulang.',
              ru: 'Сначала AND(A, B), затем его выход и C подайте в OR.',
            },
            inputs: ['A', 'B', 'C'],
            outputs: ['Q'],
            gates: ['AND', 'OR'],
            goal: 2,
            target: { Q: '01010111' },
            solution: {
              gates: [
                { id: 'g1', type: 'AND', x: 200, y: 100 },
                { id: 'g2', type: 'OR', x: 350, y: 150 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'g2:0' },
                { from: 'in:C', to: 'g2:1' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
        ],
      },
      {
        id: 'c2l4',
        courseId: 'c2',
        num: 4,
        title: { uz: 'Taqiq va kombinatsiyalar', ru: 'Запрет и комбинации' },
        sub: { uz: 'NOT ni AND/OR bilan birlashtirib «A bor, B yo‘q» shartini yig‘amiz.', ru: 'Объединяем NOT с AND/OR для условия «A есть, B нет».' },
        minutes: 4,
        campaignLevel: 'b5',
        steps: [
          {
            kind: 'learn',
            id: 'c2l4_l1',
            title: { uz: '«A bor, lekin B bo‘lmasin»', ru: '«A есть, но B выключен»' },
            body: {
              uz: 'Signalizatsiya misoli: eshik ochiq (A=1) VA qo‘riqlash o‘chirilmagan bo‘lsa (B=0) — siren yonadi! Buni A ∧ ¬B deb yozamiz.',
              ru: 'Пример сигнализации: дверь открыта (A=1) И охрана не снята (B=0) — сирена срабатывает! Это формула A ∧ ¬B.',
            },
            analogy: {
              uz: 'B tugmasi — «blokirovka»: u 1 bo‘lsa, AND ni yopib qo‘yadi.',
              ru: 'Кнопка B — «блокировка»: если она 1, то запирает элемент AND.',
            },
            toy: 'INHIBIT',
            takeaway: {
              uz: 'A ∧ ¬B faqat A=1, B=0 holatida 1 beradi.',
              ru: 'A ∧ ¬B выдаёт 1 только при A=1, B=0.',
            },
          },
          {
            kind: 'predict',
            id: 'c2l4_p1',
            title: { uz: 'A=1, B=0 bo‘lsa A ∧ ¬B?', ru: 'Чему равно A ∧ ¬B при A=1, B=0?' },
            prompt: {
              uz: 'Avval B ni NOT dan o‘tkazing, keyin A bilan AND qiling.',
              ru: 'Сначала инвертируйте B, затем выполните AND с A.',
            },
            visual: {
              kind: 'combo',
              label: { uz: 'Taqiqlovchi AND', ru: 'Запрещающий AND' },
              chips: [
                { name: 'NOT', inText: 'B=0' },
                { name: 'AND', inText: 'A=1, ?' },
              ],
              outLabel: 'Q',
            },
            options: ['0', '1'],
            answer: 1,
            explain: {
              uz: 'To‘g‘ri! NOT(0) = 1, keyin AND(1, 1) = 1.',
              ru: 'Верно! NOT(0) = 1, затем AND(1, 1) = 1.',
            },
            wrongHint: {
              uz: 'B=0 bo‘lgani uchun NOT(B) nechaga teng?',
              ru: 'Если B=0, чему равно NOT(B)?',
            },
          },
          {
            kind: 'build',
            id: 'c2l4_b1',
            title: { uz: 'A ∧ ¬B ni tugating', ru: 'Завершите A ∧ ¬B' },
            task: {
              uz: 'NOT(B) tayyor! AND qo‘yib A va NOT(B) ni Q ga ulang.',
              ru: 'NOT(B) уже собран! Добавьте AND и соедините A с NOT(B) к Q.',
            },
            hint: {
              uz: 'AND kirishlari: in:A va NOT chiqishi. AND chiqishi → Q.',
              ru: 'Входы AND: A и выход NOT. Выход AND → Q.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['AND', 'NOT'],
            goal: 2,
            target: { Q: '0010' },
            starter: {
              gates: [{ id: 'g1', type: 'NOT', x: 200, y: 170 }],
              wires: [{ from: 'in:B', to: 'g1:0' }],
            },
            starterLabel: { uz: 'Yarim tayyor: ¬B ulangan', ru: 'Половина готова: ¬B подключён' },
            solution: {
              gates: [
                { id: 'g1', type: 'NOT', x: 200, y: 170 },
                { id: 'g2', type: 'AND', x: 340, y: 120 },
              ],
              wires: [
                { from: 'in:B', to: 'g1:0' },
                { from: 'in:A', to: 'g2:0' },
                { from: 'g1', to: 'g2:1' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c2l4_b2',
            title: { uz: 'Mantiqiy «agar A bo‘lsa, B»', ru: 'Логическое «если A, то B»' },
            task: {
              uz: 'Q = ¬A ∨ B sxemasini yig‘ing (faqat A=1, B=0 da Q=0 bo‘lsin).',
              ru: 'Соберите Q = ¬A ∨ B (Q=0 только при A=1, B=0).',
            },
            hint: {
              uz: 'A ni NOT orqali, B ni to‘g‘ridan-to‘g‘ri OR ga ulang.',
              ru: 'A подайте через NOT, а B — напрямую в OR.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['OR', 'NOT'],
            goal: 2,
            target: { Q: '1101' },
            solution: {
              gates: [
                { id: 'g1', type: 'NOT', x: 200, y: 90 },
                { id: 'g2', type: 'OR', x: 340, y: 130 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'g1', to: 'g2:0' },
                { from: 'in:B', to: 'g2:1' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c2l4_b3',
            title: { uz: 'Ta’mirlash: teskari ulangan!', ru: 'Ремонт: перепутаны входы!' },
            task: {
              uz: 'Sxema hozir ¬A ∧ B (0100) ni beryapti. Bizga esa A ∧ ¬B (0010) kerak — NOT ni B ga ko‘chiring!',
              ru: 'Схема сейчас даёт ¬A ∧ B (0100), а нужно A ∧ ¬B (0010) — перенесите NOT на B!',
            },
            hint: {
              uz: 'A→NOT va B→AND simlarini o‘chirib, B→NOT va A→AND qilib ulang.',
              ru: 'Удалите провода A→NOT и B→AND, затем соедините B→NOT и A→AND.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['AND', 'NOT'],
            goal: 2,
            target: { Q: '0010' },
            starter: {
              gates: [
                { id: 'g1', type: 'NOT', x: 200, y: 90 },
                { id: 'g2', type: 'AND', x: 340, y: 130 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'g1', to: 'g2:0' },
                { from: 'in:B', to: 'g2:1' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
            starterLabel: { uz: 'Ta’mirlash: NOT noto‘g‘ri kirishda', ru: 'Ремонт: NOT стоит не на том входе' },
            solution: {
              gates: [
                { id: 'g1', type: 'NOT', x: 200, y: 170 },
                { id: 'g2', type: 'AND', x: 340, y: 130 },
              ],
              wires: [
                { from: 'in:B', to: 'g1:0' },
                { from: 'in:A', to: 'g2:0' },
                { from: 'g1', to: 'g2:1' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
        ],
      },
    ],
  },
];
