# Картинки для главы 3a «At home» (Meow English · 5Б)

Глава **3a · At home** уже полностью работает без них: на месте всех 5 слотов стоят готовые иллюстрации из урока 08.12 (`s01-cover.webp`, `s04-ordinals.webp`, `f02-six-floors.webp`, `f06-steps-roof.webp`, `f07-no-lift-fit.webp`). Эти 5 картинок сделают главу ещё ярче и узнаваемее в стиле Meow English.

Ниже — ОДИН готовый промпт. Вставить в Codex как есть.

```
Open the reference pictures ~/development/words-5b-at-home-3a/eng5m2a/img/at-home/s01-cover.webp and ~/development/words-5b-at-home-3a/eng5m2a/img/at-home/r04-kitchen.webp first to match the exact visual world.

Style: warm, friendly, high-craft 3D Pixar-like storybook illustration for 10-year-old children (same cute expressive ginger cat character, cozy lighting, clean readable silhouettes, rich warm red-brick and teal accents).

Save ALL 5 files ONLY into ~/development/words-5b-at-home-3a/eng5m2a/img/codex/3a/ (create this folder if needed). Do not delete, move, or overwrite any other file anywhere in the repository.

STRICT RULES:
- No text, no letters, no numbers, no digits, no labels, no signs anywhere in any image!
- Square 1024x1024 PNG for every image.
- Friendly and clear at small phone screen sizes; nothing scary.

1. hero-tower-cat.png — 1024x1024. The cheerful ginger cat mascot wearing a small cozy scarf waves happily in front of a tall, charming red-brick English water tower house with glowing warm windows and green garden bushes under a bright sky. Clean central framing.
2. ordinals-medals.png — 1024x1024. Three joyful cats standing proudly on a three-step winner podium (middle highest, left medium, right lower), wearing shiny gold, silver, and bronze ribbon medals (NO numbers on the podium or medals!), warm confetti in the air, bright clean studio background.
3. word-unusual.png — 1024x1024. A wide-eyed amazed ginger cat pointing up at one quirky, whimsical tall round brick tower house with round porthole windows standing right between two small ordinary square cottages on a sunny green street.
4. word-steps-roof.png — 1024x1024. The ginger cat happily climbing a tall winding wooden spiral staircase leading up toward an open bright rooftop terrace with fluffy clouds and a sunny countryside view.
5. word-keep-fit.png — 1024x1024. The sporty ginger cat wearing a bright sweatband and tiny trainers energetically jogging up brick stairs with a big proud smile and sparkling energy lines.
```

## После генерации

1. Проверить глазами, что пришли все 5 файлов, на них нет текста/цифр и кот выглядит единым персонажем.
2. Сжать в WebP (в папке `~/development/words-5b-at-home-3a/eng5m2a`):
   ```bash
   for k in hero-tower-cat ordinals-medals word-unusual word-steps-roof word-keep-fit; do
     cwebp -q 80 -resize 720 0 "img/codex/3a/$k.png" -o "img/at-home/$k.webp"
   done
   ```
3. В файле `at-home.js` переключить `AT_HOME_CODEX_READY` для готовых картинок с `false` на `true`.
4. Прогнать `node check-at-home.mjs` и проверить на ширине 375 px в `?test`. PNG-мастера в git не попадут (`img/codex/` в `.gitignore`).
