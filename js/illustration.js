/* ==========================================================================
   ILLUSTRATION
   Ein Simultanbild: Alle Szenen der Erzählung stehen in einer Landschaft.
   Jede Figur und jeder Ort ist eine Gruppe mit eigener ID.
   Der Hintergrund reicht weit über die viewBox hinaus, damit das Bild jedes
   Seitenverhältnis füllt (der Rahmen schneidet ab).
   ========================================================================== */

const ILLU = (() => {
  const LINIE = "#5E5650";
  const HAUT = "#A9835F";
  const HAAR = "#3B3430";

  /* Eine Gliedmaße als kräftige Linie mit Kontur */
  const arm = (d, farbe, b = 13) =>
    `<path d="${d}" stroke="${LINIE}" stroke-width="${b + 4}"/><path d="${d}" stroke="${farbe}" stroke-width="${b}"/>`;

  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${HAUT}" stroke-width="2"/>`;

  /* Lichtkranz hinter einer Figur: drei übereinanderliegende Flächen */
  const kranz = (x, y, rx, ry) =>
    `<g class="kranz" stroke="none" fill="#FCE6B8">
      <ellipse cx="${x}" cy="${y}" rx="${rx * 1.3}" ry="${ry * 1.22}" opacity=".3"/>
      <ellipse cx="${x}" cy="${y}" rx="${rx * 1.14}" ry="${ry * 1.1}" opacity=".45"/>
      <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" opacity=".75"/>
    </g>`;

  /* Hebräische Frau: langes Gewand und Kopftuch. Fußpunkt bei 0,0, Höhe 190 */
  const hebraeerin = (gewand, tuch, arme = "") => `
    <path d="M-19-148C-33-118-33-60-42-3Q0 6 42-3C35-60 33-118 19-148Z" fill="${gewand}"/>
    <path d="M-12-88C-15-60-17-34-20-10M10-84C13-58 17-34 21-12" stroke-width="1.6" opacity=".55"/>
    <path d="M-24-92Q0-84 25-92" stroke-width="2.4"/>
    <ellipse cx="2" cy="-167" rx="13" ry="16" fill="${HAUT}"/>
    <path d="M6-188C-14-194-22-178-20-160C-19-142-28-128-30-112Q-14-104-4-118C6-124 20-128 24-142C14-140 2-144-2-154C-5-166 0-176 14-179Q12-186 6-188Z" fill="${tuch}"/>
    ${arme}`;

  /* Ägypterin: schmales helles Kleid, Halskragen, gerade geschnittenes Haar */
  const aegypterin = (kleid, schmuck, arme = "", diadem = true) => `
    <path d="M-9-2v6h-7M9-2v6h7" stroke-width="3"/>
    <path d="M-18-146C-24-120-17-104-19-84C-25-60-23-30-24-2H24C23-30 25-60 19-84C17-104 24-120 18-146Z" fill="${kleid}"/>
    <path d="M-19-86Q0-79 19-86" stroke="${schmuck}" stroke-width="5"/>
    <path d="M4-80C6-54 5-30 7-6M-6-80C-8-54-7-30-9-6" stroke-width="1.5" opacity=".45"/>
    <path d="M-5-158h10v14h-10Z" fill="${HAUT}"/>
    <path d="M-19-147Q0-156 19-147Q14-126 0-125Q-14-126-19-147Z" fill="${schmuck}"/>
    <path d="M-12-143Q0-134 12-143" stroke-width="1.5"/>
    <ellipse cx="2" cy="-168" rx="12" ry="15.5" fill="${HAUT}"/>
    <path d="M12-180C6-192-12-190-17-176C-20-164-19-152-20-142H-6C-4-154-5-164-3-172Q4-176 13-174Z" fill="${HAAR}"/>
    ${diadem ? `<path d="M-17-175Q-2-184 13-177" stroke="${schmuck}" stroke-width="4.5"/>` : ""}
    ${arme}`;

  /* Gewickeltes Kind, liegend */
  const saeugling = (x, y, r = 0, s = 1, richtung = 1) => `
    <g transform="translate(${x} ${y}) rotate(${r}) scale(${s * richtung} ${s})">
      <path d="M-14-9C6-15 34-9 38 1C34 11 6 14-14 9Z" fill="#FBF8F4"/>
      <path d="M-2-11L6 11M12-11L20 10" stroke-width="1.5" opacity=".6"/>
      <circle cx="-17" cy="0" r="10" fill="${HAUT}"/>
      <path d="M-12-9C-20-14-29-7-28 2C-24-3-18-5-11-4Z" fill="#FBF8F4"/>
    </g>`;

  /* Ein Büschel Schilf: Halme mit Kolben. halme = [x, Höhe, Neigung] */
  const schilf = (x, y, halme, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` +
    halme.map(([hx, h, n], i) => {
      const f = i % 2 ? "#8A8F6D" : "#767C5C";
      return `<path d="M${hx} 0Q${hx} ${-h * 0.55} ${hx + n} ${-h}" stroke="${f}" stroke-width="4"/>
        <path d="M${hx} 0Q${hx + (i % 2 ? 6 : -6)} ${-h * 0.4} ${hx + (i % 2 ? 26 : -26)} ${-h * 0.62}Q${hx + (i % 2 ? 12 : -12)} ${-h * 0.3} ${hx + 3} 0Z" fill="${f}" stroke="none"/>
        ${i % 3 !== 1 ? `<path d="M${hx + n} ${-h}l${n * 0.12} -20" stroke="#8C6E54" stroke-width="9"/>` : ""}`;
    }).join("") + "</g>";

  const HALME = [[-34, 92, -10], [-20, 128, -8], [-6, 108, -2], [8, 142, 6], [22, 112, 9], [36, 86, 14]];

  const palme = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="none">
      <path d="M-5 0C-2-50 2-90 12-128L20-126C12-88 8-50 9 0Z" fill="#B09B84"/>
      <path d="M16-128C-6-152-34-146-48-124C-28-134-6-132 16-124ZM16-128C38-154 66-146 78-124C60-134 38-132 16-124ZM16-128C2-162-20-170-40-164C-20-156-2-144 14-124ZM16-128C28-164 52-172 70-164C50-156 32-144 18-124ZM16-128C-2-124-22-108-26-86C-12-102 2-114 18-122ZM16-128C34-124 54-108 58-86C44-102 30-114 14-122Z" fill="#949A7A"/>
    </g>`;

  const MUTTER = "#8C6E54", MUTTERTUCH = "#DDD1C3";
  const PRINZESSIN = "#FBF8F4", GOLD = "#B08A3E";

  const svg = `
<svg id="illustration" viewBox="0 0 1000 720" preserveAspectRatio="xMidYMax meet" role="img"
  aria-label="Zeichnung: Landschaft am Nil mit dem Haus der Eltern, dem Korb im Schilf, der Tochter des Pharao und weiteren Szenen aus Exodus 2,1-10"
  fill="none" stroke="${LINIE}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">

  <g id="landschaft" stroke="none">
    <rect x="-2000" y="-2000" width="5000" height="4000" fill="#F1E9DF"/>
    <circle cx="560" cy="92" r="42" fill="#E9D6B8"/>
    <path d="M400 262L500 140L600 262Z" fill="#DDD1C3"/><path d="M500 140L600 262H534Z" fill="#CFBFAD"/>
    <path d="M556 262L622 184L690 262Z" fill="#DDD1C3"/><path d="M622 184L690 262H646Z" fill="#CFBFAD"/>
    <path d="M-900 262L-760 110L-620 262Z" fill="#DDD1C3"/><path d="M1420 262L1540 130L1660 262Z" fill="#DDD1C3"/>
    <path d="M-2000 250C-900 220-500 270-200 248S240 232 420 250S800 262 1000 246S1500 262 3000 240V520H-2000Z" fill="#E3D6C5"/>
    <g fill="#D6C6B3">
      <path d="M756 292L772 124H842L852 292ZM900 292L910 124H980L996 292Z"/>
      <path d="M764 116H850V130H764ZM902 116H988V130H902ZM848 176H904V292H848Z"/>
      <path d="M996 200H1500V292H996Z"/>
    </g>
    <path d="M862 292V214Q876 200 890 214V292Z" fill="#B7A48F"/>
    <path d="M1040 292V216H1056V292ZM1090 292V216H1106V292ZM1140 292V216H1156V292ZM1190 292V216H1206V292ZM1240 292V216H1256V292Z" fill="#BFAE9A"/>
    <path d="M-2000 300C-700 276-300 300 0 292S500 300 700 290S1100 300 3000 280V520H-2000Z" fill="#DBCAB4"/>
    ${palme(-70, 330, 1.25)}${palme(-210, 350, 1.5)}${palme(-420, 340, 1.2)}${palme(1130, 372, 1.3)}${palme(1330, 350, 1.5)}${palme(394, 300, 0.75)}
  </g>

  <g id="nil">
    <path stroke="none" fill="#9DAAB0" d="M-2000 420C-900 400-400 430-120 412S240 424 420 414S760 432 940 418S1400 430 3000 410V660H-2000Z"/>
    <path stroke="#C5CED2" stroke-width="3" d="M-420 470q20-9 40 0t40 0M-240 520q20-9 40 0t40 0M30 462q18-8 36 0t36 0M210 446q18-8 36 0t36 0M250 548q18-8 36 0t36 0M580 470q18-8 36 0t36 0M650 540q18-8 36 0t36 0M770 480q18-8 36 0t36 0M920 516q18-8 36 0t36 0M1120 470q20-9 40 0t40 0M1300 530q20-9 40 0t40 0"/>
  </g>

  <g id="haus-eltern">
    ${kranz(130, 296, 150, 120)}
    <path d="M20 392V226H196V392Z" fill="#E6DACA"/>
    <path d="M196 226L240 214V376L196 392Z" fill="#CFBEAC"/>
    <path d="M12 226V212H200L246 200V214L198 226Z" fill="#DDD1C3"/>
    <path d="M38 212v-8M70 212v-8M102 212v-8M134 212v-8M166 212v-8" stroke-width="5"/>
    <path d="M84 392V292Q108 272 132 292V392Z" fill="#7A6A5C"/>
    <path d="M156 262h20v24h-20Z" fill="#7A6A5C"/>
    <g transform="translate(86 402) scale(.72)">
      <path d="M-20-150C-31-116-29-56-34-3Q0 5 34-3C29-56 31-116 20-150Z" fill="#B7A48F"/>
      <path d="M-14-146C-4-100 6-50 6-4M-24-88Q2-80 25-90" stroke-width="2"/>
      <ellipse cx="0" cy="-168" rx="13" ry="16" fill="${HAUT}"/>
      <path d="M12-172C10-190-14-192-16-172C-17-160-15-154-12-150C-12-162-8-172 0-175Q8-176 12-172Z" fill="${HAAR}"/>
      <path d="M-7-156Q2-140 11-156Q10-148 6-142Q0-138-5-144Z" fill="${HAAR}"/>
      ${arm("M18-136C28-120 36-110 44-100", "#B7A48F")}
    </g>
    <g transform="translate(142 402) scale(-.68 .68)">
      ${hebraeerin(MUTTER, MUTTERTUCH, arm("M16-132C26-118 32-108 40-102", MUTTER) + hand(42, -101))}
    </g>
  </g>

  <g id="mutter">
    ${kranz(310, 322, 62, 104)}
    <g transform="translate(306 408) scale(.92)">
      ${hebraeerin(MUTTER, MUTTERTUCH)}
      ${saeugling(20, -112, -16, 1, -1)}
      ${arm("M-22-134C-32-106-18-92 10-97", MUTTER)}${hand(17, -99)}
    </g>
  </g>

  <g id="dienerinnen">
    ${kranz(846, 326, 84, 104)}
    <g transform="translate(812 404) scale(.84)">
      ${aegypterin("#DDD1C3", "#8C6E54", arm("M-16-138C-26-118-26-100-20-84", HAUT, 9) + arm("M16-138C30-122 32-108 26-96", HAUT, 9), false)}
    </g>
    <g transform="translate(884 408) scale(-.84 .84)">
      ${aegypterin("#CFBEAC", "#8C6E54", arm("M-16-138C-26-118-26-100-20-84", HAUT, 9) + arm("M15-138C32-134 36-152 30-166", HAUT, 9) + `<path d="M12-196h38l-5 26h-28Z" fill="#B9835F"/>`, false)}
    </g>
  </g>

  <g id="tochter-pharao">
    ${kranz(690, 328, 66, 112)}
    <g transform="translate(696 424) scale(-1 1)">
      ${aegypterin(PRINZESSIN, GOLD, arm("M-16-138C-27-118-28-100-22-84", HAUT, 9) + arm("M16-138C32-126 44-116 58-112", HAUT, 9))}
    </g>
  </g>

  <g class="teil-schilf">
    ${schilf(352, 500, HALME, 1.05)}
    ${schilf(520, 486, HALME.slice(1), 0.95)}
  </g>

  <g id="korb">
    ${kranz(436, 496, 96, 60)}
    <path d="M364 492C366 532 388 542 436 542S506 532 508 492Z" fill="#A98A66"/>
    <path d="M368 508Q436 520 504 508M374 524Q436 536 498 524" stroke-width="2"/>
    <path d="M392 496l4 42M416 498l2 43M440 499v43M464 498l-3 43M486 496l-5 40" stroke-width="1.8" opacity=".7"/>
    <ellipse cx="436" cy="492" rx="72" ry="15" fill="#6B5746"/>
    ${saeugling(430, 487, 0, 1.12)}
    <path d="M364 492C376 512 496 512 508 492" stroke-width="6" stroke="#4A3F37"/>
    <path d="M340 546q24-9 48 0t48 0t48 0t48 0" stroke="#C5CED2" stroke-width="3.4"/>
  </g>

  <g id="ufer" stroke="none">
    <path d="M-2000 610C-900 580-300 620-80 596S260 606 440 598S800 580 1000 600S1500 610 3000 590V2500H-2000Z" fill="#D3C1AA"/>
    <path d="M-2000 640C-900 612-300 648-80 628S260 640 440 632S800 612 1000 634S1500 640 3000 624V2500H-2000Z" fill="#DCCDB9"/>
  </g>

  <g id="schwester">
    ${kranz(130, 588, 72, 118)}
    <g transform="translate(130 704) scale(1.1)">
      ${hebraeerin("#B5765F", "#E8D9C6",
        arm("M-20-134C-30-112-26-92-10-86", "#B5765F") + arm("M17-134C32-124 36-136 28-152", "#B5765F") + hand(26, -156))}
    </g>
  </g>

  <g id="schilf">
    ${schilf(382, 562, [[-30, 74, -12], [-14, 96, -10], [0, 66, -4]], 1)}
    ${schilf(508, 562, [[-6, 62, 4], [8, 92, 8], [24, 78, 14]], 1)}
    ${schilf(60, 716, HALME, 1.05)}
    ${schilf(196, 722, HALME.slice(0, 4), 0.8)}
  </g>
  <g class="teil-schilf">
    ${schilf(-90, 720, HALME, 1.3)}${schilf(-260, 700, HALME, 1.15)}${schilf(-480, 720, HALME, 1.35)}
    ${schilf(1080, 700, HALME, 1.2)}${schilf(1290, 720, HALME, 1.35)}${schilf(1500, 700, HALME, 1.2)}
  </g>

  <g id="amme-szene">
    ${kranz(566, 622, 104, 88)}
    <path d="M500 706C496 682 510 668 534 668H588V706Z" fill="#B7A48F"/>
    <g transform="translate(552 706)">
      <path d="M-18-118C-32-94-34-62-34-38C-10-28 20-34 34-30C40-20 42-10 42 0H78C80-26 74-54 56-62C42-68 28-66 22-68C24-88 24-104 18-118Z" fill="${MUTTER}"/>
      <path d="M-8-44C14-40 36-46 50-36C58-28 58-14 58-4" stroke-width="1.8" opacity=".55"/>
      <g transform="translate(0 30)">
        <ellipse cx="6" cy="-166" rx="13" ry="16" fill="${HAUT}" transform="rotate(14 6 -166)"/>
        <path d="M14-186C-6-194-18-180-18-162C-18-144-28-130-30-112Q-14-104-4-118C6-124 18-128 22-140C12-140 3-146 0-154C-3-166 4-174 20-175Q20-182 14-186Z" fill="${MUTTERTUCH}"/>
      </g>
      ${saeugling(34, -84, -16, 1.1, -1)}
      ${arm("M-20-104C-28-78-8-62 34-68", MUTTER, 14)}${hand(41, -70)}
    </g>
  </g>

  <g id="mose-gross">
    ${kranz(846, 602, 104, 118)}
    <g transform="translate(884 706) scale(-1.08 1.08)">
      ${aegypterin(PRINZESSIN, GOLD, arm("M-16-138C-27-118-28-100-22-84", HAUT, 9) + arm("M16-138C28-122 38-108 48-98", HAUT, 9))}
    </g>
    <g transform="translate(806 708) scale(.72)">
      <path d="M-11-34V2h9M11-34V2h9" stroke-width="11" stroke="${LINIE}"/><path d="M-11-34V1h7M11-34V1h7" stroke-width="7" stroke="${HAUT}"/>
      <path d="M-17-132C-22-110-18-96-18-82H18C18-96 22-110 17-132Z" fill="${HAUT}"/>
      <path d="M-19-86H19L25-30H-25Z" fill="${PRINZESSIN}"/><path d="M-19-86H19" stroke="${GOLD}" stroke-width="6"/><path d="M2-82L8-32" stroke-width="1.8"/>
      ${arm("M-15-124C-26-106-28-92-24-76", HAUT, 9)}
      ${arm("M15-124C26-128 38-134 50-142", HAUT, 9)}
      <circle cx="0" cy="-152" r="17" fill="${HAUT}"/>
      <path d="M16-158C12-176-14-176-17-156C-18-150-17-146-15-142C-10-152-2-160 16-158Z" fill="${HAAR}"/>
      <path d="M-14-146C-24-140-24-126-18-120" stroke="${HAAR}" stroke-width="6"/>
    </g>
  </g>
</svg>`;

  /* Kleine Zeichnungen für die Karten in Station 4 */
  const klein = (inhalt) =>
    `<svg viewBox="0 0 120 84" aria-hidden="true" fill="none" stroke="${LINIE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${inhalt}</svg>`;
  const welle = (x, y) => `<path d="M${x} ${y}q9-6 18 0t18 0t18 0t18 0t18 0" stroke="#8495A0" stroke-width="2.6"/>`;

  const bilder = {
    schwester: klein(`<g transform="translate(60 82) scale(.41)" stroke-width="4.4">${hebraeerin("#B5765F", "#E8D9C6",
      arm("M-20-134C-30-112-26-92-10-86", "#B5765F") + arm("M17-134C32-124 36-136 28-152", "#B5765F"))}</g>
      ${schilf(24, 82, HALME, 0.4)}${schilf(96, 82, HALME, 0.4)}`),
    korb: klein(`<path d="M22 38C24 62 36 68 60 68S96 62 98 38Z" fill="#A98A66"/><path d="M25 49Q60 57 95 49M42 42l3 24M60 43v25M78 42l-3 24" stroke-width="1.6"/>
      <ellipse cx="60" cy="38" rx="38" ry="8" fill="#6B5746"/>${saeugling(57, 35, 0, 0.62)}${welle(15, 74)}`),
    arche: klein(`<path d="M12 44H108C104 62 94 68 84 68H36C26 68 16 62 12 44Z" fill="#A98A66"/><path d="M32 44V28H88V44Z" fill="#DDD1C3"/><path d="M26 28L60 12L94 28Z" fill="#8C6E54"/><path d="M54 44V33h12v11M20 54H100" stroke-width="1.8"/>${welle(15, 74)}`),
    nil: klein(`<path d="M30 12L46 40H14ZM52 20L64 40H40Z" fill="#DDD1C3"/><circle cx="90" cy="22" r="9" fill="#E9D6B8"/><path d="M6 42H114" />${welle(15, 53)}${welle(6, 64)}${welle(24, 75)}`),
    name: klein(`<rect x="22" y="20" width="70" height="44" rx="22" fill="#FBF8F4"/><path d="M98 20V64" stroke-width="4"/>
      <circle cx="41" cy="42" r="7" fill="#B08A3E"/><path d="M55 36q4-5 8 0t8 0M55 44q4-5 8 0t8 0M55 52q4-5 8 0t8 0"/><path d="M80 34v16M77 34h6"/>`)
  };

  return { svg, bilder };
})();
