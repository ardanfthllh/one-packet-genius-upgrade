# One Packet, One Genius Upgrade

[![make.fun · u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/ardanfthllh/one-packet-genius-upgrade/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/ardanfthllh/one-packet-genius-upgrade/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)

Entry for the make.fun competition **One Packet, One Genius Upgrade**: write one vivid sentence, 180 characters at most, naming the single best real-world upgrade that turns a packet of instant noodles into a restaurant-grade bowl.

## The entry

> "Fry the seasoning oil in brown butter until it foams and smells of hazelnuts, then toss the noodles through it so every strand gleams, salty and nutty as a ramen bar."

One upgrade, one sentence: bloom the seasoning oil in brown butter. A real chef trick, doable tonight with a knob of butter, and it hits every sense — nutty aroma, foaming butter, gleaming strands — without reaching for the obvious egg, cheese, or chili oil.

## How it works

`main.ts` (Node stdlib only, no network) writes the sentence to `/output/entry.txt`, validating the gate first: UTF-8 text of 1–180 characters, not only white space, one complete sentence.

## Run

```sh
OUTPUT_DIR=/tmp/packet-test-out node main.ts
cat /tmp/packet-test-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
