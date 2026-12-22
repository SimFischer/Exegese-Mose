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
      warum: "Wer nur V. 1-3 liest, hält Mose für das erste Kind seiner Eltern. In V. 4 steht aber auf einmal eine Schwester am Ufer. Sie ist alt genug, um allein Wache zu halten und mit einer Prinzessin zu sprechen. Nach Ex 7,7 ist auch sein Bruder Aaron drei Jahre älter. Beides passt nicht glatt zum Anfang. So etwas nennt die Literarkritik eine Spannung.",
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
      warum: "Fast derselbe Satz steht mehrmals in Gen 1: Gott „sah, dass es gut war“. Wer die Schöpfungserzählung kennt, hört sie hier mit. Dann heißt der Satz mehr als „Was für ein hübsches Kind“. Er kann andeuten: Mit diesem Kind beginnt etwas Neues. Der Text greift also eine bekannte Formulierung auf und gibt ihr einen neuen Ort.",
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
      warum: "Für einen gewöhnlichen Korb gibt es im Hebräischen andere Wörter. <i>Tevah</i> kommt in der hebräischen Bibel nur in zwei Erzählungen vor: hier und bei der Arche Noah (Gen 6-9). Auch die Arche wird mit Pech abgedichtet (Gen 6,14). Das ist kaum Zufall. Beide Male wird Leben mitten im gefährlichen Wasser bewahrt.",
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
      warum: "Der Mann, die Frau und das Kind werden in V. 1-2 der Reihe nach eingeführt. Die Schwester nicht. Der Text tut so, als wäre sie schon bekannt, dabei klang es eben noch so, als wäre Mose das erste Kind. Außerdem hält die Handlung kurz an: Das Kind liegt im Schilf, und die Schwester steht nur da und wartet. Wozu sie gebraucht wird, zeigt sich erst in V. 7.",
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
    ruhig: "Eine neue Figur tritt auf, sie wird aber klar vorgestellt: die Tochter des Pharao mit ihren Dienerinnen. Auch der Grund für ihr Kommen steht da, sie will sich waschen. Der Korb liegt dort, wo die Mutter ihn in V. 3 abgelegt hat. V. 5 schließt gut an V. 3 an."
  },
  {
    nr: 6,
    text: "Und sie öffnete ihn und erblickte das Kind, und sieh, es war ein weinender Knabe. Da hatte sie Mitleid mit ihm und sagte: Das ist eines von den Kindern der Hebräer.",
    szene: ["tochter-pharao", "korb"],
    erklaerung: "Sie hat Mitleid und erkennt ein hebräisches Kind.",
    schicht: "grund",
    stolperstein: null,
    ruhig: "Der Satz führt V. 5 direkt weiter: Der Korb wird geholt, geöffnet, das Kind weint, die Prinzessin hat Mitleid. Dass sie ein hebräisches Kind erkennt, passt zum Befehl des Pharao in Ex 1,22. Inhaltlich ist das mutig, aber der Text hat hier keinen Bruch."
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
      warum: "Drei Dinge fallen auf. Erstens stand sie eben noch „in einiger Entfernung“, jetzt spricht sie direkt mit der Königstochter. Zweitens fragt niemand, wer sie ist und woher sie von dem Kind weiß. Drittens hat ihr Vorschlag genau eine Wirkung: Er bringt die Mutter zurück, die nach V. 3 aus der Erzählung verschwunden war. Merkt euch die Frage: Was wäre, wenn sie hier nichts sagen würde?",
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
    ruhig: "V. 8 setzt die Szene aus V. 7 fort: Auf den Vorschlag folgt die Antwort. Dass die Schwester ausgerechnet die Mutter holt, ist zwar erstaunlich, der Stolperstein liegt aber schon in ihrem Vorschlag in V. 7."
  },
  {
    nr: 9,
    text: "Und die Tochter des Pharao sprach zu ihr: Nimm dieses Kind mit dir und stille es für mich, und ich werde dir deinen Lohn geben. Da nahm die Frau das Kind und stillte es.",
    szene: ["amme-szene"],
    erklaerung: "Die Mutter wird sogar dafür bezahlt, ihr eigenes Kind zu stillen.",
    schicht: "ergaenzung",
    stolperstein: null,
    ruhig: "Die Mutter wird sogar dafür bezahlt, ihr eigenes Kind zu stillen. Das ist überraschend und ein bisschen komisch, aber kein Bruch im Text. V. 9 führt zu Ende, was die Schwester in V. 7 angestoßen hat."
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
      warum: "Warum sollte eine ägyptische Prinzessin einen Namen auf Hebräisch erklären? Viele Forschende halten „Mose“ für einen ägyptischen Namen, wie in Thutmosis. Das Wortspiel funktioniert nur für Menschen, die Hebräisch verstehen, also für die Leserinnen und Leser der Erzählung. Vermutlich wurde der Name nachträglich gedeutet.",
      schritt: "Literarkritik / Redaktion"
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
  4: "<b>Prüft</b>, ob die Erzählung ohne die Schwester noch funktioniert. <b>Ordnet</b> danach die Aussagen zu.",
  5: "<b>Informiert</b> euch über die Hintergründe. Überlegt bei jeder Karte zuerst selbst und dreht sie dann um.",
  6: "<b>Erläutert</b>, welche Wirkung die mögliche Ergänzung auf das Bild der Mutter und auf Mose hat.",
  7: "<b>Beantwortet</b> acht Fragen zu allem, was ihr in der Einheit zur historisch-kritischen Exegese gelernt habt."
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
  wahlFrage: "Welche Erklärung passt am besten zu euren Beobachtungen?",
  wahl: [
    { text: "Beim Abschreiben ist ein Fehler passiert.", antwort: "Abschreibfehler betreffen meist einzelne Buchstaben, Wörter oder Zeilen. Danach fragt die Textkritik. Hier geht es aber um eine ganze Figur mit einer eigenen kleinen Handlung." },
    { text: "Die Schwester stand von Anfang an in der Erzählung.", antwort: "Das ist möglich und lässt sich nicht ausschließen. Dann bleibt aber offen, warum sie nicht eingeführt wird und warum Mose zuerst wie das erste Kind wirkt. Welche Erklärung löst beides?" },
    { text: "Die Schwester wurde erst später in die Erzählung eingefügt.", richtig: true, antwort: "Diese Vermutung erklärt beide Beobachtungen: Eine ältere Erzählung kannte nur die Eltern und das Kind. Später hat jemand die Schwester und die Amme ergänzt. So sehen es auch viele Forschende." }
  ],
  geschafft: "Ihr habt selbst eine literarkritische Vermutung entwickelt. Jetzt könnt ihr sie testen: In Station 4 lässt sich die Schicht mit der Schwester ausblenden."
};

/* --------------------------------------------------------------------------
   Station 4: Schichten
   ort: "bleibt" (funktioniert noch) oder "fehlt" (geht verloren)
   -------------------------------------------------------------------------- */
const HYPOTHESE = "<b>Achtung:</b> Das ist eine Hypothese. Ob die Schwester wirklich später ergänzt wurde, lässt sich nicht beweisen. Die Literarkritik arbeitet mit begründeten Vermutungen.";

const AUSSAGEN = [
  { text: "Das Kind wird aus der Gefahr gerettet.", ort: "bleibt", tipp: "Lest V. 3, 5 und 6 hintereinander.", grund: "Die Mutter legt es ins Schilf, die Tochter des Pharao findet es. V. 5 schließt direkt an V. 3 an." },
  { text: "Jemand aus der Familie behält das Kind im Blick.", ort: "fehlt", tipp: "Wer steht am Ufer, und in welchem Vers?", grund: "Das erzählt nur V. 4. Ohne ihn bleibt das Kind allein im Schilf zurück, und die Mutter wirkt härter." },
  { text: "Die Tochter des Pharao hat Mitleid und nimmt das Kind als Sohn an.", ort: "bleibt", tipp: "Schaut in V. 6 und V. 10.", grund: "Ihr Mitleid steht in V. 6, die Annahme als Sohn in V. 10. Beides gehört zur Grundschicht." },
  { text: "Mose verbringt seine erste Zeit bei seiner eigenen Mutter.", ort: "fehlt", tipp: "Wer stillt das Kind, und in welchem Vers?", grund: "Die Mutter kommt nur durch V. 7-9 zurück. Ohne sie verliert Mose früh die Verbindung zu seiner Familie und seinem Volk." },
  { text: "Der Name Mose wird erklärt.", ort: "bleibt", tipp: "Schaut in V. 10.", grund: "Die Namenserklärung steht in V. 10 und braucht die Schwester nicht." },
  { text: "Es ist klar, wer in V. 10 mit „sie brachte es der Tochter des Pharao“ gemeint ist.", ort: "fehlt", tipp: "Blendet die Schicht aus und lest V. 6 und V. 10 hintereinander. Wer ist „sie“?", grund: "Ohne V. 9 fehlt die Frau, die das Kind bringt. Deshalb rechnen manche Forschende auch den Anfang von V. 10 zur Ergänzung. Hier hat unsere einfache Aufteilung also selbst eine Schwachstelle." }
];

const MERKSATZ = "Literarkritik sucht nach Spannungen, Brüchen und Wiederholungen im Text und fragt, ob ein Text in mehreren Schritten gewachsen ist. Ihre Ergebnisse sind begründete Hypothesen.";

const NOTIZ_SCHICHTEN = {
  frage: "Was verändert sich für euch am stärksten, wenn die Schwester fehlt? Haltet es kurz fest, ihr braucht es in Station 6.",
  feld: "Ohne die Schwester …"
};

/* --------------------------------------------------------------------------
   Quellen: nur geprüfte Angaben. In den Karten über das Kürzel genannt.
   -------------------------------------------------------------------------- */
const QUELLEN = {
  schmid: "Konrad Schmid: Moses Geburt und ihr literarisches Nachleben. In: Walter Bührer (Hg.): Schriftgelehrte Fortschreibungs- und Auslegungsprozesse (FAT II/108), Tübingen 2019, S. 159-177.",
  gerhards: "Meik Gerhards: Die Aussetzungsgeschichte des Mose (WMANT 109), Neukirchen-Vluyn 2006, vorgestellt von Reinhard Achenbach in: Theologische Literaturzeitung 7/2008, Sp. 790-791.",
  obiorah: "M. J. Obiorah / N. C. Okafor: Moses’ mother in Exodus 2:1-10. In: Acta Theologica 40/1 (2020), S. 83-101, hier S. 87.",
  sargon: "Text der Legende nach George A. Barton: Archaeology and the Bible, 3. Auflage, Philadelphia 1920, S. 310 (online: Internet Ancient History Sourcebook, Fordham University).",
  spoelstra: "Joshua J. Spoelstra: Hebrew tevah. In: Journal for Semitics 23/2i (2014), S. 484-499, hier S. 484-485.",
  gertz: "Jan Christian Gertz: Mose. In: WiBiLex, Das wissenschaftliche Bibellexikon im Internet, 2008.",
  schneider: "Thomas Schneider: Moses’ Name Is Semitic, Not Egyptian. In: TheTorah.com, 2026."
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
      "<b>Die Mutter erscheint in einem anderen Licht.</b> Ohne V. 4 und V. 7-9 setzt sie ihr Kind aus und verschwindet aus der Erzählung. Mit diesen Versen bleibt jemand aus der Familie in der Nähe, und sie bekommt ihr Kind zurück. Sie ist keine Frau, die ihr Kind aufgibt, sondern eine Mutter, die alles tut, damit es überlebt.",
      "<b>Mose bleibt mit seinem Volk verbunden.</b> Er wächst zwar am Hof des Pharao auf, wird aber zuerst von seiner hebräischen Mutter versorgt. Für spätere Leserinnen und Leser war das wichtig, weil Mose der Anführer Israels wird.",
      "<b>Was sagt die Forschung?</b> Konrad Schmid hält es für vergleichsweise breit anerkannt, dass Ex 2,4.7-10a später eingefügt wurde. Meik Gerhards ordnet fast dieselben Verse einer Bearbeitung zu und verbindet sie mit den mutigen Hebammen in Ex 1,15-20. Beweisen lässt sich das nicht, denn eine Fassung ohne die Schwester ist nicht erhalten."
    ],
    merke: "Eine Ergänzung ist kein Fehler. Sie zeigt, was späteren Menschen an der Erzählung wichtig war.",
    quellen: ["schmid", "gerhards", "obiorah"]
  },
  {
    bild: "korb", kurz: "Das Kind im Korb",
    frage: "Woher kommt das Motiv vom ausgesetzten Kind im Korb?",
    denkt: "Überlegt: Kennt ihr andere Geschichten, in denen ein ausgesetztes Kind später berühmt wird?",
    absaetze: [
      "Ähnliche Geschichten gibt es im Alten Orient. Am bekanntesten ist die Legende über Sargon, der im 3. Jahrtausend v. Chr. König von Akkad in Mesopotamien war:"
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
      "Solche Geschichten erzählen: Aus einem bedrohten Kind wird ein besonderer Mensch. Meik Gerhards hält es für plausibel, dass die biblischen Erzähler die Legende kannten und bewusst abwandelten. Sicher ist das nicht."
    ],
    merke: "Traditionsgeschichte und religionsgeschichtlicher Vergleich fragen, welche bekannten Motive ein Text aufnimmt und was er daraus macht.",
    quellen: ["sargon", "gerhards"]
  },
  {
    bild: "arche", kurz: "Korb und Arche",
    frage: "Warum heißt der Korb wie die Arche Noah?",
    denkt: "Überlegt: Was haben Noah und Mose gemeinsam?",
    absaetze: [
      "Das hebräische Wort <i>tevah</i> steht in der hebräischen Bibel nur an zwei Stellen: für die Arche in der Fluterzählung (Gen 6-9) und für den Korb des Mose (Ex 2,3.5). Nicht einmal die Bundeslade heißt so. Vermutlich stammt das Wort aus dem Ägyptischen.",
      "Eigentlich haben beide wenig gemeinsam: Die Arche ist riesig, der Korb winzig. Gerade deshalb gilt das gleiche Wort als bewusste Verbindung. Wer die eine Erzählung liest, soll an die andere denken.",
      "<b>Die Gemeinsamkeiten:</b> Wasser bedroht das Leben. Ein mit Pech abgedichteter Kasten schützt davor. Weder die Arche noch der Korb lassen sich steuern, die Geretteten sind auf Hilfe angewiesen. Und beide Male geht es nach der Rettung für viele weiter: bei Noah für die Menschheit, bei Mose für Israel."
    ],
    merke: "Ein einziges seltenes Wort kann zwei Erzählungen miteinander verbinden.",
    quellen: ["spoelstra"]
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
    merke: "Die Erzählung zeigt einen mächtigen Herrscher, dessen Plan an mutigen Menschen scheitert, die er unterschätzt.",
    quellen: ["Bibelstellen: Ex 1,15-22 und Ex 2,1-10."]
  },
  {
    bild: "name", kurz: "Der Name Mose",
    frage: "Warum erklärt eine ägyptische Prinzessin den Namen mit einem hebräischen Wort?",
    denkt: "Überlegt: Für wen wurde diese Erzählung geschrieben, und welche Sprache verstanden diese Menschen?",
    absaetze: [
      "<b>Im Text:</b> Die Prinzessin leitet den Namen <i>Mosche</i> von <i>maschah</i> ab, „herausziehen“. Dass sie Hebräisch konnte, ist unwahrscheinlich. Die Erklärung richtet sich an die hebräischen Leserinnen und Leser. Sie sagt mehr über die Erzähler als über die Prinzessin.",
      "<b>Ein Wortspiel mit Tiefgang:</b> Genau genommen bedeutet die Form <i>Mosche</i> eher „der Herausziehende“ als „der Herausgezogene“. Das passt zu dem, was Mose später tut: Er führt sein Volk aus Ägypten heraus.",
      "<b>In der Forschung:</b> Oft wird der Name aus dem Ägyptischen erklärt. Dort steckt <i>mose</i> in Namen wie Thutmosis und bedeutet etwa „geboren“ oder „Kind“. Das ist aber umstritten: Der Ägyptologe Thomas Schneider hält den Namen aus sprachlichen Gründen für semitisch."
    ],
    merke: "Namenserklärungen in der Bibel sind oft Deutungen. Sie erzählen, was ein Mensch für andere bedeutet.",
    quellen: ["gertz", "schneider"]
  }
];

/* --------------------------------------------------------------------------
   Station 6: Erläutern
   -------------------------------------------------------------------------- */
const ERLAEUTERN = {
  feld: "Schreibt hier euren Text …",
  hilfen: [
    "Ohne V. 4 und V. 7-9 wirkt die Mutter …",
    "Durch die mögliche Ergänzung erscheint sie dagegen …",
    "Das erkennt man an V. …, denn …",
    "Für Mose bedeutet das, dass …",
    "Für spätere Leserinnen und Leser könnte das wichtig gewesen sein, weil …"
  ],
  pruefliste: [
    "Wir vergleichen das Bild der Mutter mit und ohne Schwester.",
    "Wir erklären, was sich für Mose und sein Volk ändert.",
    "Wir belegen unsere Aussagen mit Versen.",
    "Wir machen deutlich, dass die Ergänzung eine Vermutung ist."
  ]
};

/* --------------------------------------------------------------------------
   Station 7: Einstieg ins Quiz
   -------------------------------------------------------------------------- */
const QUIZ_START = {
  titel: "Rückblick auf die ganze Einheit",
  text: "Bis hierher ging es um Mose. Die Literarkritik ist aber nur einer von mehreren Arbeitsschritten der historisch-kritischen Exegese. Das Quiz führt euch deshalb noch einmal durch die ganze Einheit. Über jeder Frage steht, zu welchem Thema sie gehört.",
  themen: "Das kommt vor:"
};

/* --------------------------------------------------------------------------
   Station 7: Quiz zur ganzen Einheit
   thema       Etikett über der Frage (woher kennen wir das?)
   richtig     die richtige Antwort
   falsch      drei falsche Antworten (die Reihenfolge wird gemischt)
   erklaerung  ein Satz, der nach jeder Antwort erscheint
   -------------------------------------------------------------------------- */
const QUIZ = [
  {
    thema: "Josephus",
    frage: "Welcher Arbeitsschritt fragt nach dem ursprünglichen Wortlaut eines Textes, zum Beispiel bei den späteren christlichen Einfügungen bei Josephus?",
    richtig: "Textkritik",
    falsch: ["Literarkritik", "Formgeschichte", "Redaktionsgeschichte"],
    erklaerung: "Die Textkritik vergleicht Handschriften und fragt, welcher Wortlaut der ursprüngliche ist."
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

const AUSBLICK = "Ist euch aufgefallen, wer in dieser Geschichte handelt? Fast nur Frauen. Darum geht es in der nächsten Stunde.";
