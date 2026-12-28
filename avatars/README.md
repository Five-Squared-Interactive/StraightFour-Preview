# The default avatar

`default.glb` is what a person in a shared world looks like when they have
said nothing about how they look: a rigged mannequin, 1.76 m tall, feet on
the ground at its origin, facing +Z, with two animation clips — `idle` and
`walk`. Seventeen joints, no textures, about 240 KB. Two simple eyes on
the face (#425), parented to the head bone. Three materials: the body's is
named `tint`, which is the one a person's colour goes on
(`specs/veml/profiles/client-hints.md`), so the eyes (`eye-white`,
`eye-pupil`) keep their own.

It is **generated**, not authored. `tooling/avatar/build_default_avatar.py`
builds it from nothing in Blender and exports it; the file here is that
script's output and nothing else. Regenerate it with:

```
blender --background --factory-startup --python tooling/avatar/build_default_avatar.py -- public/avatars/default.glb
```

`tests/unit/scriptEntityApiAvatar.test.ts` loads this exact file through
the shell's real glTF path and checks it still has its rig and both clips,
so a regeneration that drops either fails there first.

## Provenance and licence

Five Squared's own work, MIT like the rest of the shell. No third-party
mesh, rig or animation is used. It deliberately is *not* the export from
the earlier UMA-based avatar creator (`FiveSquaredAvatar`), whose one
export is malformed glTF — texture references with no index, and vertices
weighted to bones the exporter pruned — and which no glTF loader accepts as
it stands. The founder's direction: *"you dont need to use the same avatar,
you can make a comparable one."*

## What it is for

The shell draws a remote member with this model on their first
`state/transform`, labels it with their tag, walks the model while their
position is changing and idles it when it stops. A per-member avatar (a URL
a member brings with them) is a later slice and needs one optional field on
the roster entry in the WorldSync grammar — Tier 1 — so it is not here yet.

# The ready-made looks

Six people a visitor can choose to be seen as, from "Name and look" in
WebVerse's menu. Each is one `.glb` with everything in it, and a small
picture of it for the menu:

| File | Menu name | What it is | Model | Picture |
| --- | --- | --- | --- | --- |
| `denim-shirt.glb` | Denim shirt | denim shirt and jeans; short hair | 2,353,756 bytes | `denim-shirt.webp`, 1,570 bytes |
| `jacket.glb` | Jacket | jacket and jeans; short hair | 1,973,020 bytes | `jacket.webp`, 1,308 bytes |
| `suit.glb` | Suit | suit and tie; short hair | 2,077,060 bytes | `suit.webp`, 1,386 bytes |
| `tunic-dress.glb` | Tunic dress | tunic dress and ballet flats; hair in a bun | 2,231,172 bytes | `tunic-dress.webp`, 1,190 bytes |
| `overalls.glb` | Overalls | overalls; afro | 2,182,496 bytes | `overalls.webp`, 1,680 bytes |
| `crop-top.glb` | Crop top | crop top and leggings; ponytail | 2,068,964 bytes | `crop-top.webp`, 1,312 bytes |

A menu name says what the look wears and nothing about who the person is.

Every one has the same shape as the default figure, which is what lets a
shell treat them alike: one scene, feet on the ground at its origin, facing
+Z, one skeleton (53 joints) that every mesh is skinned to, and the clips
`idle` and `walk`. Seven materials and seven pictures, all inside the file;
nothing is fetched beside it. They are far heavier than the default figure
because they carry their clothes' pictures, and each is held under 2.5 MB.
A model is fetched only when someone wears it; the menu's pictures only
when its panel is opened.

## How they are made

Each was assembled in Five Squared's avatar builder and exported by it as a
`.glb`. The builder is not part of this package. What was set for each look
(body proportions, the part worn in each slot, the skin, hair and eye
colors) is its recipe in `tooling/avatar/ready-made-looks.json`.

The builder's export is changed in one place before it ships, by
`tooling/avatar/ready-made-looks.mjs`:

```
node tooling/avatar/ready-made-looks.mjs <folder of the builder's .glb files>
```

The builder names the outfit's material `tint`, and a shell puts a person's
color on a material of that name (`specs/veml/profiles/client-hints.md`).
Here one material is the whole outfit, so the files that ship call it
`outfit`. Only that name changes: the binary chunk is the builder's, byte
for byte. A look a visitor brings is never given a person's color, so these
are drawn as made. Used as a *world's* avatar with `tint="per-person"`,
a model with no `tint` material is colored whole, as the profile says.

The pictures are the builder's own front-lit renders of each look, 600 by
900, scaled to 96 by 144 and saved as WebP (quality 82). The menu shows
them at half that size.

`tests/unit/readyMadeLooks.test.ts` reads each shipped file, and
`tests/unit/scriptEntityApiAvatar.test.ts` loads each through the shell's
real glTF path and checks its skeleton and both clips.

## Provenance and licence

Every part is in the public domain under
[CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/).
No attribution is required. Each file names its sources all the same, in
its `asset.copyright` line and `asset.extras.credits`, and the build copies
them into `THIRD-PARTY-NOTICES.txt` from there:

- MPFB (MakeHuman for Blender) base mesh, targets, rig and weights, by The
  MakeHuman team: <https://github.com/makehumancommunity/mpfb2>
- Universal Animation Library (Standard), by Quaternius, for `idle` and
  `walk`: <https://quaternius.itch.io/universal-animation-library>
- MakeHuman system assets (clothes, hair, shoes, eyebrows), by The
  MakeHuman team:
  <https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html>
- In `tunic-dress.glb` only, each adapted: the messy bun by Umongus, the
  tunic dress by WDG (<http://www.makehumancommunity.org/node/1763>), and
  the ballet flats by MargaretToigo
  (<http://www.makehumancommunity.org/node/1734>).

The arrangement of these parts into six looks, and the pictures of them,
are Five Squared's, MIT like the rest of the shell.
