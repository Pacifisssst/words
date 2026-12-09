# Картинки для главы «Срез · 10.12» (Meow English · 5Б)

Глава **«Срез · 10.12»** (`midterm-prep`) уже работает с готовыми картинками. Если захочется перерисовать иллюстрации в Codex, этот файл содержит точные референсы, пути, описания всех 8 кадров и команду сжатия.

## Референсы (открыть первыми)

- `/Users/aleksandrevdokimov/development/words-5b-midterm-prep/eng5m2a/img/at-home/hero-tower-cat.webp`
- `/Users/aleksandrevdokimov/development/words-5b-midterm-prep/eng5m2a/img/at-home/s01-cover.webp`

## Куда сохранять

- Сохранить ВСЕ 8 PNG-файлов **ТОЛЬКО** в папку:
  `/Users/aleksandrevdokimov/development/words-5b-midterm-prep/eng5m2a/img/codex/midterm-prep/`
  (создать папку, если её ещё нет).
- **НЕ удалять, НЕ перемещать и НЕ перезаписывать** никакие другие файлы в репозитории.

## Единый стиль и строгие правила

- **Стиль:** тёплая, дружелюбная, высококачественная 3D-иллюстрация в стиле Pixar / книжной сказки для детей 10–11 лет — тот же выразительный рыжий кот-талисман Meow English, уютное тёплое освещение, чёткий силуэт на маленьком экране телефона, богатая палитра (глубокий синий, тёплый золотой, коралловый, бирюзовый).
- **Формат:** квадрат `1024x1024` PNG для каждой из 8 картинок.
- **СТРОГО БЕЗ ТЕКСТА:** никаких букв, слов, цифр, ценников, вывесок, надписей на тетрадях, облачках речи или кубках!
- Ничего страшного; чистая центральная композиция, чтобы кадр отлично читался в кружке/карточке на ширине 375 px.

## Список 8 картинок (точные имена файлов)

1. `cover-midterm.png` — `1024x1024`. The cheerful ginger cat mascot dressed as a cozy student-detective wearing a tiny scarf and holding a shining brass magnifying glass in one paw, sitting at a sunny wooden desk with an open blank notebook, colourful pencils, and a glowing golden five-pointed star floating above. Warm, inviting, crisp lighting. ZERO text, letters, or numbers.
2. `s1-reading.png` — `1024x1024`. The expressive ginger cat detective leaning forward over a bright classroom desk, examining a fan of colourful illustrated travel postcards (mountains, red London bus, Japanese cherry blossoms, snowy maple forest — purely pictorial, NO text or stamps with letters) through a round magnifying glass with an excited "aha!" expression.
3. `s2-verbs.png` — `1024x1024`. The playful ginger cat joyfully balancing two glowing magical crystal orbs on its paws in a sunlit classroom: the left warm-amber orb holds a cute tiny school backpack inside, the right sky-blue orb holds a shining star-crest badge inside. Sparkling magic dust, clean vibrant background. ZERO text or symbols.
4. `s3-forms.png` — `1024x1024`. The expressive ginger cat standing on a sunny cobblestone European street, holding one sparkling shiny key ring very close to the camera in one paw while pointing with the other paw far down the street toward two charming distant little gift shops with colourful striped awnings. Clear near-vs-far depth of field. ZERO text or signs.
5. `s4-words.png` — `1024x1024`. The cheerful ginger cat wearing a bright turquoise bicycle helmet and cute sporty trainers, smiling proudly beside a colourful tabletop spinning world globe, a zippered pencil case, and three brightly wrapped colourful souvenir boxes on a warm desk. ZERO text, country names, or numbers.
6. `s5-school.png` — `1024x1024`. Two friendly cute cartoon school cats (our ginger cat and a smiling grey-and-white tabby classmate wearing tiny backpacks) happily chatting and waving next to bright school lockers and a wooden art easel with a colourful painted landscape. Expressive friendly body language, warm hallway sunlight. ZERO text or speech bubbles.
7. `s6-shop.png` — `1024x1024`. The cute ginger cat dressed as a friendly souvenir shopkeeper wearing a neat dark-blue bow tie behind a cosy wooden British souvenir shop counter neatly displaying colourful ceramic mugs, tiny cute magnets, key rings, and cuddly plush teddy bears on warm shelves. ZERO price tags, ZERO text, ZERO numbers.
8. `s7-boss.png` — `1024x1024`. Epic heroic ginger cat wearing a fluttering tiny red superhero cape, standing triumphantly on a glowing starry indigo quiz-show stage raising a gleaming golden trophy cup while bright golden and colourful confetti rains down around it. Joyful victory energy. ZERO text or digits.

## Шаг после генерации (обязательно выполнить)

1. Убедиться, что все 8 PNG лежат в `/Users/aleksandrevdokimov/development/words-5b-midterm-prep/eng5m2a/img/codex/midterm-prep/`, без текста и цифр.
2. Сжать в WebP командой (перезапишет рабочие картинки главы):
   ```bash
   cd /Users/aleksandrevdokimov/development/words-5b-midterm-prep/eng5m2a
   for k in cover-midterm s1-reading s2-verbs s3-forms s4-words s5-school s6-shop s7-boss; do
     cwebp -q 80 -resize 720 0 "img/codex/midterm-prep/$k.png" -o "img/midterm-prep/$k.webp"
   done
   ```
3. Запустить проверку:
   ```bash
   cd /Users/aleksandrevdokimov/development/words-5b-midterm-prep/eng5m2a && node check-midterm.mjs
   ```
   PNG-мастера в `img/codex/` игнорируются `.gitignore` и в git не попадают.
