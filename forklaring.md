# Så är clicker.js uppbyggd

Spelets kod i `js/clicker.js` läses uppifrån och ned i fem delar:

1. **Element.** `document.querySelector` hämtar elementen från html:en.
2. **Tillstånd.** Variablerna med `let` som ändras medan spelet pågår: `money`, `moneyPerClick`, `moneyPerSecond`.
3. **Data.** Arrayerna `upgrades` och `achievements`. Varje uppgradering är ett objekt. Här byter du till ditt tema, utan att röra resten av koden.
4. **Funktioner.** `buy` köper, `renderShop` och `renderOwned` bygger butiken och listan över det du äger, `addColor` och `removeColor` lägger på och tar bort färgklasserna, `step` är spelloopen.
5. **Start.** Lyssnarna kopplas på och spelloopen startar.

## Spelloopen

`step` körs ungefär 60 gånger i sekunden med `requestAnimationFrame`. Varje varv ger den inkomst om en sekund har gått, kollar achievements och skriver ut siffrorna. Sist ber den om att köras igen.

## Priset räknas fram

Priset sparas inte, det räknas fram ur hur många du har köpt: `baseCost * 1.5 ** owned`. Därför räcker det att sätta `owned` till 0 för att börja om.

## Läs mer

- [querySelector](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector)
- [addEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)
- [let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let) och [const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)
- [Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) och [forEach](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach)
- [createElement](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement) och [appendChild](https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild)
- [classList](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList)
- [requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame)
- [setTimeout](https://developer.mozilla.org/en-US/docs/Web/API/setTimeout)
