// The chord panel's Beginner wording (no DOM): a chord type, a chord's job, a move's name and an outside chord's
// heading, each in words a first-year student has, and each still true (requirement LVL-3, finding K35). A term the
// level has not got (audit.json, beginner_jargon) appears in none of them; tests/plainWords.test.ts holds that.

export const PLAIN_FN: Record<string, string> = {
  tonic: 'Restful: home, or a stand-in for it.', subdominant: 'Moves away from home.',
  dominant: 'The tension chord: it pulls you home.',
};
/** a move's standard name in a beginner's words: [the term, said when it lands on home, said when it lands elsewhere];
 *  each pattern anchored to its exact term, and "home" said only of the key's home chord */
export const PLAIN_TERM: [RegExp, string, string][] = [
  [/^Authentic cadence/, 'Home: the strongest ending', 'A strong pull: the tension resolves'],
  [/^Deceptive resolution/, 'Surprise: it steps up instead', 'Surprise: it steps up instead'],
  [/^Deceptive/, 'Surprise: sounds like home, but isn’t', 'Surprise: sounds like home, but isn’t'],
  [/^(Plagal|Minor plagal) cadence/, 'The “amen” ending: a soft way home', 'The “amen” move: a soft landing'],
  [/^Plagal motion/, 'The “amen” move: a soft landing', 'The “amen” move: a soft landing'],
  [/^Secondary dominant/, 'Its own pull chord', 'Its own pull chord'],
  [/^Tritone substitute/, 'A jazz pull from a half step above', 'A jazz pull from a half step above'],
  // (an applied ii–V lands on some other key's V, which here may be IV or home itself: it is named by its root motion, RSA1)
  [/^Minor ii–V, applied/, 'Falls a 5th: a strong, natural move', 'Falls a 5th: a strong, natural move'],
  [/^The ii–V|^Predominant to dominant|^Minor ii–V$/, 'The run-up to the tension chord', 'The run-up to the tension chord'],
  [/^Descending fifth|^Down a 5th/, 'Falls a 5th: a strong, natural step', 'Falls a 5th: a strong, natural step'],
  [/^Tonic to (subdominant|predominant|minor dominant)/, 'Leaving home', 'Leaving home'],
  [/^Relative (major|minor)$/, 'Its relative: most notes shared, other mood', 'Its relative: most notes shared, other mood'],
  [/^Relative step/, 'A close neighbor: two notes shared', 'A close neighbor: two notes shared'],
  [/^Suspension|^Sus dominant/, 'A held note settles', 'A held note settles'],
  [/^Leading-tone (chord|triad|seventh|diminished|7th)/, 'Steps up into home', 'Steps up into the next chord'],
  [/^Leading-tone exchange/, 'Swap one note: a close neighbor', 'Swap one note: a close neighbor'],
  [/^Parallel (major|minor)/, 'Same root, other mood', 'Same root, other mood'],
  [/^Backdoor|^Mixolydian cadence|^Subtonic cadence/, 'The rock way home: from a step below', 'Up a whole step, rock style'],
  [/^Aeolian rise/, 'Up a whole step, rock style', 'Up a whole step, rock style'],
  [/^To the dominant/, 'Straight to the tension chord', 'Straight to the tension chord'],
  [/^Up a 5th/, 'Rises a 5th: a soft, light step', 'Rises a 5th: a soft, light step'],
  [/^Up a 4th/, 'Up a 4th, onto home', 'Up a 4th: a step away'],
  [/^(Up|Down) a (whole|half) step/, 'One step along', 'One step along'], [/^Tonic substitute/, 'Almost home', 'Almost home'],
  [/^Line cliché/, 'One voice walks inside the chord', 'One voice walks inside the chord'],
  [/^Pachelbel step/, 'A step from Pachelbel’s Canon', 'A step from Pachelbel’s Canon'],
  [/^Within the predominant/, 'Same job, one more step before the tension chord', 'Same job, one more step before the tension chord'],
  [/^Rock cadence/, 'Down to IV, the rock way (V–IV–I)', 'Down to IV, the rock way (V–IV–I)'],
  [/^Natural-minor v/, 'Back home, gently', 'Back home, gently'],
  [/^Step up/, 'One step up', 'One step up'],
  // a half-step move (one note, one fret), whatever the two chord types are called
  [/ ↔ |^Altered 5th/, 'One note moves a half step', 'One note moves a half step'],
  [/^L \(/, 'Swap one note: a close neighbor', 'Swap one note: a close neighbor'],
  [/^Modal mixture/, 'Turns minor: a darker step', 'Turns minor: a darker step'],
  [/^Borrowed/, 'A darker chord, borrowed from the minor', 'A darker chord, borrowed from the minor'],
  [/^Dominant 7th$/, 'The tension chord pulls home', 'Its own pull chord'],
  [/^German augmented 6th/, 'A jazz pull from a half step above', 'A jazz pull from a half step above'],
  [/^Neapolitan to dominant/, 'On to the tension chord', 'On to the tension chord'],
  [/^Dorian IV back/, 'Back home from the bright IV', 'Back home from the bright IV'],
  [/^Passing chord/, 'A passing chord between two others', 'A passing chord between two others'],
];
/** a chord type in a beginner's words (K35): what it sounds like and where it is met, with no term the level has
 *  not got (tritone, the mode names, numerals in a sentence). Each line is true of the type in any key; where no
 *  plain line would be, none is shown. The standard line is Intermediate's */
export const PLAIN_USE: Record<string, string> = {
  '': 'Bright and stable: the chord a major key is built on.',
  m: 'The darker twin: the chord a minor key is built on.',
  '7': 'Restless: it wants to move on, most often to the chord a 5th below. The three chords of a blues.',
  maj7: 'Soft and open: a gentle, jazzy major chord.',
  m7: 'Mellow: a softer minor chord, at home in jazz, funk and soul.',
  sus4: 'No 3rd: neither major nor minor. Its 4th usually falls a half step, and the chord becomes major.',
  sus2: 'No 3rd, open and airy: rock and pop guitar.',
  '6': 'A sweet major chord: swing endings and old pop.',
  m6: 'A minor chord with an added 6th: bittersweet, a jazz sound.',
  add9: 'A major chord with one added note, the 9th: shimmering pop guitar.',
  '°': 'Tense and unstable: it does not rest, it leads on to another chord.',
  'ø7': 'Dark and tense: in a minor key it starts the run-up to home.',
  '°7': 'Very tense: a passing chord between two others, not one to rest on.',
  '+': 'Unsettled: one note is pushed up, a step toward the next chord.',
  '9': 'A dominant 7th with one more note on top: funk, soul, blues.',
  maj9: 'Lush: a jazz and soul home chord.',
  m9: 'Smooth: jazz and R&B minor.',
  '7♭9': 'Very tense: it pulls hard toward a minor chord a 5th below.',
  '13': 'A big, rich dominant 7th: big band and jazz.',
};
/** the one type name a beginner is given the plainer of its two standard names for */
export const PLAIN_NAME: Record<string, string> = { 'ø7': 'minor 7th flat 5 (m7♭5)' };
/** why a chord from outside the key matters, in a beginner's words: the heading of its first reading */
export const plainHead = (head: string, tonic: string) =>
  /^Borrowed ♭|^Minor iv$|^Mixolydian v$/.test(head) ? `Borrowed from ${tonic} minor` : head === 'Dorian IV' ? `Borrowed from ${tonic} major`
    : head === 'Parallel minor' ? 'Home, turned minor' : head === 'Picardy third' ? 'Home, turned major' : head === 'Neapolitan' ? 'A half step above home'
      : head === 'The minor key’s dominant' ? 'The minor key’s tension chord' : head;
export const plainTerm = (t: string, home = false) => { const p = PLAIN_TERM.find(([re]) => re.test(t)); return p ? p[home ? 1 : 2] : t; };
