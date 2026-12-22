/* ==========================================================================
   INHALTE DER APP
   Hier lassen sich alle Texte ändern, ohne den Programmcode anzufassen.
   Kursiv: <i>…</i>   Fett: <b>…</b>
   ========================================================================== */

/* Stellenangabe unter dem Bibeltext */
const BIBEL_QUELLE = "Exodus 2,1-10";

/* --------------------------------------------------------------------------
   Bibeltext und Daten zu jedem Vers
   szene         IDs der Gruppen in der Illustration, die aufleuchten
   erklaerung    Station 1, „Was steht hier?“
   schicht       "grund" oder "ergaenzung" (Station 4)
   tipp          Station 2: Denkanstoß, wenn ein Stolperstein übersehen wird
   stolperstein  Station 2: { titel, sehen, warum, schritt } oder null
   ruhig         Station 2: Erklärung, warum hier nichts auffällt
   -------------------------------------------------------------------------- */
const VERSE = [
  {
    nr: 1,
    text: "Und ein Mann aus dem Hause Levi ging und nahm die Tochter Levis zur Frau.",
    szene: ["haus-eltern"],
    erklaerung: "Ein Mann und eine Frau aus dem Stamm Levi heiraten.",
    schicht: "grund",
    tipp: "Lest V. 1 und V. 2 direkt hintereinander und danach V. 4. Wie viele Kinder hat das Paar?",
    stolperstein: {
      titel: "Mose wirkt wie das erste Kind",
      sehen: "Ein Mann heiratet eine Frau. Gleich im nächsten Satz wird sie schwanger und bekommt einen Sohn. Von älteren Kindern ist keine Rede.",
      warum: "Wer nur V. 1-3 liest, hält Mose für das erste Kind seiner Eltern: Auf die Heirat folgen unmittelbar Schwangerschaft und Geburt. In V. 4 steht jedoch eine Schwester am Ufer, die alt genug ist, um Wache zu halten und mit einer Prinzessin zu verhandeln. Nach Ex 7,7 ist außerdem sein Bruder Aaron drei Jahre älter. Beides steht in [[Spannung]] zum Anfang und stört die [[Kohärenz]] der Erzählung.",
      schritt: "Literarkritik"
    }
  },
  {
    nr: 2,
    text: "Und die Frau wurde schwanger und gebar einen Sohn, und sie sah, dass er schön war. Da versteckte sie ihn drei Monate lang.",
    szene: ["mutter"],
    erklaerung: "Ein Sohn wird geboren und drei Monate versteckt. Hintergrund: Der Pharao hat befohlen, alle neugeborenen hebräischen Jungen in den Nil zu werfen (Ex 1,22).",
    schicht: "grund",
    tipp: "Achtet darauf, was die Mutter sieht. Wer „sieht“ ganz am Anfang der Bibel, dass etwas gut ist?",
    stolperstein: {
      titel: "Ein Satz wie in der Schöpfungserzählung",
      sehen: "Die Mutter „sah, dass er schön war“. Im Hebräischen steht hier das Wort <i>tov</i>, das meistens „gut“ bedeutet.",
      warum: "Fast wörtlich steht dieser Satz mehrmals in Gen 1: Gott „sah, dass es gut war“. Wer die Schöpfungserzählung kennt, hört sie hier mit. Der Satz sagt dann mehr als „Was für ein hübsches Kind“, denn er kann andeuten, dass mit diesem Kind etwas Neues beginnt. Solche Bezüge zwischen Texten nennt man [[Intertextualität]].",
      schritt: "Traditionsgeschichte"
    }
  },
  {
    nr: 3,
    text: "Länger aber konnte sie ihn nicht versteckt halten. Und sie nahm für ihn einen Korb aus Papyrus und verklebte ihn mit Asphalt und Pech. Und sie legte das Kind hinein und legte ihn ins Schilf am Ufer des Nil.",
    szene: ["korb", "schilf"],
    erklaerung: "Die Mutter legt das Kind in einem abgedichteten Korb ins Schilf am Nil.",
    schicht: "grund",
    tipp: "Achtet auf den abgedichteten Korb. In welcher anderen biblischen Erzählung schützt etwas mit Pech Abgedichtetes vor dem Wasser?",
    stolperstein: {
      titel: "Ein Korb, der Arche heißt",
      sehen: "Die Mutter dichtet einen Korb mit Asphalt und Pech ab. Im Hebräischen heißt dieser Korb <i>tevah</i>.",
      warum: "Für einen gewöhnlichen Korb kennt das Hebräische andere Wörter. <i>Tevah</i> kommt in der hebräischen Bibel nur in zwei Erzählungen vor: hier und bei der Arche Noah (Gen 6-9), die ebenfalls mit Pech abgedichtet wird (Gen 6,14). Das ist kaum Zufall. Beide Erzählungen teilen das [[Motiv]], dass Leben mitten im bedrohlichen Wasser bewahrt wird.",
      schritt: "Traditionsgeschichte"
    }
  },
  {
    nr: 4,
    text: "Seine Schwester aber blieb in einiger Entfernung stehen, um zu erfahren, was mit ihm geschehen würde.",
    szene: ["schwester"],
    erklaerung: "Die Schwester beobachtet aus der Entfernung.",
    schicht: "ergaenzung",
    tipp: "Prüft, wer hier auftritt. Wurde diese Person vorher schon einmal erwähnt?",
    stolperstein: {
      titel: "Eine Schwester aus dem Nichts",
      sehen: "Auf einmal steht „seine Schwester“ am Ufer. Der Text nennt weder ihren Namen noch ihr Alter und erklärt nicht, woher sie kommt.",
      warum: "Der Mann, die Frau und das Kind werden in V. 1-2 der Reihe nach eingeführt, die Schwester dagegen nicht. Der Text setzt sie als bekannt voraus, obwohl Mose eben noch wie das erste Kind wirkte. Zugleich hält die Handlung an: Das Kind liegt im Schilf, die Schwester steht da und wartet. Welche Funktion sie hat, zeigt sich erst in V. 7.",
      schritt: "Literarkritik"
    }
  },
  {
    nr: 5,
    text: "Da kam die Tochter des Pharao herab, um sich am Nil zu waschen, während ihre Dienerinnen am Ufer des Nil auf und ab gingen. Und sie sah den Korb mitten im Schilf und schickte ihre Sklavin hin und ließ ihn holen.",
    szene: ["tochter-pharao", "dienerinnen"],
    erklaerung: "Die Tochter des Pharao kommt zum Baden und lässt den Korb holen.",
    schicht: "grund",
    stolperstein: null,
    ruhig: "Die Tochter des Pharao ist zwar neu, wird aber klar eingeführt, und ihr Kommen ist begründet. V. 5 schließt gut an V. 3 an."
  },
  {
    nr: 6,
    text: "Und sie öffnete ihn und erblickte das Kind, und sieh, es war ein weinender Knabe. Da hatte sie Mitleid mit ihm und sagte: Das ist eines von den Kindern der Hebräer.",
    szene: ["tochter-pharao", "korb"],
    erklaerung: "Sie hat Mitleid und erkennt ein hebräisches Kind.",
    schicht: "grund",
    stolperstein: null,
    ruhig: "Der Satz führt V. 5 direkt weiter. Dass sie ein hebräisches Kind erkennt, passt zum Befehl des Pharao in Ex 1,22."
  },
  {
    nr: 7,
    text: "Seine Schwester aber sagte zur Tochter des Pharao: Soll ich gehen und dir eine hebräische Amme rufen, damit sie das Kind für dich stillt?",
    szene: ["schwester", "tochter-pharao"],
    erklaerung: "Die Schwester bietet eine hebräische Amme an.",
    schicht: "ergaenzung",
    tipp: "Wo stand die Schwester in V. 4? Und was bewirkt ihr Vorschlag für die Mutter?",
    stolperstein: {
      titel: "Zur rechten Zeit am rechten Ort",
      sehen: "Die Schwester steht plötzlich bei der Prinzessin und schlägt ihr ungefragt eine hebräische Amme vor.",
      warum: "Drei Beobachtungen kommen zusammen. Erstens stand die Schwester eben noch „in einiger Entfernung“, jetzt spricht sie direkt mit der Königstochter. Zweitens fragt niemand, wer sie ist und woher sie von dem Kind weiß. Drittens hat ihr Vorschlag eine klare erzählerische Funktion: Er bringt die Mutter zurück, die nach V. 3 aus der Handlung verschwunden war. Was würde fehlen, wenn sie hier schwiege?",
      schritt: "Literarkritik"
    }
  },
  {
    nr: 8,
    text: "Und die Tochter des Pharao sprach zu ihr: Geh! Da ging die junge Frau und rief die Mutter des Kindes.",
    szene: ["schwester", "amme-szene"],
    erklaerung: "Die Mutter wird als Amme gerufen.",
    schicht: "ergaenzung",
    stolperstein: null,
    ruhig: "V. 8 setzt das Gespräch aus V. 7 fort. Der eigentliche Stolperstein liegt schon im Vorschlag der Schwester."
  },
  {
    nr: 9,
    text: "Und die Tochter des Pharao sprach zu ihr: Nimm dieses Kind mit dir und stille es für mich, und ich werde dir deinen Lohn geben. Da nahm die Frau das Kind und stillte es.",
    szene: ["amme-szene"],
    erklaerung: "Die Mutter wird sogar dafür bezahlt, ihr eigenes Kind zu stillen.",
    schicht: "ergaenzung",
    stolperstein: null,
    ruhig: "Dass die Mutter für das Stillen ihres eigenen Kindes bezahlt wird, ist überraschend, aber kein Bruch. V. 9 führt V. 7 zu Ende."
  },
  {
    nr: 10,
    text: "Und das Kind wuchs heran, und sie brachte es der Tochter des Pharao, und es wurde ihr Sohn. Und sie nannte es Mose und sprach: Ich habe ihn ja aus dem Wasser gezogen.",
    szene: ["mose-gross"],
    erklaerung: "Mose wird Sohn der Pharaonentochter und bekommt seinen Namen.",
    schicht: "grund",
    tipp: "Wer gibt dem Kind den Namen, und aus welcher Sprache stammt die Erklärung?",
    stolperstein: {
      titel: "Hebräisch aus dem Mund einer Ägypterin",
      sehen: "Die Tochter des Pharao gibt dem Kind einen Namen und begründet ihn mit einem hebräischen Wortspiel: <i>Mosche</i> klingt wie <i>maschah</i>, herausziehen.",
      warum: "Warum sollte eine ägyptische Prinzessin einen Namen auf Hebräisch erklären? Viele Forschende halten „Mose“ für einen ägyptischen Namen, wie in Thutmosis. Das Wortspiel erschließt sich nur Menschen, die Hebräisch verstehen, also den Leserinnen und Lesern der Erzählung. Eine solche nachträgliche Herkunftserklärung nennt man [[Ätiologie]].",
      schritt: "Namensdeutung"
    }
  }
];

/* --------------------------------------------------------------------------
   Aufgaben (Operatoren fett)
   -------------------------------------------------------------------------- */
const AUFGABEN = {
  1: "<b>Lest</b> die Erzählung Vers für Vers. Tippt einen Vers an, um zu sehen, wo er im Bild spielt.",
  2: "<b>Untersucht</b> jeden Vers und <b>entscheidet</b>: Läuft die Erzählung hier glatt weiter, oder kommt euch etwas seltsam vor?",
  3: "<b>Entwickelt</b> aus euren Stolpersteinen eine eigene Vermutung, wie der Text entstanden sein könnte.",
  4: "<b>Prüft</b>, ob die Erzählung ohne die Schwester noch funktioniert. <b>Ordnet</b> die Aussagen zu und <b>erörtert</b> danach zu zweit den Streitfall.",
  5: "<b>Informiert</b> euch über die Hintergründe. Überlegt bei jeder Karte zuerst selbst und dreht sie dann um.",
  6: "<b>Beurteilt</b>, wie überzeugend die Hypothese ist, und <b>nehmt Stellung</b> zu der Frage, was das für die Bibel bedeutet.",
  7: "<b>Beantwortet</b> acht Fragen zu allem, was ihr in der Einheit bisher gelernt habt."
};

/* --------------------------------------------------------------------------
   Station 3: eine eigene Vermutung entwickeln
   -------------------------------------------------------------------------- */
const VERMUTUNG = {
  figurFrage: "Schaut auf eure Stolpersteine. An welcher Figur hängen gleich mehrere davon? Tippt sie im Bild an oder wählt sie hier aus.",
  figuren: [
    { id: "mutter", name: "Die Mutter", antwort: "Die Mutter wird in V. 1-2 eingeführt, und ihr Handeln ist gut begründet. Sucht eine Figur, die ohne Einführung auftaucht." },
    { id: "schwester", name: "Die Schwester", richtig: true, antwort: "Genau. V. 1, V. 4 und V. 7 haben alle mit ihr zu tun: Am Anfang fehlt sie, dann ist sie plötzlich da, und sie weiß sofort Rat." },
    { id: "tochter-pharao", name: "Die Tochter des Pharao", antwort: "Bei ihr fällt nur die Namenserklärung in V. 10 auf. Eine andere Figur kommt in mehreren Stolpersteinen vor." },
    { id: "dienerinnen", name: "Die Dienerinnen", antwort: "Die Dienerinnen begleiten nur die Tochter des Pharao. Schaut noch einmal auf V. 1, V. 4 und V. 7." }
  ],
  versFrage: "Welche Verse hängen an der Schwester? Tippt alle Verse an, in denen sie handelt oder die nur wegen ihr geschehen.",
  versFehlt: {
    4: "In einem Vers steht sie zum ersten Mal da und wartet.",
    7: "In einem Vers macht sie einen Vorschlag.",
    8: "In einem Vers geht sie los und holt jemanden.",
    9: "Ein Vers erzählt die Folge ihres Vorschlags. Ohne sie gäbe es dort keine Amme."
  },
  versZuviel: "V. {n} erzählt etwas, das auch ohne die Schwester geschehen kann.",
  versZehn: "V. 10 ist ein Grenzfall, darüber wird auch in der Forschung diskutiert. Nehmt ihn erst einmal heraus.",
  versRichtig: "Stimmt: V. 4 und V. 7-9. Vier von zehn Versen hängen an einer Figur, die am Anfang gar nicht vorkommt.",
  textFrage: "Wie könnt ihr euch das erklären? Schreibt eure Vermutung in ein bis zwei Sätzen auf. Denkt daran, dass biblische Texte oft über lange Zeit weitergegeben und bearbeitet wurden.",
  textFeld: "Wir vermuten, dass …",
  wahlFrage: "Welche Erklärung setzt direkt bei euren Beobachtungen an und lässt sich als Nächstes prüfen?",
  wahl: [
    { text: "Beim Abschreiben ist ein Fehler passiert.", antwort: "Abschreibfehler betreffen meist einzelne Buchstaben, Wörter oder Zeilen. Danach fragt die Textkritik. Hier geht es aber um eine ganze Figur mit einer eigenen kleinen Handlung." },
    { text: "Die Schwester stand von Anfang an in der Erzählung.", antwort: "Das ist eine ernsthafte Gegenposition, ihr braucht sie in Station 4 noch. Sie muss aber erklären, warum die Schwester nicht eingeführt wird und warum Mose zuerst wie das erste Kind wirkt. Welche Erklärung setzt genau dort an?" },
    { text: "Die Schwester wurde erst später in die Erzählung eingefügt.", richtig: true, antwort: "Diese [[Hypothese]] kann beide Beobachtungen erklären: Eine ältere Fassung kannte nur die Eltern, das Kind und die Tochter des Pharao. Erst eine spätere [[Redaktion]] ergänzte die Schwester und die Amme. Viele Forschende sehen es so. Ob euch das überzeugt, entscheidet ihr später selbst." }
  ],
  geschafft: "Ihr habt selbst eine literarkritische Hypothese entwickelt. Jetzt könnt ihr sie prüfen: In Station 4 lässt sich die Schicht mit der Schwester ausblenden."
};

/* --------------------------------------------------------------------------
   Station 4: Schichten
   ort: "bleibt" (funktioniert noch) oder "fehlt" (geht verloren)
   -------------------------------------------------------------------------- */
const HYPOTHESE = "<b>Achtung:</b> Das ist eine Hypothese. Ob die Schwester wirklich später ergänzt wurde, lässt sich nicht beweisen. Die Literarkritik arbeitet mit begründeten Vermutungen.";

const AUSSAGEN = [
  { text: "Das Kind wird aus der Gefahr gerettet.", ort: "bleibt", tipp: "Lest V. 3, 5 und 6 hintereinander.", grund: "Die Mutter legt es ins Schilf, die Tochter des Pharao findet es. V. 5 schließt direkt an V. 3 an." },
  { text: "Jemand aus der Familie behält das Kind im Blick.", ort: "fehlt", tipp: "Wer steht am Ufer, und in welchem Vers?", grund: "Das erzählt nur V. 4. Ohne ihn bleibt das Kind allein im Schilf zurück, und die Mutter wirkt härter." },
  { text: "Die Tochter des Pharao hat Mitleid und nimmt das Kind als Sohn an.", ort: "bleibt", tipp: "Schaut in V. 6 und V. 10.", grund: "Ihr Mitleid steht in V. 6, die Annahme als Sohn in V. 10. Beides gehört zur [[Grundschicht]]." },
  { text: "Mose verbringt seine erste Zeit bei seiner eigenen Mutter.", ort: "fehlt", tipp: "Wer stillt das Kind, und in welchem Vers?", grund: "Die Mutter kommt nur durch V. 7-9 zurück. Ohne sie verliert Mose früh die Verbindung zu seiner Familie und seinem Volk." },
  { text: "Der Name Mose wird erklärt.", ort: "bleibt", tipp: "Schaut in V. 10.", grund: "Die Namenserklärung steht in V. 10 und braucht die Schwester nicht." },
  { text: "Es ist klar, wer in V. 10 mit „sie brachte es der Tochter des Pharao“ gemeint ist.", ort: "fehlt", tipp: "Blendet die Schicht aus und lest V. 6 und V. 10 hintereinander. Wer ist „sie“?", grund: "Ohne V. 9 fehlt die Frau, die das Kind bringt. Deshalb rechnen manche Forschende auch den Anfang von V. 10 zur Ergänzung. Hier hat unsere einfache Aufteilung also selbst eine Schwachstelle." }
];

const MERKSATZ = "Die Literarkritik untersucht die [[Kohärenz]] eines Textes. [[Spannung|Spannungen]], Brüche und [[Doppelung|Doppelungen]] können darauf hinweisen, dass er in mehreren Schritten gewachsen ist. Beweise liefert sie nicht, sie wägt Indizien ab.";

/* Streitfall: ergaenzt / anfang sind die beiden Lesarten eines Indizes.
   Eine Lösung gibt es hier absichtlich nicht. */
const STREITFALL = {
  titel: "Streitfall: später ergänzt oder von Anfang an dabei?",
  links: "Später ergänzt",
  rechts: "Von Anfang an",
  regeln: [
    "<b>Rollen verteilen:</b> Eine Person vertritt „später ergänzt“, die andere „von Anfang an dabei“. Wer allein arbeitet, prüft beide Seiten.",
    "<b>Streiten:</b> Geht die Indizien durch. Jede Seite sagt, wie sie das Indiz für sich nutzt oder entkräftet. Die Argumentationshilfe öffnet ihr erst, wenn ihr nicht weiterkommt.",
    "<b>Gewichten:</b> Legt nun die Rollen ab und einigt euch, wie stark das Indiz für eine der beiden Seiten spricht."
  ],
  indizien: [
    { text: "Die Schwester tritt in V. 4 auf, ohne eingeführt zu werden.",
      ergaenzt: "V. 1-2 stellen jede Figur vor und lassen Mose wie das erste Kind wirken. Die Schwester fällt aus diesem Muster heraus.",
      anfang: "Erzählungen führen Figuren oft erst dann ein, wenn sie gebraucht werden. Ein knapper Stil ist noch kein Bruch." },
    { text: "V. 5 schließt ohne Lücke an V. 3 an.",
      ergaenzt: "V. 4 lässt sich herauslösen, ohne dass die Handlung stockt. Das passt zu einem nachträglichen Einschub.",
      anfang: "Dass man einen Satz weglassen kann, beweist nicht, dass er einmal gefehlt hat." },
    { text: "In V. 10 bringt „sie“ das Kind zur Tochter des Pharao. Gemeint ist die Frau aus V. 9.",
      ergaenzt: "Möglicherweise gehört auch der Anfang von V. 10 zur Ergänzung. Dann bliebe eine ältere Fassung ohne diese Schwierigkeit übrig.",
      anfang: "Der heutige Text setzt V. 7-9 voraus. Wer sie streicht, muss auch noch in V. 10 eingreifen." },
    { text: "V. 4 bereitet V. 7 vor: Erst wartet die Schwester, dann greift sie ein.",
      ergaenzt: "Auch wer einen Text später erweitert, kann das planvoll tun. Beide Verse könnten gemeinsam eingefügt worden sein.",
      anfang: "Die Erzählung baut Erwartung auf und löst sie ein. Das spricht für eine durchdachte Komposition." },
    { text: "Nach Ex 7,7 ist Aaron drei Jahre älter als Mose. In Ex 2 kommt er nicht vor.",
      ergaenzt: "Die ältere Erzählung wusste offenbar nichts von Geschwistern. Sie wären dann erst später mit Mose verbunden worden.",
      anfang: "Die Erzählung lässt offenbar weg, was sie nicht braucht. Dann ist auch das Schweigen über die Schwester in V. 1-2 kein Problem." },
    { text: "Es ist keine Handschrift erhalten, in der die Schwester fehlt.",
      ergaenzt: "Die erhaltenen Handschriften sind viel jünger als die Erzählung. Eine Ergänzung könnte lange vorher entstanden sein.",
      anfang: "Damit fehlt ein äußerer Beleg. Die Hypothese stützt sich allein auf Beobachtungen am Text." }
  ]
};

const NOTIZ_SCHICHTEN = {
  frage: "Welches Indiz wiegt für euch am schwersten, und warum? Haltet es kurz fest, ihr braucht es in Station 6.",
  feld: "Am schwersten wiegt für uns …"
};

/* --------------------------------------------------------------------------
   Station 5: Hintergrundkarten (bild = Name der kleinen Zeichnung)
   -------------------------------------------------------------------------- */
const KARTEN = [
  {
    bild: "schwester", kurz: "Die Schwester",
    frage: "Warum könnte die Schwester ergänzt worden sein?",
    denkt: "Überlegt: Wie wirkt die Mutter, wenn sie ihr Kind einfach zurücklässt?",
    absaetze: [
      "<b>Das Bild der Mutter verändert sich.</b> Ohne V. 4 und V. 7-9 setzt sie ihr Kind aus und verschwindet aus der Handlung. Mit diesen Versen bleibt jemand aus der Familie in der Nähe, und sie erhält ihr Kind sogar zurück. Aus einer Frau, die ihr Kind aufgibt, wird eine Mutter, die alles für sein Überleben tut.",
      "<b>Mose bleibt mit seinem Volk verbunden.</b> Obwohl er am Hof des Pharao aufwächst, wird er zuerst von seiner hebräischen Mutter versorgt. Für spätere Generationen könnte das entscheidend gewesen sein: Der Anführer Israels sollte von Anfang an zu Israel gehören.",
      "<b>Die Forschung ist sich nicht einig.</b> Dass die Verse mit der Schwester später eingefügt wurden, ist vergleichsweise breit anerkannt. Andere betonen dagegen, dass sich Ex 1,1-2,10 als planvoll gestaltete Einheit lesen lässt. Die einen fragen [[diachron]] nach der Entstehung, die anderen eher [[synchron]] nach dem Zusammenhang des vorliegenden Textes. Beides schließt sich nicht aus."
    ],
    merke: "Eine Ergänzung ist kein Fehler. Sie zeigt, was späteren Menschen an der Erzählung wichtig war."
  },
  {
    bild: "korb", kurz: "Das Kind im Korb",
    frage: "Woher kommt das Motiv vom ausgesetzten Kind im Korb?",
    denkt: "Überlegt: Kennt ihr andere Geschichten, in denen ein ausgesetztes Kind später berühmt wird?",
    absaetze: [
      "Das [[Motiv]] vom ausgesetzten und geretteten Kind ist im Alten Orient verbreitet. Am bekanntesten ist die Legende über Sargon, der im 3. Jahrtausend v. Chr. König von Akkad in Mesopotamien war:"
    ],
    tabelle: [
      ["", "Sargon", "Mose"],
      ["Geburt", "Die Mutter bringt ihn heimlich zur Welt, den Vater kennt er nicht.", "Die Mutter versteckt ihn drei Monate, beide Eltern sind aus dem Stamm Levi."],
      ["Korb", "Schilfkorb, mit Bitumen (Asphalt) verschlossen", "Papyruskorb, mit Asphalt und Pech verklebt"],
      ["Wasser", "Der Fluss trägt ihn davon.", "Er liegt geschützt im Schilf am Ufer."],
      ["Rettung", "Akki, ein Bewässerer, zieht ihn auf wie einen Sohn.", "Die Tochter des Pharao nimmt ihn als Sohn an."],
      ["Später", "Er wird König.", "Er führt Israel aus Ägypten."]
    ],
    nachTabelle: [
      "<b>Was solche Erzählungen leisten:</b> Sie begründen im Nachhinein, warum gerade dieser Mensch zu Großem bestimmt war. Wer das Motiv kennt, erwartet bei Mose von Anfang an etwas Besonderes.",
      "<b>Vorsicht bei der Datierung:</b> Sargon selbst lebte im 3. Jahrtausend v. Chr., die erhaltenen Abschriften der Legende stammen aber erst aus dem 1. Jahrtausend v. Chr. Wann sie entstand und ob die biblischen Erzähler sie kannten und bewusst abwandelten, ist umstritten."
    ],
    merke: "Traditionsgeschichte und religionsgeschichtlicher Vergleich fragen, welche bekannten Motive ein Text aufnimmt und was er daraus macht."
  },
  {
    bild: "arche", kurz: "Korb und Arche",
    frage: "Warum heißt der Korb wie die Arche Noah?",
    denkt: "Überlegt: Was haben Noah und Mose gemeinsam?",
    absaetze: [
      "Das hebräische Wort <i>tevah</i> steht in der hebräischen Bibel nur an zwei Stellen: für die Arche in der Fluterzählung (Gen 6-9) und für den Korb des Mose (Ex 2,3.5). Nicht einmal die Bundeslade heißt so. Vermutlich stammt das Wort aus dem Ägyptischen.",
      "Äußerlich verbindet beide wenig: Die Arche ist riesig, der Korb winzig. Gerade deshalb wird das gleiche Wort meist als bewusste Verknüpfung verstanden, also als Fall von [[Intertextualität]]. Wer die eine Erzählung liest, soll an die andere denken.",
      "<b>Was die Verknüpfung bedeutet:</b> In beiden Erzählungen bedroht Wasser das Leben, und ein mit Pech abgedichteter Kasten schützt davor. Weder die Arche noch der Korb lassen sich steuern, die Geretteten sind also auf Hilfe angewiesen. Beide Male hängt an der Rettung Einzelner die Zukunft vieler: bei Noah die der Menschheit, bei Mose die Israels."
    ],
    merke: "Ein einziges seltenes Wort kann zwei Erzählungen miteinander verbinden."
  },
  {
    bild: "nil", kurz: "Rettung im Nil",
    frage: "Warum ist die Rettung ausgerechnet im Nil ironisch?",
    denkt: "Überlegt: Was hatte der Pharao kurz vorher befohlen? Lest dazu Ex 1,22.",
    absaetze: [
      "Der Pharao fürchtet, dass die Israeliten zu zahlreich werden. Er befiehlt, alle neugeborenen hebräischen Jungen in den Nil zu werfen (Ex 1,22). Die Mutter legt ihr Kind tatsächlich in den Nil, aber in einem schützenden Korb. Aus dem Ort des Todes wird der Ort der Rettung.",
      "Auch die Retterin überrascht: Ausgerechnet die Tochter des Pharao widersetzt sich dem Befehl ihres Vaters. In der heutigen Fassung bezahlt sie sogar die Mutter dafür, das Kind zu stillen (V. 9).",
      "Die Ironie geht weiter: Der Pharao wollte die Jungen töten und die Mädchen leben lassen. Doch gerade Frauen durchkreuzen seinen Plan, zuerst die Hebammen (Ex 1,15-21), dann die Mutter, die Schwester und seine eigene Tochter. So wächst an seinem Hof der Mann heran, der Israel aus Ägypten führen wird."
    ],
    merke: "Die Erzählung zeigt einen mächtigen Herrscher, dessen Plan an mutigen Menschen scheitert, die er unterschätzt."
  },
  {
    bild: "name", kurz: "Der Name Mose",
    frage: "Warum erklärt eine ägyptische Prinzessin den Namen mit einem hebräischen Wort?",
    denkt: "Überlegt: Für wen wurde diese Erzählung geschrieben, und welche Sprache verstanden diese Menschen?",
    absaetze: [
      "<b>Im Text:</b> Die Prinzessin leitet den Namen <i>Mosche</i> von <i>maschah</i> ab, „herausziehen“. Dass sie Hebräisch konnte, ist unwahrscheinlich. Die Erklärung richtet sich an ein Publikum, das Hebräisch versteht, und sagt deshalb mehr über die Erzähler als über die Prinzessin. Eine solche Herkunftserklärung heißt [[Ätiologie]].",
      "<b>Ein Wortspiel mit Tiefgang:</b> Genau genommen bedeutet die Form <i>Mosche</i> eher „der Herausziehende“ als „der Herausgezogene“. Das passt zu dem, was Mose später tut: Er führt sein Volk aus Ägypten heraus.",
      "<b>In der Forschung:</b> Oft wird der Name aus dem Ägyptischen erklärt. Dort steckt <i>mose</i> in Namen wie Thutmosis und bedeutet etwa „geboren“ oder „Kind“. Das ist aber umstritten: Manche halten den Namen aus sprachlichen Gründen für semitisch, also mit dem Hebräischen verwandt."
    ],
    merke: "Namenserklärungen in der Bibel sind oft Deutungen. Sie erzählen, was ein Mensch für andere bedeutet."
  }
];

/* --------------------------------------------------------------------------
   Station 6: Urteilen
   -------------------------------------------------------------------------- */
const URTEILEN = {
  urteil: {
    titel: "1. Euer Sachurteil",
    aufgabe: "<b>Beurteilt</b>, wie überzeugend die Hypothese ist, dass die Schwester später ergänzt wurde.",
    feld: "Wir halten die Hypothese für …"
  },
  stellung: {
    titel: "2. Eure Stellungnahme",
    aufgabe: "<b>Nehmt Stellung</b>: Verliert ein Bibeltext an Bedeutung, wenn er über lange Zeit gewachsen ist?",
    feld: "Aus unserer Sicht …",
    meinungen: [
      "„Wenn Menschen am Text weitergeschrieben haben, kann ich mich nicht mehr auf ihn verlassen.“",
      "„Gerade das Weiterschreiben zeigt, wie wichtig der Text den Menschen war.“",
      "„Wie der Text entstanden ist, spielt für mich keine Rolle. Es zählt, was heute dasteht.“"
    ]
  },
  hilfen: [
    "Für die Hypothese spricht vor allem, dass …",
    "Dagegen lässt sich einwenden, dass …",
    "Dieses Indiz wiegt schwerer, weil …",
    "Insgesamt halten wir die Hypothese für …, da …",
    "Offen bleibt, ob …"
  ],
  pruefliste: [
    "Beide Positionen werden mit Versen belegt.",
    "Die Argumente werden gewichtet, nicht nur aufgezählt.",
    "Es wird einbezogen, wie sich das Bild der Mutter und die Bindung an Israel verändern.",
    "Es wird deutlich, dass die Ergänzung eine Hypothese ist.",
    "Die eigene Stellungnahme wird begründet."
  ],
  erkenntnis: "Viele biblische Texte sind über Generationen gewachsen. Wer sie weitergab, hat sie nicht nur abgeschrieben, sondern auch gedeutet und für die eigene Zeit neu erzählt. Die Exegese macht diese Arbeit sichtbar. Ob ein Text heute etwas bedeutet, kann sie nicht entscheiden. Dafür braucht es euer begründetes Urteil.",
  erkenntnisGesperrt: "Erscheint, sobald ihr beide Texte geschrieben habt."
};

/* --------------------------------------------------------------------------
   Fachbegriffe: Im Text steht [[Begriff]] oder [[Begriff|andere Form]].
   Beim Antippen erscheint die Erklärung. Nicht in Quizantworten verwenden.
   -------------------------------------------------------------------------- */
const BEGRIFFE = {
  "Kohärenz": "Der innere Zusammenhang eines Textes. Ein kohärenter Text passt inhaltlich und sprachlich zusammen.",
  "Spannung": "Zwei Aussagen in einem Text passen nicht recht zueinander. Das kann auf verschiedene Entstehungsstufen hinweisen.",
  "Doppelung": "Etwas wird zweimal erzählt oder gesagt, ohne dass ein Grund dafür erkennbar ist.",
  "Hypothese": "Eine begründete Annahme, die geprüft werden kann, aber nicht bewiesen ist.",
  "Redaktion": "Die Überarbeitung eines vorhandenen Textes, etwa durch Auswählen, Ergänzen oder Umformulieren.",
  "Grundschicht": "Der älteste Textbestand, der sich vermutlich noch erschließen lässt.",
  "Motiv": "Ein wiederkehrendes Erzählelement, das in verschiedenen Texten vorkommt, zum Beispiel das ausgesetzte Kind.",
  "Intertextualität": "Die Beziehung zwischen Texten, etwa wenn ein Text durch ein Wort oder einen Satz an einen anderen erinnert.",
  "Ätiologie": "Eine Erzählung oder ein Satz, der erklärt, woher etwas kommt, zum Beispiel ein Name oder ein Brauch.",
  "diachron": "Durch die Zeit hindurch: Man untersucht, wie ein Text entstanden ist und sich verändert hat.",
  "synchron": "Auf einer Zeitebene: Man untersucht den Text so, wie er heute vorliegt."
};

/* --------------------------------------------------------------------------
   Station 7: Startbild des Zwischenquiz
   -------------------------------------------------------------------------- */
const QUIZ_START = {
  titel: "Zwischenquiz",
  frage: "Was wisst ihr schon über die historisch-kritische Exegese?",
  text: "Jetzt geht es nicht mehr nur um Mose, sondern um alle Arbeitsschritte, die ihr bisher kennt.",
  knopf: "Quiz starten",
  weg: [
    { titel: "Bisher", text: "Josephus, Zwei-Quellen-Theorie, leeres Grab, Nachrichtenkette, Mose" },
    { titel: "Jetzt", text: "Zwischenquiz: Was sitzt schon?" },
    { titel: "Danach", text: "Die Einheit geht weiter, zum Beispiel mit der feministischen Auslegung." }
  ]
};

/* --------------------------------------------------------------------------
   Station 7: Zwischenquiz zur bisherigen Einheit
   thema       Etikett über der Frage (woher kennen wir das?)
   richtig     die richtige Antwort
   falsch      drei falsche Antworten (die Reihenfolge wird gemischt)
   erklaerung  ein Satz, der nach jeder Antwort erscheint
   -------------------------------------------------------------------------- */
const QUIZ = [
  {
    thema: "Josephus",
    frage: "Ein Abschnitt über Jesus bei Josephus wurde vermutlich später christlich überarbeitet. Welcher Arbeitsschritt fragt nach dem ursprünglichen Wortlaut?",
    richtig: "Textkritik",
    falsch: ["Literarkritik", "Formgeschichte", "Redaktionsgeschichte"],
    erklaerung: "Die Textkritik fragt nach dem ursprünglichen Wortlaut und vergleicht dafür meist Handschriften. Bei Josephus hilft das kaum weiter, hier sprechen vor allem Inhalt und Stil für eine Überarbeitung."
  },
  {
    thema: "Zwei-Quellen-Theorie",
    frage: "Zu welchem Arbeitsschritt gehört die Zwei-Quellen-Theorie?",
    richtig: "Literarkritik",
    falsch: ["Textkritik", "Formgeschichte", "Traditionsgeschichte"],
    erklaerung: "Die Literarkritik fragt nach schriftlichen Quellen, hier nach Markus und der Logienquelle Q."
  },
  {
    thema: "Das leere Grab",
    frage: "Matthäus und Lukas verändern die Erzählung vom leeren Grab gegenüber Markus. Welcher Arbeitsschritt fragt nach ihrer Absicht?",
    richtig: "Redaktionsgeschichte",
    falsch: ["Textkritik", "Formgeschichte", "Literarkritik"],
    erklaerung: "Die Redaktionsgeschichte fragt, wie und warum jemand seine Vorlage bearbeitet hat."
  },
  {
    thema: "Textsorten",
    frage: "Welcher Arbeitsschritt fragt nach der Textsorte und dem „Sitz im Leben“?",
    richtig: "Formgeschichte",
    falsch: ["Traditionsgeschichte", "Literarkritik", "Textkritik"],
    erklaerung: "Die Formgeschichte bestimmt die Textsorte und fragt, in welcher Situation sie gebraucht wurde."
  },
  {
    thema: "Mose und Sargon",
    frage: "Die Geschichte vom ausgesetzten Kind ähnelt der Legende über Sargon von Akkad. Welcher Arbeitsschritt untersucht so etwas?",
    richtig: "Traditionsgeschichte",
    falsch: ["Redaktionsgeschichte", "Textkritik", "Formgeschichte"],
    erklaerung: "Die Traditionsgeschichte fragt, welche älteren Motive und Vorstellungen ein Text aufnimmt."
  },
  {
    thema: "Die Aussetzung des Mose",
    frage: "In Ex 2 wirkt Mose wie das erste Kind, trotzdem gibt es eine ältere Schwester. Wie nennt man so etwas in der Literarkritik?",
    richtig: "Eine Spannung im Text",
    falsch: ["Eine Übersetzungsvariante", "Ein Sitz im Leben", "Eine Redaktion"],
    erklaerung: "Wenn zwei Aussagen nicht recht zusammenpassen, spricht die Literarkritik von einer Spannung."
  },
  {
    thema: "Die Nachrichtenkette",
    frage: "In der Nachrichtenkette („Mittwoch fällt die Schule aus“) stützt sich jede Nachricht auf die vorherige. Welcher Arbeitsschritt fragt, wer von wem übernommen hat?",
    richtig: "Literarkritik",
    falsch: ["Formgeschichte", "Traditionsgeschichte", "Textkritik"],
    erklaerung: "Die Literarkritik untersucht, welcher Text welchen anderen als Vorlage benutzt hat."
  },
  {
    thema: "Was Exegese nicht ist",
    frage: "Was ist die historisch-kritische Exegese laut unserem Arbeitsblatt nicht?",
    richtig: "Selbst schon Deutung",
    falsch: [
      "Eine wissenschaftliche Methode",
      "An Universitäten verbreitet",
      "Ein Weg, Texte in ihrem Zusammenhang zu verstehen"
    ],
    erklaerung: "Die Exegese klärt, was ein Text in seinem Zusammenhang sagt, sie ist aber nicht selbst schon Deutung."
  }
];

/* Satz zur Einordnung am Ende: gilt ab der angegebenen Punktzahl. */
const EINORDNUNG = [
  {
    ab: 8,
    text: "Alles richtig. Ihr könnt die Arbeitsschritte sicher unterscheiden."
  },
  {
    ab: 6,
    text: "Ihr kennt die Arbeitsschritte gut. Schaut euch die übrigen Fragen noch einmal an."
  },
  {
    ab: 4,
    text: "Eine gute Grundlage. Ein Blick auf eure Arbeitsblätter hilft, die Arbeitsschritte klarer zu trennen."
  },
  {
    ab: 0,
    text: "Die Arbeitsschritte liegen nah beieinander. Geht sie mit euren Arbeitsblättern noch einmal durch und versucht es erneut."
  }
];
