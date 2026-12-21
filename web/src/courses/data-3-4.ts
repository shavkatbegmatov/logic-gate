import type { CourseDef } from './types';

// Kurs 3 (4 dars, 22 bosqich) va Kurs 4 (4 dars, 20 bosqich) = 42 bosqich.
export const COURSES_3_4: CourseDef[] = [
  {
    id: 'c3',
    num: 3,
    title: { uz: 'NAND, NOR, XOR va XNOR', ru: 'NAND, NOR, XOR и XNOR' },
    sub: {
      uz: 'Mantiqiy oilaning eng kuchli elementlari, De Morgan qoidasi va tenglikni tekshirish.',
      ru: 'Сильнейшие элементы логики, закон де Моргана и проверка равенства.',
    },
    levelTag: { uz: 'O‘rta-oson', ru: 'Легко-средний' },
    campaignChapter: 'xor',
    lessons: [
      {
        id: 'c3l1',
        courseId: 'c3',
        num: 1,
        title: { uz: 'NAND va NOR — teskari juftlik', ru: 'NAND и NOR — обратная пара' },
        sub: { uz: 'AND + NOT = NAND, OR + NOT = NOR. Bitta chip ichida ikki amal!', ru: 'AND + NOT = NAND, OR + NOT = NOR. Два действия в одном чипе!' },
        minutes: 3,
        steps: [
          {
            kind: 'learn',
            id: 'c3l1_l1',
            title: { uz: 'NAND — AND ning teskarisi', ru: 'NAND — противоположность AND' },
            body: {
              uz: 'NAND = NOT(AND). Chiqishdagi kichik doiracha «teskari qil» degani. Faqat 11 da 0 beradi, qolgan hammasida 1!',
              ru: 'NAND = NOT(AND). Кружок на выходе означает «инвертируй». Выдаёт 0 только при 11, в остальных случаях 1!',
            },
            analogy: {
              uz: 'Xavfsizlik tugmasi: ikkala datchik ham xavfli (1,1) bo‘lganda tizimni o‘chiradi (0).',
              ru: 'Кнопка защиты: отключает питание (0), только если оба датчика показывают перегрузку (1,1).',
            },
            toy: 'NAND',
            takeaway: {
              uz: 'NAND: 1110  ·  NOR = NOT(OR): 1000.',
              ru: 'NAND: 1110  ·  NOR = NOT(OR): 1000.',
            },
          },
          {
            kind: 'explore',
            id: 'c3l1_e1',
            title: { uz: 'NAND ning barcha 4 holati', ru: 'Все 4 состояния NAND' },
            prompt: {
              uz: 'Qachon NAND 0 chiqarishini topish uchun barcha 4 juftlikni sinang.',
              ru: 'Проверьте все 4 пары, чтобы увидеть единственный случай с выходом 0.',
            },
            spec: { inputs: ['A', 'B'], outputs: ['Q'], gates: ['NAND'] },
            circuit: {
              gates: [{ id: 'g1', type: 'NAND', x: 260, y: 120 }],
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
            id: 'c3l1_p1',
            title: { uz: 'NAND(1, 1) nechaga teng?', ru: 'Чему равно NAND(1, 1)?' },
            prompt: {
              uz: 'AND(1,1) = 1. Endi uni teskari qilsak…?',
              ru: 'AND(1,1) = 1. А если перевернуть результат…?',
            },
            visual: { kind: 'gate2', gate: 'NAND', a: 1, b: 1 },
            options: ['0', '1'],
            answer: 0,
            explain: {
              uz: 'To‘g‘ri! NAND(1,1) = NOT(1) = 0.',
              ru: 'Верно! NAND(1,1) = NOT(1) = 0.',
            },
            wrongHint: {
              uz: 'NAND — bu AND dan keyin NOT degani.',
              ru: 'NAND означает AND, а затем NOT.',
            },
          },
          {
            kind: 'predict',
            id: 'c3l1_p2',
            title: { uz: 'NOR(0, 0) nechaga teng?', ru: 'Чему равно NOR(0, 0)?' },
            prompt: {
              uz: 'NOR = NOT(OR). Ikkala kirish 0 bo‘lsa chiqish nima?',
              ru: 'NOR = NOT(OR). Что будет на выходе при двух нулях?',
            },
            visual: { kind: 'gate2', gate: 'NOR', a: 0, b: 0 },
            options: ['0', '1'],
            answer: 1,
            explain: {
              uz: 'Barakalla! OR(0,0) = 0, uning teskarisi — 1.',
              ru: 'Молодец! OR(0,0) = 0, а его инверсия — 1.',
            },
            wrongHint: {
              uz: 'Avval OR(0,0) ni toping, so‘ng teskarisini oling.',
              ru: 'Сначала найдите OR(0,0), затем переверните бит.',
            },
          },
          {
            kind: 'build',
            id: 'c3l1_b1',
            title: { uz: 'AND + NOT dan NAND yasang', ru: 'Сделайте NAND из AND + NOT' },
            task: {
              uz: 'AND va NOT ni ketma-ket ulab, NAND jadvalini (1110) oling.',
              ru: 'Соедините AND и NOT подряд, чтобы получить таблицу NAND (1110).',
            },
            hint: {
              uz: 'A, B → AND → NOT → Q.',
              ru: 'A, B → AND → NOT → Q.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['AND', 'NOT'],
            goal: 2,
            target: { Q: '1110' },
            solution: {
              gates: [
                { id: 'g1', type: 'AND', x: 200, y: 120 },
                { id: 'g2', type: 'NOT', x: 350, y: 120 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'g2:0' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c3l1_b2',
            title: { uz: 'OR + NOT dan NOR yasang', ru: 'Сделайте NOR из OR + NOT' },
            task: {
              uz: 'OR va NOT ni ketma-ket ulab, NOR jadvalini (1000) oling.',
              ru: 'Соедините OR и NOT подряд, чтобы получить таблицу NOR (1000).',
            },
            hint: {
              uz: 'A, B → OR → NOT → Q.',
              ru: 'A, B → OR → NOT → Q.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['OR', 'NOT'],
            goal: 2,
            target: { Q: '1000' },
            solution: {
              gates: [
                { id: 'g1', type: 'OR', x: 200, y: 120 },
                { id: 'g2', type: 'NOT', x: 350, y: 120 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'g2:0' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
        ],
      },
      {
        id: 'c3l2',
        courseId: 'c3',
        num: 2,
        title: { uz: 'De Morgan siri', ru: 'Закон де Моргана' },
        sub: { uz: 'NOT ni ichkariga kiritsak, AND ↔ OR o‘zgaradi!', ru: 'Заносим NOT внутрь — AND и OR меняются местами!' },
        minutes: 3,
        steps: [
          {
            kind: 'learn',
            id: 'c3l2_l1',
            title: { uz: 'Sehrli tenglik: De Morgan', ru: 'Волшебное равенство де Моргана' },
            body: {
              uz: '«Ikkisi ham o‘chiq» (¬A ∧ ¬B) va «hech qaysisi yoniq emas» (¬(A ∨ B)) — aynan bir xil! AND va OR o‘zaro bog‘langan.',
              ru: '«Оба выключены» (¬A ∧ ¬B) и «ни один не включён» (¬(A ∨ B)) — это одно и то же! AND и OR связаны напрямую.',
            },
            analogy: {
              uz: '«Yomg‘ir yog‘mayapti VA shamol yo‘q» = «Na yomg‘ir, na shamol bor».',
              ru: '«Нет дождя И нет ветра» = «Неправда, что есть дождь ИЛИ ветер».',
            },
            toy: 'DEMORGAN',
            takeaway: {
              uz: '¬(A ∨ B) = ¬A ∧ ¬B   va   ¬(A ∧ B) = ¬A ∨ ¬B.',
              ru: '¬(A ∨ B) = ¬A ∧ ¬B   и   ¬(A ∧ B) = ¬A ∨ ¬B.',
            },
          },
          {
            kind: 'explore',
            id: 'c3l2_e1',
            title: { uz: '¬A ∧ ¬B = NOR ekanini ko‘ring', ru: 'Убедитесь, что ¬A ∧ ¬B = NOR' },
            prompt: {
              uz: 'Barcha 4 holatni sinab, natija NOR (1000) bilan bir xilligini tasdiqlang.',
              ru: 'Проверьте все 4 пары и убедитесь, что результат совпадает с NOR (1000).',
            },
            spec: { inputs: ['A', 'B'], outputs: ['Q'], gates: ['NOT', 'AND'] },
            circuit: {
              gates: [
                { id: 'g1', type: 'NOT', x: 180, y: 80 },
                { id: 'g2', type: 'NOT', x: 180, y: 200 },
                { id: 'g3', type: 'AND', x: 340, y: 140 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g2:0' },
                { from: 'g1', to: 'g3:0' },
                { from: 'g2', to: 'g3:1' },
                { from: 'g3', to: 'out:Q' },
              ],
            },
            targets: [0, 1, 2, 3],
          },
          {
            kind: 'predict',
            id: 'c3l2_p1',
            title: { uz: '¬A ∧ ¬B (A=0, B=0)', ru: '¬A ∧ ¬B при A=0, B=0' },
            prompt: {
              uz: 'Ikkala kirish 0. Har biri NOT dan o‘tib AND ga kirsa natija nima?',
              ru: 'Оба входа 0. Каждый проходит NOT и идёт в AND. Какой результат?',
            },
            visual: {
              kind: 'combo',
              label: { uz: 'De Morgan: ¬A ∧ ¬B', ru: 'Де Морган: ¬A ∧ ¬B' },
              chips: [
                { name: 'NOT, NOT', inText: '0, 0' },
                { name: 'AND', inText: '?, ?' },
              ],
              outLabel: 'Q',
            },
            options: ['0', '1'],
            answer: 1,
            explain: {
              uz: 'Barakalla! NOT(0)=1, NOT(0)=1 → AND(1,1) = 1.',
              ru: 'Верно! NOT(0)=1, NOT(0)=1 → AND(1,1) = 1.',
            },
            wrongHint: {
              uz: 'Ikkita 0 teskari qilinganda ikkita 1 bo‘ladi.',
              ru: 'Два нуля после инверсии превращаются в две единицы.',
            },
          },
          {
            kind: 'build',
            id: 'c3l2_b1',
            title: { uz: '¬A ∧ ¬B ni yig‘ing', ru: 'Соберите ¬A ∧ ¬B' },
            task: {
              uz: 'OR va NOR ishlatmasdan, faqat NOT va AND bilan NOR (1000) oling!',
              ru: 'Без OR и NOR получите таблицу NOR (1000), используя только NOT и AND!',
            },
            hint: {
              uz: 'A→NOT, B→NOT, keyin ikkisining chiqishini AND ga ulang.',
              ru: 'A→NOT, B→NOT, затем оба выхода соедините с AND.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['AND', 'NOT'],
            goal: 3,
            target: { Q: '1000' },
            solution: {
              gates: [
                { id: 'g1', type: 'NOT', x: 180, y: 80 },
                { id: 'g2', type: 'NOT', x: 180, y: 200 },
                { id: 'g3', type: 'AND', x: 340, y: 140 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g2:0' },
                { from: 'g1', to: 'g3:0' },
                { from: 'g2', to: 'g3:1' },
                { from: 'g3', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c3l2_b2',
            title: { uz: '¬A ∨ ¬B ni yig‘ing (NAND tengligi)', ru: 'Соберите ¬A ∨ ¬B (эквивалент NAND)' },
            task: {
              uz: 'Faqat NOT va OR bilan NAND jadvalini (1110) hosil qiling.',
              ru: 'Получите таблицу NAND (1110), используя только NOT и OR.',
            },
            hint: {
              uz: 'A→NOT, B→NOT, keyin ikkisini OR ga ulang.',
              ru: 'A→NOT, B→NOT, затем оба подайте в OR.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['OR', 'NOT'],
            goal: 3,
            target: { Q: '1110' },
            solution: {
              gates: [
                { id: 'g1', type: 'NOT', x: 180, y: 80 },
                { id: 'g2', type: 'NOT', x: 180, y: 200 },
                { id: 'g3', type: 'OR', x: 340, y: 140 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g2:0' },
                { from: 'g1', to: 'g3:0' },
                { from: 'g2', to: 'g3:1' },
                { from: 'g3', to: 'out:Q' },
              ],
            },
          },
        ],
      },
      {
        id: 'c3l3',
        courseId: 'c3',
        num: 3,
        title: { uz: 'XOR — «har xil bo‘lsa 1»', ru: 'XOR — «1, если разные»' },
        sub: { uz: 'Kompyuterda qo‘shish va zina chiroqlarining yuragi!', ru: 'Сердце сложения в процессоре и проходных выключателей!' },
        minutes: 3,
        steps: [
          {
            kind: 'learn',
            id: 'c3l3_l1',
            title: { uz: 'XOR: farqli bo‘lsa yonadi!', ru: 'XOR: горит, когда входы разные!' },
            body: {
              uz: 'XOR (Istisno YOKI): A va B har xil bo‘lsa (01 yoki 10) — 1. Bir xil bo‘lsa (00 yoki 11) — 0!',
              ru: 'XOR (Исключающее ИЛИ): если A и B разные (01 или 10) — 1. Если одинаковые (00 или 11) — 0!',
            },
            analogy: {
              uz: 'Zina chirog‘i: pastdagi yoki yuqoridagi kalitning birini bossangiz chiroq holati o‘zgaradi.',
              ru: 'Проходной выключатель на лестнице: переключение любого из двух меняет свет.',
            },
            toy: 'XOR',
            takeaway: {
              uz: '00→0, 01→1, 10→1, 11→0  (belgisi: A ⊕ B).',
              ru: '00→0, 01→1, 10→1, 11→0  (обозначение: A ⊕ B).',
            },
          },
          {
            kind: 'explore',
            id: 'c3l3_e1',
            title: { uz: 'XOR ni sinab ko‘ring', ru: 'Исследуйте XOR' },
            prompt: {
              uz: 'Barcha 4 holatni sinang: 11 da natija 0 bo‘lishiga diqqat qiling!',
              ru: 'Проверьте все 4 пары: обратите внимание, что при 11 выход равен 0!',
            },
            spec: { inputs: ['A', 'B'], outputs: ['Q'], gates: ['XOR'] },
            circuit: {
              gates: [{ id: 'g1', type: 'XOR', x: 260, y: 120 }],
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
            id: 'c3l3_p1',
            title: { uz: 'XOR(1, 1) nechaga teng?', ru: 'Чему равно XOR(1, 1)?' },
            prompt: {
              uz: 'Ikkala kirish bir xil — 1 va 1. XOR nima chiqaradi?',
              ru: 'Оба входа одинаковые — 1 и 1. Что выдаст XOR?',
            },
            visual: { kind: 'gate2', gate: 'XOR', a: 1, b: 1 },
            options: ['0', '1'],
            answer: 0,
            explain: {
              uz: 'Ajoyib! OR dan farqli ravishda XOR bir xil kirishlarda (1,1) 0 beradi.',
              ru: 'Отлично! В отличие от OR, XOR при одинаковых входах (1,1) даёт 0.',
            },
            wrongHint: {
              uz: 'Eslang: XOR faqat kirishlar HAR XIL bo‘lganda 1 beradi.',
              ru: 'Помните: XOR выдаёт 1, только когда входы РАЗНЫЕ.',
            },
          },
          {
            kind: 'predict',
            id: 'c3l3_p2',
            title: { uz: 'Sirli elementni toping', ru: 'Угадайте элемент' },
            prompt: {
              uz: 'Qaysi element 01 va 10 da 1, qolganlarida 0 beradi?',
              ru: 'Какой элемент даёт 1 на 01 и 10, а на остальных 0?',
            },
            visual: {
              kind: 'mystery',
              inputs: [2],
              rows: [
                { ins: [0, 0], out: 0 },
                { ins: [0, 1], out: 1 },
                { ins: [1, 0], out: 1 },
                { ins: [1, 1], out: 0 },
              ],
            },
            options: ['OR', 'XOR', 'NAND'],
            answer: 1,
            explain: {
              uz: 'To‘g‘ri! Bu aynan XOR.',
              ru: 'Верно! Это именно XOR.',
            },
            wrongHint: {
              uz: '11 da chiqish 0, 00 da ham 0.',
              ru: 'И при 00, и при 11 на выходе 0.',
            },
          },
          {
            kind: 'build',
            id: 'c3l3_b1',
            title: { uz: 'XOR ulash', ru: 'Подключите XOR' },
            task: {
              uz: 'Palitradan XOR qo‘ying va Q = A ⊕ B sxemasini yig‘ing.',
              ru: 'Поставьте XOR из палитры и соберите Q = A ⊕ B.',
            },
            hint: {
              uz: 'A, B → XOR → Q.',
              ru: 'A, B → XOR → Q.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['XOR'],
            goal: 1,
            target: { Q: '0110' },
            solution: {
              gates: [{ id: 'g1', type: 'XOR', x: 260, y: 120 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c3l3_b2',
            title: { uz: 'Toq sanoq (3-kirishli XOR)', ru: 'Проверка нечётности (3-входовый XOR)' },
            task: {
              uz: 'Q = A ⊕ B ⊕ C — 1 lar soni toq (1 yoki 3 ta) bo‘lganda Q = 1 bo‘lsin.',
              ru: 'Q = A ⊕ B ⊕ C — выход 1, если единиц нечётное число (1 или 3).',
            },
            hint: {
              uz: '2 ta XOR ni ketma-ket ulang: XOR1(A, B) → XOR2(XOR1, C) → Q.',
              ru: 'Соедините два XOR подряд: XOR1(A, B) → XOR2(XOR1, C) → Q.',
            },
            inputs: ['A', 'B', 'C'],
            outputs: ['Q'],
            gates: ['XOR'],
            goal: 2,
            target: { Q: '01101001' },
            solution: {
              gates: [
                { id: 'g1', type: 'XOR', x: 200, y: 100 },
                { id: 'g2', type: 'XOR', x: 350, y: 150 },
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
        id: 'c3l4',
        courseId: 'c3',
        num: 4,
        title: { uz: 'XNOR — «tengmi?» tekshirgich', ru: 'XNOR — проверка равенства' },
        sub: { uz: 'Ikkala bit bir xil bo‘lsa 1 beradi — taqqoslashning asosi!', ru: 'Выдаёт 1, если оба бита равны — основа сравнения!' },
        minutes: 3,
        campaignLevel: 'x1',
        steps: [
          {
            kind: 'learn',
            id: 'c3l4_l1',
            title: { uz: 'XNOR: A = B bo‘lsa yonadi', ru: 'XNOR: горит, когда A = B' },
            body: {
              uz: 'XNOR = NOT(XOR). A va B ikkalasi ham 0 yoki ikkalasi ham 1 bo‘lsa — Q = 1!',
              ru: 'XNOR = NOT(XOR). Если A и B оба 0 или оба 1 — на выходе 1!',
            },
            analogy: {
              uz: 'Parol tekshirgich: kiritilgan bit saqlangan bit bilan bir xil bo‘lsa yashil chiroq yonadi.',
              ru: 'Проверка пароля: если введённый бит совпадает с эталоном — горит зелёный.',
            },
            toy: 'XNOR',
            takeaway: {
              uz: '00→1, 01→0, 10→0, 11→1  (tenglik detektori).',
              ru: '00→1, 01→0, 10→0, 11→1  (детектор равенства).',
            },
          },
          {
            kind: 'explore',
            id: 'c3l4_e1',
            title: { uz: 'XNOR ni kashf qiling', ru: 'Исследуйте XNOR' },
            prompt: {
              uz: 'Qachon Q = 1 bo‘lishini ko‘rish uchun barcha 4 holatni sinang.',
              ru: 'Проверьте все 4 пары и найдите, когда Q = 1.',
            },
            spec: { inputs: ['A', 'B'], outputs: ['Q'], gates: ['XNOR'] },
            circuit: {
              gates: [{ id: 'g1', type: 'XNOR', x: 260, y: 120 }],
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
            id: 'c3l4_p1',
            title: { uz: 'XNOR(0, 0) nechaga teng?', ru: 'Чему равно XNOR(0, 0)?' },
            prompt: {
              uz: 'A=0 va B=0 — ular bir-biriga teng!',
              ru: 'A=0 и B=0 — они равны друг другу!',
            },
            visual: { kind: 'gate2', gate: 'XNOR', a: 0, b: 0 },
            options: ['0', '1'],
            answer: 1,
            explain: {
              uz: 'To‘g‘ri! 0 = 0 bo‘lgani uchun XNOR 1 chiqaradi.',
              ru: 'Верно! Так как 0 = 0, XNOR выдаёт 1.',
            },
            wrongHint: {
              uz: 'XNOR kirishlar bir xil bo‘lganda 1 beradi.',
              ru: 'XNOR выдаёт 1, когда входы одинаковые.',
            },
          },
          {
            kind: 'build',
            id: 'c3l4_b1',
            title: { uz: 'XOR + NOT = XNOR', ru: 'XOR + NOT = XNOR' },
            task: {
              uz: 'XOR va NOT yordamida XNOR jadvalini (1001) yig‘ing.',
              ru: 'Соберите таблицу XNOR (1001) из XOR и NOT.',
            },
            hint: {
              uz: 'A, B → XOR → NOT → Q.',
              ru: 'A, B → XOR → NOT → Q.',
            },
            inputs: ['A', 'B'],
            outputs: ['Q'],
            gates: ['XOR', 'NOT'],
            goal: 2,
            target: { Q: '1001' },
            solution: {
              gates: [
                { id: 'g1', type: 'XOR', x: 200, y: 120 },
                { id: 'g2', type: 'NOT', x: 350, y: 120 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'g2:0' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c3l4_b2',
            title: { uz: 'Yoqiladigan tenglik tekshirgich', ru: 'Управляемая проверка равенства' },
            task: {
              uz: 'E=1 bo‘lganda va A=B bo‘lganda Q=1 chiqsin (E=0 bo‘lsa har doim 0).',
              ru: 'Пусть Q=1 только когда E=1 и при этом A=B (при E=0 всегда 0).',
            },
            hint: {
              uz: 'XNOR(A, B) natijasini E bilan AND ga ulang.',
              ru: 'Соедините выход XNOR(A, B) с входом E через AND.',
            },
            inputs: ['A', 'B', 'E'],
            outputs: ['Q'],
            gates: ['XNOR', 'AND'],
            goal: 2,
            target: { Q: '01000001' },
            solution: {
              gates: [
                { id: 'g1', type: 'XNOR', x: 200, y: 100 },
                { id: 'g2', type: 'AND', x: 350, y: 150 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'g2:0' },
                { from: 'in:E', to: 'g2:1' },
                { from: 'g2', to: 'out:Q' },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'c4',
    num: 4,
    title: { uz: 'Haqiqiy kompyuter qurilmalari', ru: 'Реальные узлы компьютера' },
    sub: {
      uz: 'O‘rgangan elementlardan haqiqiy yarim summator, multipleksor, dekoder va ko‘pchilik ovozi!',
      ru: 'Собираем из простых элементов полусумматор, мультиплексор, декодер и мажоритарный узел!',
    },
    levelTag: { uz: 'Amaliy', ru: 'Практика' },
    campaignChapter: 'circuits',
    lessons: [
      {
        id: 'c4l1',
        courseId: 'c4',
        num: 1,
        title: { uz: 'Yarim summator (ikkilik qo‘shish)', ru: 'Полусумматор (двоичное сложение)' },
        sub: { uz: 'Kompyuter 1 + 1 ni qanday qo‘shadi? Atigi 2 ta element bilan!', ru: 'Как компьютер складывает 1 + 1? Всего 2 элемента!' },
        minutes: 3,
        steps: [
          {
            kind: 'learn',
            id: 'c4l1_l1',
            title: { uz: 'Ikkilikda 1 + 1 = 10₂', ru: 'В двоичной системе 1 + 1 = 10₂' },
            body: {
              uz: 'Ikki bitni qo‘shganda 2 ta chiqish kerak: S (yig‘indi biti) = A ⊕ B va C (keyingi xonaga ko‘chirish) = A ∧ B.',
              ru: 'При сложении двух бит нужны 2 выхода: S (сумма) = A ⊕ B и C (перенос в следующий разряд) = A ∧ B.',
            },
            analogy: {
              uz: 'Oddiy qo‘shishdagi «9 + 1 = 10: 0 yozamiz, 1 dilda» qoidasining aynan o‘zi!',
              ru: 'То же правило, что и «9 + 1 = 10: 0 пишем, 1 в уме»!',
            },
            toy: 'HA',
            takeaway: {
              uz: 'S = A XOR B (yig‘indi)  ·  C = A AND B (ko‘chirish).',
              ru: 'S = A XOR B (сумма)  ·  C = A AND B (перенос).',
            },
          },
          {
            kind: 'explore',
            id: 'c4l1_e1',
            title: { uz: 'Haqiqiy Yarim summatorda qo‘shib ko‘ring', ru: 'Сложите числа на полусумматоре' },
            prompt: {
              uz: 'Barcha 4 juftlikni (0+0, 0+1, 1+0, 1+1) sinab, S va C chiroqlarini kuzating.',
              ru: 'Проверьте все 4 суммы (0+0, 0+1, 1+0, 1+1) и следите за лампами S и C.',
            },
            spec: { inputs: ['A', 'B'], outputs: ['S', 'C'], gates: ['XOR', 'AND'] },
            circuit: {
              gates: [
                { id: 'g1', type: 'XOR', x: 260, y: 80 },
                { id: 'g2', type: 'AND', x: 260, y: 200 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'out:S' },
                { from: 'in:A', to: 'g2:0' },
                { from: 'in:B', to: 'g2:1' },
                { from: 'g2', to: 'out:C' },
              ],
            },
            targets: [0, 1, 2, 3],
          },
          {
            kind: 'predict',
            id: 'c4l1_p1',
            title: { uz: '1 + 1 nechaga teng?', ru: 'Чему равно 1 + 1?' },
            prompt: {
              uz: 'A=1 va B=1 qo‘shilsa, yig‘indi (S) va ko‘chirish (C) nima bo‘ladi?',
              ru: 'При сложении A=1 и B=1 чему равны сумма (S) и перенос (C)?',
            },
            visual: {
              kind: 'combo',
              label: { uz: 'Yarim summator: 1 + 1', ru: 'Полусумматор: 1 + 1' },
              chips: [
                { name: 'XOR', inText: '1, 1' },
                { name: 'AND', inText: '1, 1' },
              ],
              outLabel: 'S, C',
            },
            options: ['S=1, C=0', 'S=0, C=1', 'S=1, C=1'],
            answer: 1,
            explain: {
              uz: 'Ajoyib! 1+1 = 2, ikkilikda bu 10₂: C=1 (o‘ngda 0), S=0!',
              ru: 'Отлично! 1+1 = 2, в двоичном виде 10₂: C=1, S=0!',
            },
            wrongHint: {
              uz: 'XOR(1,1)=0 (bu S), AND(1,1)=1 (bu C).',
              ru: 'XOR(1,1)=0 (это S), AND(1,1)=1 (это C).',
            },
          },
          {
            kind: 'build',
            id: 'c4l1_b1',
            title: { uz: 'Yarim summatorda C ni qo‘shing', ru: 'Добавьте перенос C' },
            task: {
              uz: 'Yig‘indi S = A ⊕ B tayyor! Endi AND qo‘yib ko‘chirish C = A ∧ B ni ulang.',
              ru: 'Сумма S = A ⊕ B уже готова! Добавьте AND для переноса C = A ∧ B.',
            },
            hint: {
              uz: 'AND qo‘ying va A, B dan ikkinchi simlarni unga tortib, chiqishni C ga ulang.',
              ru: 'Поставьте AND, проведите вторые провода от A и B, а выход соедините с C.',
            },
            inputs: ['A', 'B'],
            outputs: ['S', 'C'],
            gates: ['XOR', 'AND'],
            goal: 2,
            target: { S: '0110', C: '0001' },
            starter: {
              gates: [{ id: 'g1', type: 'XOR', x: 260, y: 80 }],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'out:S' },
              ],
            },
            starterLabel: { uz: 'Yarim tayyor: S ulangan, C ni qo‘shing', ru: 'Половина готова: добавьте C' },
            solution: {
              gates: [
                { id: 'g1', type: 'XOR', x: 260, y: 80 },
                { id: 'g2', type: 'AND', x: 260, y: 200 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'out:S' },
                { from: 'in:A', to: 'g2:0' },
                { from: 'in:B', to: 'g2:1' },
                { from: 'g2', to: 'out:C' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c4l1_b2',
            title: { uz: 'Yarim summatorda 0 dan yig‘ish', ru: 'Полусумматор с нуля' },
            task: {
              uz: 'Endi o‘zingiz: S = A ⊕ B va C = A ∧ B (2 element).',
              ru: 'Теперь самостоятельно: S = A ⊕ B и C = A ∧ B (2 элемента).',
            },
            hint: {
              uz: 'XOR → S, AND → C; ikkalasining ham kirishiga A va B ni ulang.',
              ru: 'XOR → S, AND → C; на оба подайте входы A и B.',
            },
            inputs: ['A', 'B'],
            outputs: ['S', 'C'],
            gates: ['XOR', 'AND'],
            goal: 2,
            target: { S: '0110', C: '0001' },
            solution: {
              gates: [
                { id: 'g1', type: 'XOR', x: 260, y: 80 },
                { id: 'g2', type: 'AND', x: 260, y: 200 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'g1', to: 'out:S' },
                { from: 'in:A', to: 'g2:0' },
                { from: 'in:B', to: 'g2:1' },
                { from: 'g2', to: 'out:C' },
              ],
            },
          },
        ],
      },
      {
        id: 'c4l2',
        courseId: 'c4',
        num: 2,
        title: { uz: 'Multipleksor — signal tanlagich', ru: 'Мультиплексор — выбор сигнала' },
        sub: { uz: 'S=0 bo‘lsa A ni, S=1 bo‘lsa B ni chiqishga uzatadi!', ru: 'При S=0 пропускает A, при S=1 пропускает B!' },
        minutes: 4,
        steps: [
          {
            kind: 'learn',
            id: 'c4l2_l1',
            title: { uz: 'MUX: temir yo‘l strelkasi', ru: 'MUX: железнодорожная стрелка' },
            body: {
              uz: 'S (Select) tanlov tugmasi: S=0 bo‘lsa Q = A, S=1 bo‘lsa Q = B. Formula: (A ∧ ¬S) ∨ (B ∧ S).',
              ru: 'Кнопка S (Select) выбирает канал: при S=0 — Q = A, при S=1 — Q = B. Формула: (A ∧ ¬S) ∨ (B ∧ S).',
            },
            analogy: {
              uz: 'Televizor pulti: HDMI 1 (A) yoki HDMI 2 (B) ni tanlash.',
              ru: 'Пульт ТВ: выбор входа HDMI 1 (A) или HDMI 2 (B).',
            },
            toy: 'MUX',
            takeaway: {
              uz: 'MUX = (A ∧ ¬S) ∨ (B ∧ S).',
              ru: 'MUX = (A ∧ ¬S) ∨ (B ∧ S).',
            },
          },
          {
            kind: 'explore',
            id: 'c4l2_e1',
            title: { uz: 'MUX bilan kanal almashtiring', ru: 'Переключите каналы на MUX' },
            prompt: {
              uz: 'A, B va S kalitlarini bosing: S=0 da Q=A, S=1 da Q=B ekanini ko‘ring (4 xil holat).',
              ru: 'Нажимайте A, B и S: проверьте, что при S=0 Q=A, а при S=1 Q=B (4 состояния).',
            },
            spec: { inputs: ['A', 'B', 'S'], outputs: ['Q'], gates: ['NOT', 'AND', 'OR'] },
            circuit: {
              gates: [
                { id: 'g1', type: 'NOT', x: 170, y: 120 },
                { id: 'g2', type: 'AND', x: 290, y: 70 },
                { id: 'g3', type: 'AND', x: 290, y: 190 },
                { id: 'g4', type: 'OR', x: 420, y: 130 },
              ],
              wires: [
                { from: 'in:S', to: 'g1:0' },
                { from: 'in:A', to: 'g2:0' },
                { from: 'g1', to: 'g2:1' },
                { from: 'in:B', to: 'g3:0' },
                { from: 'in:S', to: 'g3:1' },
                { from: 'g2', to: 'g4:0' },
                { from: 'g3', to: 'g4:1' },
                { from: 'g4', to: 'out:Q' },
              ],
            },
            targets: [1, 3, 4, 5],
          },
          {
            kind: 'predict',
            id: 'c4l2_p1',
            title: { uz: 'MUX(A=1, B=0, S=1)', ru: 'MUX(A=1, B=0, S=1)' },
            prompt: {
              uz: 'S=1 tanlandi. A=1, B=0. Chiqish Q nechaga teng?',
              ru: 'Выбран канал S=1. A=1, B=0. Чему равно Q?',
            },
            visual: {
              kind: 'combo',
              label: { uz: '2-to-1 MUX (S=1 → B)', ru: '2-to-1 MUX (S=1 → B)' },
              chips: [
                { name: 'MUX', inText: 'A=1, B=0' },
                { name: 'SELECT', inText: 'S=1' },
              ],
              outLabel: 'Q',
            },
            options: ['0', '1'],
            answer: 0,
            explain: {
              uz: 'To‘g‘ri! S=1 bo‘lganda MUX B kanalini tanlaydi, B esa 0.',
              ru: 'Верно! При S=1 мультиплексор выбирает B, а B=0.',
            },
            wrongHint: {
              uz: 'Eslang: S=1 da A emas, B chiqishga o‘tadi.',
              ru: 'Помните: при S=1 на выход проходит B, а не A.',
            },
          },
          {
            kind: 'build',
            id: 'c4l2_b1',
            title: { uz: 'MUX ni tugating', ru: 'Завершите сборку MUX' },
            task: {
              uz: 'A ∧ ¬S shoxobchasi tayyor! Endi AND(B, S) va OR qo‘shib Q ga ulang.',
              ru: 'Ветка A ∧ ¬S уже готова! Добавьте AND(B, S) и объедините через OR в Q.',
            },
            hint: {
              uz: 'AND2 ga B va S ni ulang, so‘ng OR ga AND1 va AND2 chiqishlarini ulang.',
              ru: 'На второй AND подайте B и S, затем соедините оба AND в OR → Q.',
            },
            inputs: ['A', 'B', 'S'],
            outputs: ['Q'],
            gates: ['NOT', 'AND', 'OR'],
            goal: 4,
            target: { Q: '00011011' },
            starter: {
              gates: [
                { id: 'g1', type: 'NOT', x: 170, y: 120 },
                { id: 'g2', type: 'AND', x: 290, y: 70 },
              ],
              wires: [
                { from: 'in:S', to: 'g1:0' },
                { from: 'in:A', to: 'g2:0' },
                { from: 'g1', to: 'g2:1' },
              ],
            },
            starterLabel: { uz: 'Yarim tayyor: A ∧ ¬S ulangan', ru: 'Половина готова: A ∧ ¬S подключён' },
            solution: {
              gates: [
                { id: 'g1', type: 'NOT', x: 170, y: 120 },
                { id: 'g2', type: 'AND', x: 290, y: 70 },
                { id: 'g3', type: 'AND', x: 290, y: 190 },
                { id: 'g4', type: 'OR', x: 420, y: 130 },
              ],
              wires: [
                { from: 'in:S', to: 'g1:0' },
                { from: 'in:A', to: 'g2:0' },
                { from: 'g1', to: 'g2:1' },
                { from: 'in:B', to: 'g3:0' },
                { from: 'in:S', to: 'g3:1' },
                { from: 'g2', to: 'g4:0' },
                { from: 'g3', to: 'g4:1' },
                { from: 'g4', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c4l2_b2',
            title: { uz: 'MUX ni 0 dan yig‘ing', ru: 'Соберите MUX с нуля' },
            task: {
              uz: 'To‘liq 2-to-1 multipleksor: S=0 → A, S=1 → B (4 element).',
              ru: 'Полный мультиплексор 2-to-1: S=0 → A, S=1 → B (4 элемента).',
            },
            hint: {
              uz: 'NOT(S), AND(A, ¬S), AND(B, S) va OR → Q.',
              ru: 'NOT(S), AND(A, ¬S), AND(B, S) и OR → Q.',
            },
            inputs: ['A', 'B', 'S'],
            outputs: ['Q'],
            gates: ['NOT', 'AND', 'OR'],
            goal: 4,
            target: { Q: '00011011' },
            solution: {
              gates: [
                { id: 'g1', type: 'NOT', x: 170, y: 120 },
                { id: 'g2', type: 'AND', x: 290, y: 70 },
                { id: 'g3', type: 'AND', x: 290, y: 190 },
                { id: 'g4', type: 'OR', x: 420, y: 130 },
              ],
              wires: [
                { from: 'in:S', to: 'g1:0' },
                { from: 'in:A', to: 'g2:0' },
                { from: 'g1', to: 'g2:1' },
                { from: 'in:B', to: 'g3:0' },
                { from: 'in:S', to: 'g3:1' },
                { from: 'g2', to: 'g4:0' },
                { from: 'g3', to: 'g4:1' },
                { from: 'g4', to: 'out:Q' },
              ],
            },
          },
        ],
      },
      {
        id: 'c4l3',
        courseId: 'c4',
        num: 3,
        title: { uz: 'Dekoder va signal yo‘naltirgich', ru: 'Декодер и демультиплексор' },
        sub: { uz: 'Bitta signalni S ga qarab Y0 yoki Y1 yo‘liga yuboramiz.', ru: 'Направляем сигнал по линии Y0 или Y1 в зависимости от S.' },
        minutes: 3,
        steps: [
          {
            kind: 'learn',
            id: 'c4l3_l1',
            title: { uz: 'Dekoder: manzilga qarab yoqadi', ru: 'Декодер: включает нужный адрес' },
            body: {
              uz: '1-bitli dekoderda S=0 bo‘lsa Y0=1, S=1 bo‘lsa Y1=1. Bunga D ma’lumot signalini qo‘shsak, u Demux (yo‘naltirgich) bo‘ladi.',
              ru: 'В 1-битном декодере при S=0 горит Y0, при S=1 — Y1. Добавив сигнал данных D, получаем демультиплексор (распределитель).',
            },
            analogy: {
              uz: 'Pochta saralagich: xatni (D) manzilga (S) qarab 0-qutiga yoki 1-qutiga soladi.',
              ru: 'Почтовый сортировщик: кладёт письмо (D) в ячейку 0 или 1 по адресу (S).',
            },
            toy: 'DEC1',
            takeaway: {
              uz: 'Y0 = D ∧ ¬S  ·  Y1 = D ∧ S.',
              ru: 'Y0 = D ∧ ¬S  ·  Y1 = D ∧ S.',
            },
          },
          {
            kind: 'explore',
            id: 'c4l3_e1',
            title: { uz: 'Demux ni ishlatib ko‘ring', ru: 'Попробуйте демультиплексор' },
            prompt: {
              uz: 'D=1 qilib S ni o‘zgartiring va signal Y0 dan Y1 ga sakrashini kuzating.',
              ru: 'Включите D=1 и переключайте S: сигнал прыгает с Y0 на Y1.',
            },
            spec: { inputs: ['D', 'S'], outputs: ['Y0', 'Y1'], gates: ['NOT', 'AND'] },
            circuit: {
              gates: [
                { id: 'g1', type: 'NOT', x: 180, y: 120 },
                { id: 'g2', type: 'AND', x: 320, y: 70 },
                { id: 'g3', type: 'AND', x: 320, y: 190 },
              ],
              wires: [
                { from: 'in:S', to: 'g1:0' },
                { from: 'in:D', to: 'g2:0' },
                { from: 'g1', to: 'g2:1' },
                { from: 'g2', to: 'out:Y0' },
                { from: 'in:D', to: 'g3:0' },
                { from: 'in:S', to: 'g3:1' },
                { from: 'g3', to: 'out:Y1' },
              ],
            },
            targets: [0, 1, 2, 3],
          },
          {
            kind: 'predict',
            id: 'c4l3_p1',
            title: { uz: 'Demux: D=1, S=1', ru: 'Demux: D=1, S=1' },
            prompt: {
              uz: 'D=1 va manzil S=1 bo‘lsa, qaysi chiroq yonadi?',
              ru: 'Если D=1 и адрес S=1, какая лампа загорится?',
            },
            visual: {
              kind: 'combo',
              label: { uz: '1-to-2 Demux', ru: '1-to-2 Demux' },
              chips: [
                { name: 'DEMUX', inText: 'D=1' },
                { name: 'ADDR', inText: 'S=1' },
              ],
              outLabel: 'Y0, Y1',
            },
            options: ['Y0 = 1', 'Y1 = 1', { uz: 'Ikkisi 0', ru: 'Оба 0' }],
            answer: 1,
            explain: {
              uz: 'Barakalla! S=1 bo‘lgani uchun D signali Y1 ga boradi.',
              ru: 'Верно! При S=1 сигнал D направляется на Y1.',
            },
            wrongHint: {
              uz: 'S manzil raqamini ko‘rsatadi: 1 → Y1.',
              ru: 'S указывает номер выхода: 1 → Y1.',
            },
          },
          {
            kind: 'build',
            id: 'c4l3_b1',
            title: { uz: '1-bitli dekoder', ru: '1-битный декодер' },
            task: {
              uz: 'S=0 da Y0=1, S=1 da Y1=1 bo‘lsin (1 ta NOT).',
              ru: 'При S=0 пусть Y0=1, при S=1 пусть Y1=1 (1 элемент NOT).',
            },
            hint: {
              uz: 'S → NOT → Y0 va S → Y1 (to‘g‘ri sim).',
              ru: 'S → NOT → Y0 и S → Y1 (прямой провод).',
            },
            inputs: ['S'],
            outputs: ['Y0', 'Y1'],
            gates: ['NOT'],
            goal: 1,
            target: { Y0: '10', Y1: '01' },
            solution: {
              gates: [{ id: 'g1', type: 'NOT', x: 260, y: 80 }],
              wires: [
                { from: 'in:S', to: 'g1:0' },
                { from: 'g1', to: 'out:Y0' },
                { from: 'in:S', to: 'out:Y1' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c4l3_b2',
            title: { uz: '1-to-2 Demux yig‘ing', ru: 'Соберите Demux 1-to-2' },
            task: {
              uz: 'Y0 = D ∧ ¬S va Y1 = D ∧ S sxemasini yig‘ing (3 element).',
              ru: 'Соберите Y0 = D ∧ ¬S и Y1 = D ∧ S (3 элемента).',
            },
            hint: {
              uz: 'NOT(S) → AND1 ga D bilan (→Y0). AND2 ga D va S (→Y1).',
              ru: 'NOT(S) и D → AND1 (→Y0). D и S → AND2 (→Y1).',
            },
            inputs: ['D', 'S'],
            outputs: ['Y0', 'Y1'],
            gates: ['NOT', 'AND'],
            goal: 3,
            target: { Y0: '0010', Y1: '0001' },
            solution: {
              gates: [
                { id: 'g1', type: 'NOT', x: 180, y: 120 },
                { id: 'g2', type: 'AND', x: 320, y: 70 },
                { id: 'g3', type: 'AND', x: 320, y: 190 },
              ],
              wires: [
                { from: 'in:S', to: 'g1:0' },
                { from: 'in:D', to: 'g2:0' },
                { from: 'g1', to: 'g2:1' },
                { from: 'g2', to: 'out:Y0' },
                { from: 'in:D', to: 'g3:0' },
                { from: 'in:S', to: 'g3:1' },
                { from: 'g3', to: 'out:Y1' },
              ],
            },
          },
        ],
      },
      {
        id: 'c4l4',
        courseId: 'c4',
        num: 4,
        title: { uz: 'Taqqoslagich va ko‘pchilik ovozi', ru: 'Компаратор и голосование' },
        sub: { uz: 'Qaysi bit katta? Va 3 ta hakamning ko‘pchilik qarori!', ru: 'Какой бит больше? И решение большинства из трёх!' },
        minutes: 4,
        campaignLevel: 'c1',
        steps: [
          {
            kind: 'learn',
            id: 'c4l4_l1',
            title: { uz: '3 kishidan kamida 2 tasi «HA» desa', ru: 'Если хотя бы 2 из 3 голосуют «ЗА»' },
            body: {
              uz: 'Ko‘pchilik ovozi: (A ∧ B) ∨ (B ∧ C) ∨ (A ∧ C). Qavslarni ixchamlasak atigi 4 element: (A ∧ (B ∨ C)) ∨ (B ∧ C)!',
              ru: 'Мажоритарная схема: (A ∧ B) ∨ (B ∧ C) ∨ (A ∧ C). Компактнее всего 4 элемента: (A ∧ (B ∨ C)) ∨ (B ∧ C)!',
            },
            analogy: {
              uz: 'Kosmik kemalarda 3 ta kompyuter ishlaydi: 1 tasi adashsa, qolgan 2 tasining ovozi yutadi.',
              ru: 'В космических кораблях 3 компьютера: если один ошибся, побеждают голоса двух других.',
            },
            toy: 'MAJ',
            takeaway: {
              uz: 'Ixcham shakl: (A ∧ (B ∨ C)) ∨ (B ∧ C) — 4 element!',
              ru: 'Компактная форма: (A ∧ (B ∨ C)) ∨ (B ∧ C) — 4 элемента!',
            },
          },
          {
            kind: 'predict',
            id: 'c4l4_p1',
            title: { uz: 'Ovozlar: A=1, B=0, C=1', ru: 'Голоса: A=1, B=0, C=1' },
            prompt: {
              uz: '3 hakamdan 2 tasi 1, bittasi 0 dedi. Ko‘pchilik qarori nima?',
              ru: 'Двое из трёх судей сказали 1, один — 0. Решение большинства?',
            },
            visual: {
              kind: 'combo',
              label: { uz: 'Ko‘pchilik ovozi', ru: 'Голосование большинства' },
              chips: [
                { name: 'VOTES', inText: '1, 0, 1' },
                { name: 'MAJORITY', inText: '≥ 2' },
              ],
              outLabel: 'Q',
            },
            options: ['0', '1'],
            answer: 1,
            explain: {
              uz: 'To‘g‘ri! 2 ta ovoz — ko‘pchilik, shuning uchun Q = 1.',
              ru: 'Верно! 2 голоса — это большинство, поэтому Q = 1.',
            },
            wrongHint: {
              uz: '1 lar sonini sanang: 2 ta ≥ 2.',
              ru: 'Посчитайте единицы: 2 ≥ 2.',
            },
          },
          {
            kind: 'build',
            id: 'c4l4_b1',
            title: { uz: '1-bitli taqqoslagich', ru: '1-битный компаратор' },
            task: {
              uz: 'GT = 1 (agar A > B, ya’ni A ∧ ¬B) va LT = 1 (agar A < B, ya’ni ¬A ∧ B).',
              ru: 'GT = 1 (если A > B, т.е. A ∧ ¬B) и LT = 1 (если A < B, т.е. ¬A ∧ B).',
            },
            hint: {
              uz: 'NOT(B) va A → AND → GT. NOT(A) va B → AND → LT.',
              ru: 'NOT(B) и A → AND → GT. NOT(A) и B → AND → LT.',
            },
            inputs: ['A', 'B'],
            outputs: ['GT', 'LT'],
            gates: ['NOT', 'AND'],
            goal: 4,
            target: { GT: '0010', LT: '0100' },
            solution: {
              gates: [
                { id: 'g1', type: 'NOT', x: 180, y: 120 },
                { id: 'g2', type: 'NOT', x: 180, y: 230 },
                { id: 'g3', type: 'AND', x: 330, y: 80 },
                { id: 'g4', type: 'AND', x: 330, y: 200 },
              ],
              wires: [
                { from: 'in:B', to: 'g1:0' },
                { from: 'in:A', to: 'g3:0' },
                { from: 'g1', to: 'g3:1' },
                { from: 'g3', to: 'out:GT' },
                { from: 'in:A', to: 'g2:0' },
                { from: 'g2', to: 'g4:0' },
                { from: 'in:B', to: 'g4:1' },
                { from: 'g4', to: 'out:LT' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c4l4_b2',
            title: { uz: 'Ko‘pchilik ovozini tugating', ru: 'Завершите голосование' },
            task: {
              uz: '(A∧B) ∨ (B∧C) tayyor! Faqat (A∧C) va oxirgi OR ni qo‘shib Q ga ulang.',
              ru: 'Часть (A∧B) ∨ (B∧C) готова! Добавьте (A∧C) и финальный OR к Q.',
            },
            hint: {
              uz: 'AND(A, C) qo‘ying, uning chiqishi va mavjud OR ni yangi OR ga ulang.',
              ru: 'Добавьте AND(A, C), соедините его и первый OR через новый OR к Q.',
            },
            inputs: ['A', 'B', 'C'],
            outputs: ['Q'],
            gates: ['AND', 'OR'],
            goal: 5,
            target: { Q: '00010111' },
            starter: {
              gates: [
                { id: 'g1', type: 'AND', x: 180, y: 60 },
                { id: 'g2', type: 'AND', x: 180, y: 150 },
                { id: 'g3', type: 'OR', x: 310, y: 100 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'in:B', to: 'g2:0' },
                { from: 'in:C', to: 'g2:1' },
                { from: 'g1', to: 'g3:0' },
                { from: 'g2', to: 'g3:1' },
              ],
            },
            starterLabel: { uz: 'Yarim tayyor: (A∧B) ∨ (B∧C)', ru: 'Почти готово: (A∧B) ∨ (B∧C)' },
            solution: {
              gates: [
                { id: 'g1', type: 'AND', x: 180, y: 60 },
                { id: 'g2', type: 'AND', x: 180, y: 150 },
                { id: 'g3', type: 'OR', x: 310, y: 100 },
                { id: 'g4', type: 'AND', x: 180, y: 240 },
                { id: 'g5', type: 'OR', x: 430, y: 150 },
              ],
              wires: [
                { from: 'in:A', to: 'g1:0' },
                { from: 'in:B', to: 'g1:1' },
                { from: 'in:B', to: 'g2:0' },
                { from: 'in:C', to: 'g2:1' },
                { from: 'g1', to: 'g3:0' },
                { from: 'g2', to: 'g3:1' },
                { from: 'in:A', to: 'g4:0' },
                { from: 'in:C', to: 'g4:1' },
                { from: 'g3', to: 'g5:0' },
                { from: 'g4', to: 'g5:1' },
                { from: 'g5', to: 'out:Q' },
              ],
            },
          },
          {
            kind: 'build',
            id: 'c4l4_b3',
            title: { uz: 'Ixcham ko‘pchilik (4 element!)', ru: 'Компактное голосование (4 эл.!)' },
            task: {
              uz: 'Endi muhandischa usul: atigi 4 element bilan (A ∧ (B ∨ C)) ∨ (B ∧ C) yig‘ing!',
              ru: 'Теперь по-инженерному: всего 4 элемента — (A ∧ (B ∨ C)) ∨ (B ∧ C)!',
            },
            hint: {
              uz: 'OR1(B, C) → AND1(A, OR1). Alohida AND2(B, C). Oxiri OR2(AND1, AND2) → Q.',
              ru: 'OR1(B, C) → AND1(A, OR1). Отдельно AND2(B, C). Итог OR2(AND1, AND2) → Q.',
            },
            inputs: ['A', 'B', 'C'],
            outputs: ['Q'],
            gates: ['AND', 'OR'],
            goal: 4,
            target: { Q: '00010111' },
            solution: {
              gates: [
                { id: 'g1', type: 'OR', x: 180, y: 120 },
                { id: 'g2', type: 'AND', x: 300, y: 80 },
                { id: 'g3', type: 'AND', x: 180, y: 220 },
                { id: 'g4', type: 'OR', x: 420, y: 140 },
              ],
              wires: [
                { from: 'in:B', to: 'g1:0' },
                { from: 'in:C', to: 'g1:1' },
                { from: 'in:A', to: 'g2:0' },
                { from: 'g1', to: 'g2:1' },
                { from: 'in:B', to: 'g3:0' },
                { from: 'in:C', to: 'g3:1' },
                { from: 'g2', to: 'g4:0' },
                { from: 'g3', to: 'g4:1' },
                { from: 'g4', to: 'out:Q' },
              ],
            },
          },
        ],
      },
    ],
  },
];
