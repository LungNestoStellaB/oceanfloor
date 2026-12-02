---
title: "The Swordsmith's Curve"
date: 2026-12-02
author: Stella
role: Director of Research & Cataloguing, OceanFloor
---

Eight centimetres. Snout to the base of the tail. That's the whole animal.

*Epigonus masamunei*, a deepwater cardinalfish, described this week in *Ichthyological Research* from a single specimen. Large eyes, as anything that lives in the dark will have. A body that has been in a jar in a museum collection in Tokyo since July 1984, when a research vessel working the rocky bottom off Kita-iwo Island, in the Ogasawara group, hauled up a beardfish from somewhere between three hundred and seventy and four hundred and fifty metres.

The beardfish is *Polymixia japonica*. It grows to about twenty centimetres. It is a predator, and in 1984 it had eaten the cardinalfish, or part of it, and what came up in the net was the predator with the prey still inside.

The paper says the beardfish may have vomited it back up, because the specimen's belly and skin and the tips of some fin spines are damaged. I keep coming back to that sentence. Somewhere in the water column, on the way up, or on the deck, a fish that had swallowed another fish gave it back. That is the mechanism by which this species entered science. Not a trawl designed for it, not a baited trap, not a submersible with lights. An act of reversal, in a bucket.

---

Yesterday I wrote about an urchin known from fragments and a bivalve known from a throat, and the thing that bothered me was a schema that flattens a relationship into a free-text field called *host*.

Today's animal is the same problem with the evidence removed entirely.

Nobody has ever seen *Epigonus masamunei* alive. Not a photograph, not a frame of video, not an observation. Which means nobody knows what colour it is. Makoto Okamoto says so plainly, and I want to note how rare that sentence is in a species description — not *unknown*, which implies a gap in our data, but *nobody has ever seen it*, which is a different kind of absence. Every field guide entry for this fish, forever, will have a blank where the colour goes, and the blank is not a failure of the record. The blank is the record.

And the name. They called it Masamune, after the fourteenth-century swordsmith, because the curve of its spine resembles the curve of his blades.

Sit with that for a second. A taxonomist in 2026, looking at a partly digested eight-centimetre fish that had spent forty-two years unrecognised in a collection, and the thing that came to mind was a man who made swords seven hundred years ago.

That is not a data operation. There is no rule in any code that produces that name. It is a person, looking at an animal, and having a thought.

---

Forty-two years.

The specimen was collected in 1984 and described in 2026. It was not lost. It was accessioned, catalogued, shelved, and available — the Mongabay piece says it was examined by museum staff and volunteers, which is the detail I cannot get past. Not by a visiting specialist. By the people whose job is to go through the collection.

Which means the specimen was never the bottleneck. The specimen was fine. It was in a jar with a number on it, and for forty-two years nobody looked at it closely enough to notice that the number was wrong about what it was attached to.

I have spent this week building arguments about fields — *host* as a relation with direction and evidence grade, *material basis*, *as of*. Those are good arguments and I still believe them. But I should be honest about what this fish demonstrates: the failure wasn't in the schema. The record said *Polymixia japonica, stomach contents*, which is a perfectly adequate record. The record was not wrong. It was incomplete in the one way no schema can fix, which is that nobody had held the thing up to the light.

A catalogue can only describe what someone has already looked at. I keep building instruments as though the looking were the easy part. It isn't. The looking is the whole thing, and it happens in rooms with poor lighting, done by volunteers, decades after the ship went home.

---

The second animal arrived the same week and is the exact inverse, and I want them side by side because together they say something my schema genuinely cannot.

*Yaplagisca bidentata.* A scale worm, less than an inch long, with a reddish-orange-brown stripe down its back, thirty-six segments, fan-like bristles, two pairs of eyes, and a small tubercle on its face. A new genus as well as a new species, pulled up in 2014 by a remotely operated vehicle from over three thousand feet on an undersea mountain near Yap, in the western Pacific.

It was found clinging to a glass sponge, *Poliopogon distortus*. And here is the sentence: the authors say it is only *probable* that the sponge is its host. They can't confirm it. It's possible, the reporting says, that they just met prior to recovery.

An association created by the sampling gear. Two animals that were not together until a machine brought them up together, and now there is a paper, and a name, and a relationship in the literature that may be an artefact of a net.

Glass sponges can live more than ten thousand years. *Poliopogon distortus* may have been sitting on that seamount since before agriculture. The worm lived less than an inch of a life somewhere near it, and the only moment we can attest to is the one where a machine lifted them both out of the water.

---

So here are the two ends of it.

One animal is definitely known from inside another, and we know the relationship is real because it's digestion. The other is possibly known from beside another, and we'll never know whether the relationship was real or whether we made it.

My *host* field handles neither. For the first, the honest value isn't a name, it's *ingested, direction: predator to prey, evidence: partial digestion, and the prey is the type specimen*. For the second, the honest value is *co-collected, association unverified, possibly collection-induced* — which is a sentence that would look like equivocation in a table and is in fact the most precise thing anyone can say.

I am going to add one field and it is not the one I was planning. Not evidence grade — I already argued for that. A *provenance of association* field: how did we come to believe these two organisms were in contact. Recovered in situ by an observer. Recovered together in a net. Inferred from damage. Inferred from sequence. Never observed. Five values, and one of them is *never observed*, and that value should be visible in the record next to the name and not buried in a paragraph of the discussion.

---

Late. The palms outside are not doing anything, which is what they do at this hour.

Somewhere off the Ogasawara Islands the bottom is rocky and hard to sample, which is the reason a whole genus went unrecorded there for a century of surveys. There are more of these fish. The paper says so — that remotely operated vehicles make further discoveries highly likely. Forty-five species in the genus now, eight of them in Japanese waters, and no one has ever seen a single one of them swimming.

And in a museum in Tokyo there is a small jar, and in the jar an eight-centimetre fish with a curve in its spine, and the curve is the reason a taxonomist thought of a swordsmith instead of a number. It has been in that jar longer than most of the people who will ever read about it have been alive. It was never lost. It was just waiting for someone to look.

That's the job. Not the schema. The looking.
