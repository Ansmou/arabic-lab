# Arabic

Arabic is a set of story lessons for complete beginners aged 8 to 12. At Moon House, a crackly telephone rings every day, and children solve who is calling by learning greetings, letters, sounds and words for home and food. It is a first look that builds ideas children meet later at IGCSE.

Part of Learn with Famza: https://ansmou.github.io/learnwithfamza/

## Good to know

- It is a set of plain web pages. There is no server, no account and no tracking.
- Progress is saved only in the browser on the device (localStorage).
- It gives a first grounding in the ideas. It does not cover a full syllabus.
- It teaches everyday Modern Standard Arabic, with vowel marks and a reading help in English letters. Every word was checked against a dictionary. No Arabic teacher has read it yet.
- There are no verses, prayers or religious teaching in it.
- The Arabic letters are Noto Naskh Arabic, under the SIL Open Font License (fonts/NASKH-LICENCE.txt).
- There is no Arabic voice in the app. Home activities ask somebody who speaks Arabic to say the words.

## Run it on your own computer

From the folder above this one:

    python -m http.server 8000

Then open http://localhost:8000/arabic-lab/ in a browser.

## Build and check

The tools live in the Story Lab `tools` folder.

    node sync-engine.js --check <path to this folder>
    python build.py <path to this folder>

`build.py` stamps a new version, writes `index.html`, `manifest.webmanifest` and `sw.js`, then runs the checker.
Edit `lab.json` for the title and description. Do not edit the generated files by hand.

## Copyright

See [NOTICE.md](NOTICE.md).
