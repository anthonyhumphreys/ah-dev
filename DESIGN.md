# Personal site design

The homepage is a poster you can play with. Three full-width bands read “Mezair, goblins & npm install”. Every featured project then gets its own colour, a joke and one small toy that shows the problem behind the work. The approved mockup is in `docs/mockups/homepage.html`.

## Homepage

The order is Mezair, GMprentice, Mezair Registry, iLancaster, IceHunter, AuroraWatch UK, everything else, writing, contact. University work and independent work stay clearly labelled.

- **Poster.** `Poster.tsx` picks a width on Anybody’s `wdth` axis so each word spans its band. The active band grows and stretches its word.
- **Goblin.** Roll a d20 for an unhelpful player.
- **Gate.** Packages drop onto a policy gate. Four pass and four are held.
- **Ducks.** Clear six ducks and check in before the lecture ends.
- **Radar.** A confidence slider trades false alarms against missed icebergs.
- **Aurora.** Poking the sun raises the activity and the alert level.

Label made-up data as made up. Nothing autoplays sound, and nothing moves for visitors who prefer reduced motion. Toys work by keyboard and touch, and the copy makes sense without them.

`Home.module.css` owns the homepage palette, which is the same in light and dark themes. Keep Mezair orange, goblin green, npm red, iLancaster lilac, sea navy, night violet and cardboard tied to their sections.

## Other pages

They share the ink header, paper or ink backgrounds, and Anybody at weight 900 for titles. Links are ink on paper and goblin green on ink. The theme switch and search sit in the footer.

## Type

Anybody for display, Geist for reading, Geist Mono for code. Mezair.dev uses Bricolage Grotesque; keep the two sites related but distinct.

Channel graphics use the AH monogram, a photo or episode-specific screenshot, and large type. The finished files and rendering source live in the profile repository’s `brand` directory.
