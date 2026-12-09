#!/usr/bin/env python3
"""Generate 52 brand-new en-GB-SoniaNeural (-8%) MP3 clips for Meow English Midterm Prep (10.12)."""
import asyncio
import json
import sys
from pathlib import Path
import edge_tts

OUT_DIR = Path(__file__).resolve().parent / "audio" / "midterm-prep"
OUT_DIR.mkdir(parents=True, exist_ok=True)
VOICE = "en-GB-SoniaNeural"
RATE = "-8%"

CLIPS = {
    # Reading stories + warmups
    "r-warm1": "Tom has got twelve stickers at home, but today he has only got three in his bag.",
    "r-warm2": "Mia buys a green key ring for her cousin.",
    "r1-story": (
        "My name is Max! On Wednesday our class has a collection club in the music room. "
        "I have got eighteen key rings at home, but today I bring six to school. "
        "My favourite key ring is from Scotland, and it is a present from my grandad. "
        "My friend Kate collects colourful badges, and her favourite badge is green."
    ),
    "r2-story": (
        "It is Saturday and our class has a small gift stall in the school hall. "
        "My name is Sam and I bring seven painted mugs. "
        "My best mug is from Italy, so that one stays on my desk at home. "
        "My friend Anna brings paper planes, and my little sister likes a yellow plane. "
        "Anna gives the yellow plane to my sister for free."
    ),
    "r3-boss": (
        "My name is Dan. I have got fourteen comics at home, but today I bring five in my school bag. "
        "My favourite comic is from Spain."
    ),

    # Level 2: Verbs
    "v-warm1": "My cousin has got a green helmet.",
    "v-warm2": "My sister has got a scarf.",
    "v-01": "I am in Year five at this school.",
    "v-02": "My skateboard is in the hall.",
    "v-03": "Our new badges are on the table.",
    "v-04": "Have your cousins got a blue camera?",
    "v-05": "Has your sister got a red scarf?",
    "v-06": "My uncle has got a cool collection of coins.",
    "v-07": "Tom and I have got new trainers for PE.",
    "v-08": "Has your friend got a bike? No, he hasn't.",
    "v-09": "Have the boys got their helmets? No, they haven't.",
    "v-10": "My friends are in the art room.",

    # Level 3: Forms & Plurals
    "f-warm1": "Look over there! That red bus is big.",
    "f-warm2": "One child, two children. One woman, two women.",
    "f-01": "I have got an old stamp from Greece.",
    "f-02": "Can I have a yellow ruler, please?",
    "f-03": "This badge here in my hand is for you.",
    "f-04": "Look over there! That shop sells great comics.",
    "f-05": "These postcards here on my desk are from Italy.",
    "f-06": "Look over there! Those boys play football in the park.",
    "f-07": "The shop has got five brushes on the shelf.",
    "f-08": "There are three red buses at the stop.",
    "f-09": "The two men in the park are my uncles.",
    "f-10": "Three funny mice are under the table.",

    # Level 4: Words, Nationalities & Numbers
    "w-01": "We sing songs and play instruments in music.",
    "w-02": "I use a rubber to rub out pencil mistakes.",
    "w-03": "I wear a scarf round my neck when it is cold.",
    "w-04": "I wear gloves on my hands in winter.",
    "w-05": "Leo is from France. He is French.",
    "w-06": "Emma is from the UK. She is British.",
    "w-07": "Mia is from Australia. She is Australian.",
    "w-08": "I have got forty-six stickers.",
    "w-09": "My grandad has got sixty-seven old coins.",
    "w-10": "There are fifty-eight pages.",

    # Level 5: School & Introductions Replies
    "s-01": "Hi! How do you spell your name?",
    "s-02": "I am from Italy. Where are you from?",
    "s-03": "Are you and Sam in the same class?",
    "s-04": "What is your favourite school subject?",
    "s-05": "Can your brother ride a bike?",
    "s-06": "Is your sister in Year six?",
    "s-07": "I am ten. How old are you?",
    "s-08": "Have you got a pet cat?",

    # Level 6: Souvenir Shop (Boards 1 & 2)
    "sh-11": "Hello! How can I help you?",
    "sh-12": "Which colour would you like?",
    "sh-13": "Where is this key ring from?",
    "sh-14": "How much is one key ring?",
    "sh-15": "Can I have two key rings, please?",
    "sh-21": "What would you like today?",
    "sh-22": "Would you like the red scarf or the blue one?",
    "sh-23": "Where is this scarf from?",
    "sh-24": "How much is this blue scarf?",
    "sh-25": "Can I have the scarf and this two-pound badge, please?",

    # Boss extras
    "b-01": "Pablo is from Spain. He is Spanish.",
    "b-02": "Forty-two.",
    "b-03": "How much is this teddy bear? It is six pounds.",
}

async def gen_one(key: str, text: str, force: bool, sem: asyncio.Semaphore):
    out = OUT_DIR / f"{key}.mp3"
    if out.exists() and not force:
        return key, "cached"
    async with sem:
        comm = edge_tts.Communicate(text, VOICE, rate=RATE)
        await comm.save(str(out))
    return key, "ok"

async def main():
    force_keys = set(sys.argv[1:])
    force_all = "--all" in force_keys
    sem = asyncio.Semaphore(6)
    tasks = [
        gen_one(k, t, force_all or (k in force_keys), sem)
        for k, t in CLIPS.items()
    ]
    res = await asyncio.gather(*tasks)
    manifest = OUT_DIR / "manifest.json"
    manifest.write_text(json.dumps(CLIPS, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Generated {len(res)} clips ({sum(1 for _, s in res if s == 'ok')} new) in {OUT_DIR}")

if __name__ == "__main__":
    asyncio.run(main())
