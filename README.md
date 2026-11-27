# Clicker, webbprojekt

Du har fått i uppdrag att designa och skapa ett clicker-spel från Kakmonstret AB.
Till ditt förfogande har du lite kod som en tidigare anställd lämnat efter sig, använd den.

En clicker, eller mer specifikt en cookie-clicker är ett spel, läs mer [här](https://en.wikipedia.org/wiki/Cookie_Clicker)

## Uppgift

Du ska designa och skapa ett clickerspel. Den grundläggande javascriptskoden, samt viss html finns i detta repo. Målet är inte att koda själva spelfunktionerna, men du är välkommen att ändra i koden för att passa ditt tema och upplägg.

Fokuset är att prova på javascript.
Du ska även utveckla din egen klicker-ide (design) eller bygga vidare på den som finns för att ha ett material att arbeta med.
Så börja med att planera ditt tema.

-   Vad ska spelet handla om?
-   Hur fungerar det?
    -   Valuta
    -   Syfte
-   Vilka uppgraderingar ska gå att köpa?
-   Achievement eller milstolpar?

När du har skrivit ned och bestämt detta så, skapa en logga, designa en knapp, planera spelets layout.
Skissa med Figma om du vill. Men du ska skriva ned och anteckna.

-   Färger
-   Bilder
-   Typsnitt
-   Layout
-   Animationer

## Material

Forka detta repo och arbeta i det. Det finns ganska mycket att utgå ifrån och ändra på så en stor del är att förstå koden du har fått.
Var vaksam på att javascriptkoden använder klasser och id för att välja element, så om du ändrar på dom så måste du ändra i javascriptet också.

## Dokumentering

Spara ditt planerings / skiss-material i en mapp i detta repo (dokumentation).
Länka till Figma om du använt det.
Skriv kort ned vad du arbetar med i anteckningar.md

Vi kommer att skriva post mortem när vi är klara, pm.md.

## Kravspec

-   Fungerande Clicker med eget tema och design **utifrån planering**.
-   Använder javascript.
-   Inga fel, validerande html / css.
-   Anpassade och redigerade bilder.
-   Hosting på GitHub pages.
-   Material ni får dela, undersök licenser.

## Kursmaterial

Det mesta du behöver har du gjort förut i kursen. Gå tillbaka hit när du fastnar:

-   Planera tema, färger och stil: [Designstilar och identitet](https://webbutveckling.jensa.dev/den-anslutna-webben/media-och-prestanda/designstilar-och-identitet)
-   Färger och värden på ett ställe med variabler: [CSS-egenskaper](https://webbutveckling.jensa.dev/den-anslutna-webben/media-och-prestanda/css-egenskaper)
-   Byta typsnitt: [Typsnitt och fonter](https://webbutveckling.jensa.dev/den-anslutna-webben/media-och-prestanda/typsnitt-och-fonter)
-   Spalterna i spelet: [Flexbox](https://webbutveckling.jensa.dev/granssnitt-och-komponenter/layoutmonster/flexbox) och [Sidebar-layouten](https://webbutveckling.jensa.dev/den-anslutna-webben/cv-projektet/sidebar-layouten)
-   Hover och active på knapparna: [Interaktion](https://webbutveckling.jensa.dev/granssnitt-och-komponenter/designsystem-och-juridik/interaktion)
-   Bilder, format och licenser: [Bildformat och upphovsrätt](https://webbutveckling.jensa.dev/den-anslutna-webben/media-och-prestanda/bildformat-och-upphovsratt)
-   Validera och testa med WAVE: [Semantiska landmärken](https://webbutveckling.jensa.dev/webbens-byggstenar/meningsfull-kod-och-tillganglighet/semantiska-landmarken)
-   Publicera på GitHub Pages: [Publicera på webben](https://webbutveckling.jensa.dev/den-anslutna-webben/kommunikation-och-filsystem/publicera-pa-webben)

Hur JavaScriptet i spelet hänger ihop står i [forklaring.md](forklaring.md).

## Nästa nivå: reborn

Spelet har redan en knapp för att börja om, `restartGame()` i `js/clicker.js`. En reborn är att börja om men behålla något som gör nästa runda snabbare. Det här är en utmaning, ingen färdig kod.

1. **Spara spelet.** Utan sparande börjar spelet om varje gång sidan laddas, och då försvinner allt du fått av en reborn. Spara `money` och varje uppgraderings `owned` med `localStorage.setItem` och läs tillbaka med `localStorage.getItem` när sidan laddas. Tips: `JSON.stringify` och `JSON.parse`.
2. **Räkna allt du tjänat.** Lägg till en variabel `totalEarned` som ökar vid varje klick och varje sekund, men aldrig minskar när du köper.
3. **Ge reborn-poäng.** När spelaren gör en reborn får hen poäng efter hur mycket hen tjänat, till exempel `Math.floor(Math.sqrt(totalEarned / 1000))`. Döp poängen efter ditt tema.
4. **Gör poängen värda något.** Varje poäng ger till exempel 10 % mer valuta: multiplicera inkomsten med `1 + points * 0.1` i klicket och i spelloopen.
5. **Börja om, men behåll poängen.** Skriv en `reborn()` som liknar `restartGame()` men inte nollställer poängen.

Fundera på: när ska reborn-knappen synas? Hur visar du spelaren vad hen får innan hen trycker?

## Tid och övrigt

Se classroom.

GLHF!

Tack [Malte](https://github.com/Mafrans) för lite ideér.
