/* ============================================================

 week.js — THIS IS THE ONLY FILE YOU CHANGE EACH WEEK.

Rules of thumb:

 - Anything you leave empty ("" or []) disappears from the page.

 - Delete a whole section (set it to null) and it disappears too.

 - Keep the commas and quote marks exactly where they are.

 - Apostrophes inside text are fine. Quotation marks inside text
   need a backslash in front, like this: \"Come and see.\"

============================================================ */

const WEEK = {

/* --------------------------------------------------------
THE HEADER
-------------------------------------------------------- */

 date: "December 6, 2026",

 season: "The Second Sunday of Advent",

 title: "Keeping Watch in the Night",

 preacher: "Pastor Joshua Brown",

/* --------------------------------------------------------
THE PSALM

 Each verse has a number, a first half (a), and a second
 half (b). The asterisk between them is added for you.

-------------------------------------------------------- */

psalm: {
 reference: "Psalm 85:1-2, 8-13",
 rubric: "Read together, the whole room, unhurried.",
 verses: [
  { n: 1, a: "You have been gracious to your land, O LORD,",
   b: "you have restored the good fortune of Jacob." },

  { n: 2, a: "You have forgiven the iniquity of your people",
   b: "and blotted out all their sins." },

  { n: 8, a: "I will listen to what the LORD God is saying,",
   b: "for he is speaking peace to his faithful people and to those who turn their hearts to him." },

  { n: 9, a: "Truly, his salvation is very near to those who fear him,",
   b: "that his glory may dwell in our land." },

  { n: 10, a: "Mercy and truth have met together;",
   b: "righteousness and peace have kissed each other." },

  { n: 11, a: "Truth shall spring up from the earth,",
   b: "and righteousness shall look down from heaven." },

  { n: 12, a: "The LORD will indeed grant prosperity,",
   b: "and our land will yield its increase." },

  { n: 13, a: "Righteousness shall go before him,",
   b: "and peace shall be a pathway for his feet." }

 ]
},

/* --------------------------------------------------------
SONGS

 Just a title, and optionally the lyrics you want printed.
 "lyrics" is optional — delete the whole lyrics block for a
 song and only the title will show.
-------------------------------------------------------- */

 songs: [
{
 title: "Abide",
 lyrics: [
  { label: "Verse 1", lines: [
   "For my waking breath, for my daily bread",
   "I depend on you, I depend on you",
   "For the sun to rise, for my sleep at night",
   "I depend on You, I depend on You"
 ]},
  { label: "Chorus", lines: [
   "You're the way, the truth and the life",
   "You're the well that never runs dry",
   "I'm the branch and You are the vine",
   "Draw me close and teach me to abide"
 ]},
  { label: "Verse 2", lines: [
   "Where the Spirit leads as I'm following",
   "I depend on You, I depend on You",
   "For the victories still in front of me",
   "I depend on You, I depend on You"
 ]},
  { label: "Chorus 2", lines: [
   "You're the way, the truth and the life",
   "You're the well that never runs dry",
   "I'm the branch and You are the vine",
   "Draw me close and teach me to abide",
   "Be my strength, my song in the night",
   "Be my all, my treasure, my prize",
   "I am Yours forever You're mine",
   "Draw me close and teach me to abide"
 ]},
  { label: "Verse 3", lines: [
   "When I pass through death as I enter rest",
   "I depend on You, I depend on You",
   "For eternal life to be raised with Christ",
   "I depend on You, I depend on You"
 ]},
  { label: "Bridge", lines: [
   "I depend on you",
   "I depend on you",
   "I depend on you",
   "I depend on you"
 ]}
 ]
},
{
 title: "Mary Did You Know",
 lyrics: [
  { label: "Verse 1", lines: [
   "Mary, did you know",
   "That your baby boy",
   "Would one day walk on water?",
   "Mary, did you know",
   "That your baby boy",
   "Would save our sons and daughters?",
   "Did you know",
   "That your baby boy",
   "Has come to make you new?",
   "This Child that you delivered",
   "Will soon deliver you."
 ]},
  { label: "Verse 2", lines: [
   "Mary, did you know",
   "That your baby boy",
   "Will give sight to the blind man?",
   "Mary, did you know",
   "That your baby boy",
   "Would calm a storm with His hand?",
   "Did you know",
   "That your baby boy",
   "Has walked where angels trod?",
   "And when you kiss your little baby",
   "You've kissed the face of God?",
   "Mary, did you know?",
   "Oo, Mary, did you know?"
 ]},
  { label: "Bridge", lines: [
   "The blind will see",
   "The deaf will hear;",
   "The dead will live again!",
   "The lame will leap",
   "The dumb will speak",
   "The praises of the Lamb!"
 ]},
  { label: "Verse 3", lines: [
   "Mary, did you know",
   "That your baby boy",
   "Is the Lord of all creation?",
   "Mary, did you know",
   "That your baby boy",
   "Will one day rule the nations?",
   "Did you know",
   "That your baby boy",
   "Was heaven's perfect Lamb?",
   "And the sleeping Child you're holdin'",
   "Is the Great I Am!"
 ]}
 ]
},
{
 title: "Silent Night",
 lyrics: [
  { label: "Verse 1", lines: [
   "Silent night holy night",
   "All is calm all is bright",
   "Round yon virgin mother and Child",
   "Holy Infant so tender and mild",
   "Sleep in heavenly peace",
   "Sleep in heavenly peace"
 ]},
  { label: "Verse 2", lines: [
   "Silent night holy night",
   "Shepherds quake at the sight",
   "Glories stream from heaven afar",
   "Heav'nly hosts sing alleluia",
   "Christ the Savior is born",
   "Christ the Savior is born"
 ]},
  { label: "Verse 3", lines: [
   "Silent night holy night",
   "Son of God love's pure light",
   "Radiant beams from Thy holy face",
   "With the dawn of redeeming grace",
   "Jesus Lord at Thy birth",
   "Jesus Lord at Thy birth"
 ]},
  { label: "Verse 4", lines: [
   "Silent night holy night",
   "Wondrous star lend thy light",
   "With the angels let us sing",
   "Alleluia to our King",
   "Christ the Savior is born",
   "Christ the Savior is born"
 ]}
 ]
}
],

/* --------------------------------------------------------
ANNOUNCEMENTS

 Three is the ceiling. Anything else goes in the newsletter.
-------------------------------------------------------- */

announcements: [
 { title: "Midweek",
  body: "No midweek this week." },
 { title: "Dream Christmas Party",
  body: "Tuesday, December 15 at 7 PM at the Pastor's Study." },
],

/* --------------------------------------------------------
PRAYER

 The Collect appointed for this week.
 "Amen." is added for you at the end.
-------------------------------------------------------- */

collect: {
 title: "The Collect for the Second Sunday of Advent",
 rubric: "Prayed together, out loud.",
 text: "Merciful God, who sent your messengers the prophets to preach repentance and prepare the way for our salvation: Give us grace to heed their warnings and forsake our sins, that we may greet with joy the coming of Jesus Christ our Redeemer; who lives and reigns with you and the Holy Spirit, one God, now and for ever."
},

/* --------------------------------------------------------
SERMON

 Just the passages. Leave "text" out if you only want the
 reference on the screen.
-------------------------------------------------------- */

sermon: {
 title: "Keeping Watch in the Night",
 readings: [
  { reference: "Mark 13:33-37 NRSV" },
 ]
},

/* --------------------------------------------------------
SENDING (optional)

 Delete this whole block, or set it to null, to hide it.
 "response" is the spoken line under the blessing, printed
 in red. Leave it out to hide it.
-------------------------------------------------------- */

sending: {
 rubric: "Spoken with hands raised over the room.",
 text: "The Lord bless you and keep you; the Lord make his face to shine upon you, and be gracious to you; the Lord lift up his countenance upon you, and give you peace.",
 response: "In the name of the Father, Son, and Holy Spirit, Amen."
}

};
