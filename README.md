# Detroit Pot Shop

A Renaissance app block for [Detroit Pot Shop](https://www.detroitpotshop.net/), Sydni Oliver’s ceramic studio. The Russell Industrial Center directory lists the studio as Pot Shop / Ceramic Studio, Building 2, unit 2-211A, and links to [linktr.ee/crpots](https://linktr.ee/crpots).

Words, the portrait, gallery photographs, the S monogram, and the name lockup come from that public site. The phone number is the one printed on the résumé PDF linked from the about page.

The Russell Industrial Center block members footer is loaded from the public registry:

`GET https://registry.builddetroit.xyz/api/registry/blocks/russell-industrial-center`

This site’s own slug is `pot-shop`. The footer drops that slug and any member whose site host matches this page.

```bash
yarn
yarn dev
```
