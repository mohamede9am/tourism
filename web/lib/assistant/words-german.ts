/** German has its own list: "die", "war" and "hat" say nothing in a German question and much in an English one. */
export const GERMAN_STOP = new Set(
  (
    'der die das den dem des ein eine einen einem einer eines und oder aber ist sind war waren sein wird werden wurde ' +
    'ich du er sie es wir ihr mich mir uns ihnen ihre ihren ihrem ihrer mein meine meinen meiner unser unsere unseren ' +
    'was wer wen wem wie wann wo wohin woher warum welche welcher welches welchen welchem ob als wenn dass daruber ' +
    'in im an am auf aus bei beim bis fur mit nach von vom vor zu zum zur uber unter um durch ohne gegen ins ans ums ' +
    'diese dieser dieses diesen diesem alle alles jede jeder jedes ' +
    'hat habe haben hatte kann kannst konnen konnte muss mussen soll sollte will mochte mochten darf durfen gibt geben ' +
    'nicht kein keine ja nein auch nur noch schon sehr so da dann hier dort man sich etwas mal bitte viel viele mehr ' +
    'brauche brauchen braucht brauch lohnt gut gute beste besten empfehlen empfehlung findet gehen geht ' +
    'fuhrt fuhren sehen sieht'
  ).split(' '),
);

/** Different words for one thing, after stemming: how people ask on the left, how the pages say it on the right. */
export const GERMAN_SAME: Readonly<Record<string, string>> = {
  kost: 'preis',
  kostet: 'preis',
  teu: 'preis',
  tourpreis: 'preis',
  gesamtpreis: 'preis',
  geoffnet: 'offnung',
  offn: 'offnung',
  offnet: 'offnung',
  offnungszeit: 'offnung',
  uhrzeit: 'offnung',
  ticket: 'eintritt',
  eintrittskart: 'eintritt',
  eintrittspreis: 'eintritt',
  inklusiv: 'enthalt',
  inbegriff: 'enthalt',
  leistung: 'enthalt',
  zahl: 'bezahl',
  zahlung: 'bezahl',
  buchung: 'buch',
  buchbar: 'buch',
  reservier: 'buch',
  stornierung: 'stornier',
  absag: 'stornier',
  abholung: 'abhol',
  abgeholt: 'abhol',
  transf: 'abhol',
  ausflug: 'tour',
  tagesausflug: 'tour',
  tagestour: 'tour',
  fuhrung: 'tour',
  fremdenfuhr: 'guid',
  reiseleit: 'guid',
  reisefuhr: 'guid',
  deutschsprachig: 'sprach',
  deutsch: 'sprach',
  sprech: 'sprach',
  visa: 'visum',
  visumfrei: 'visum',
  einreis: 'visum',
  sicherheit: 'sich',
  gefahrlich: 'sich',
  kriminalitat: 'sich',
  giza: 'gizeh',
  giseh: 'gizeh',
  saqqara: 'sakkara',
};

/** Cuts the endings of cases and plurals, so "Pyramiden" meets "Pyramide" and "großes" meets "großen". */
export const germanStem = (word: string): string =>
  word.length < 5 ? word : word.replace(/(?<=.{3})(ern|en|er|em|es|e|s|n)$/, '');
