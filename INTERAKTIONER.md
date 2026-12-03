# Interaktionsregler · Portfolio version 29

Det här dokumentet beskriver webbplatsens avsedda hover- och fokusbeteenden.
Reglerna finns samlade i `interactions.css`, som laddas efter `styles.css` på alla fem HTML-sidor.

| Typ av interaktion | Normal | Hover / tangentbordsfokus | Rörelse |
|---|---|---|---|
| Header: Portfolio, About, Resume | Vit text, enbart aktiv sida understruken (2 px) | Inaktiv länk får vit understrykning (2 px), aktiv understrykning blir 4 px. Vit text i båda fallen | Ingen |
| Vanliga textlänkar i innehållet | Korall med understrykning | Mörkare korall + tydligare understrykning | Eventuell uttrycklig pil till höger/vänster för textnavigering |
| Fyllda CTA-knappar på projektkort | Korall `#EFA99F`, mörk text | Korall `#DC9086`, fortsatt mörk text | Själva knappen står still, bara pilen flyttar 6 px åt höger |
| Hero: pil ned | Mörkblå cirkel med samma tunna ljusa ytterlinje som heropanelen; vit pil | Nästan vit fylld cirkel med mörkblå pil; extra gul fokusmarkering vid tangentbordsfokus | Ingen |
| Next project: pil höger | Samma cirkel som heron, vit pil och vit titel | Vit cirkel med mörkblå pil; plattans kant förblir ljus; extra fokusmarkering runt cirkeln | Ingen |

### Tillgänglighet

- Alla interaktiva element ska visa en tydlig fokusmarkering vid tangentbordsnavigation.
- För användare som föredrar reducerad rörelse stängs dekorativa transitioner och pilförflyttningar av.
- Headern byter inte textfärg vid hover; texten är alltid vit.
- Knappens text använder mörk text i båda koralltillstånden.
- Ikonerna i hero och Next project är inte separata tabbstopp: hela länken är fokuserbar. Fokusmarkeringen syns runt cirkeln (inte som en stor ram runt hela målningen).

### Test

Verifierat med Chromium-rendering av den lokala HTML/CSS-koden i 320 och 1440 px för `index.html`, `about.html`, `svenskt-vatten.html`, `grannsamverkan.html`, `lrf-samkop.html`. Dessutom testades startsidan med förstorad bastext utan horisontell overflow vid 320, 768 och 1440 px. Interaktionstesterna använde samma CSS och HTML men lokala resurser inbäddades under testen eftersom den automatiserade Chromium-miljön blockerar URL-navigation till lokala filer.

### Footer

Den tidigare dekoretiketten `Portfolio · Selected work` och dess copyright-rad är borttagna från Portfolio och About. De tillförde inget navigations- eller informationsvärde.
