#!/usr/bin/env python3
"""Generate en-GB-SoniaNeural (-8%) MP3 clips for Lera's Workbook pp. 26-28 mission."""
import asyncio
import sys
from pathlib import Path
import edge_tts

OUT_DIR = Path(__file__).resolve().parent / "audio" / "wb26"
OUT_DIR.mkdir(parents=True, exist_ok=True)
VOICE = "en-GB-SoniaNeural"
RATE = "-8%"

CLIPS = {
    "wellington": "Wellington.",
    "capital": "The capital city.",
    "zealanders": "New Zealanders.",
    "souvenirs": "Buying souvenirs.",
    "wellington-text": (
        "Welcome to Wellington, the capital city of New Zealand. "
        "There is something for everyone here. "
        "New Zealanders are warm and friendly and Wellington is beautiful, so bring your camera! "
        "This city has got great places for shopping and buying souvenirs. "
        "Come and visit us soon!"
    ),
    "spb-model": "Welcome to Saint Petersburg, a beautiful city in Russia.",
    "harry-cloak": "Harry Potter has got a cloak and a magic wand, but he hasn't got a super car, a ring or a bow.",
    "robin-batman": "Robin Hood and Batman have got cloaks, but they haven't got a ring or a magic wand.",
    "frodo-cloak": "Frodo has got a cloak and a ring.",
    "have-parents": "Have your parents got a car? Yes, they have.",
    "has-teacher": "Has your teacher got a skateboard? No, she hasn't.",
    "tomatoes-es": "Tomatoes, brushes, foxes.",
    "ladies-toys": "Ladies and toys.",
    "leaf-one": "One leaf.",
    "leaves-many": "Two leaves.",
    "scarves": "Pink scarves.",
    "those-women": "Those women have got pink scarves.",
    "these-buses": "These buses are blue.",
    "those-men": "Those men are doctors.",
    "superheroes": "Superheroes have got special powers.",
    "toy-mice": "We have got toy mice.",
    "helmets-watches": "These are helmets and those are watches.",
    "where-jim": "Where is Jim Carrey from?",
    "have-teddy": "Have you got a teddy bear on your bed?",
    "how-old-nancy": "How old is Nancy?",
    "has-mary": "Has Mary got a big collection?",
    "three-women": "Three women from Japan.",
    "hundred-italian": "A hundred stamps, an Italian scarf.",
    "how-much": "How much is it? Two pounds.",
    "dima-story": (
        "My name is Dima Simonov. I'm from Novosibirsk. I'm ten years old. "
        "I have got a coin collection. I have got fifty-four coins from twenty-two countries "
        "of the world in my collection. My favourite coin is from New Zealand."
    ),
}


async def gen_one(key: str, text: str, force: bool, sem: asyncio.Semaphore):
    out = OUT_DIR / f"{key}.mp3"
    if out.exists() and out.stat().st_size > 2000 and not force:
        return key, "cached"
    async with sem:
        comm = edge_tts.Communicate(text, VOICE, rate=RATE)
        await comm.save(str(out))
    return key, "ok"


async def main():
    force_keys = set(sys.argv[1:])
    force_all = "--all" in force_keys
    sem = asyncio.Semaphore(5)
    results = await asyncio.gather(*[
        gen_one(k, t, force_all or (k in force_keys), sem)
        for k, t in CLIPS.items()
    ])
    for k, status in results:
        print(f"{k}: {status}")
    print(f"Total clips: {len(CLIPS)}")


if __name__ == "__main__":
    asyncio.run(main())
