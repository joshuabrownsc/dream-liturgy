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

 date: "December 20, 2026",

 season: "The Fourth Sunday of Advent",

 title: "Love as the Reason",

 preacher: "Pastor Joshua Brown",

/* --------------------------------------------------------
THE PSALM

 Each verse has a number, a first half (a), and a second
 half (b). The asterisk between them is added for you.

-------------------------------------------------------- */

psalm: {
 reference: "Psalm 132",
 rubric: "Read together, the whole room, unhurried.",
 verses: [
  { n: 1, a: "LORD, remember David,",
   b: "and all the hardships he endured;" },

  { n: 2, a: "How he swore an oath to the LORD",
   b: "and vowed a vow to the Mighty One of Jacob:" },

  { n: 3, a: "\"I will not come under the roof of my house,\"",
   b: "nor climb up into my bed;" },

  { n: 4, a: "I will not allow my eyes to sleep,",
   b: "nor let my eyelids slumber;" },

  { n: 5, a: "Until I find a place for the LORD,",
   b: "a dwelling for the Mighty One of Jacob.\"" },

  { n: 6, a: "\"The ark! We heard it was in Ephratah;",
   b: "we found it in the fields of Jearim." },

  { n: 7, a: "Let us go to God's dwelling place;",
   b: "let us fall upon our knees before his footstool.\"" },

  { n: 8, a: "Arise, O LORD, into your resting-place,",
   b: "you and the ark of your strength." },

  { n: 9, a: "Let your priests be clothed with righteousness;",
   b: "let your faithful people sing with joy." },

  { n: 10, a: "For your servant David's sake,",
   b: "do not turn away the face of your Anointed." },

  { n: 11, a: "The LORD has sworn an oath to David;",
   b: "in truth, he will not break it:" },

  { n: 12, a: "\"A son, the fruit of your body",
   b: "will I set upon your throne." },

  { n: 13, a: "If your children keep my covenant and my testimonies that I shall teach them,",
   b: "their children will sit upon your throne for evermore.\"" },

  { n: 14, a: "For the LORD has chosen Zion;",
   b: "he has desired her for his habitation:" },

  { n: 15, a: "\"This shall be my resting-place for ever;",
   b: "here will I dwell, for I delight in her." },

  { n: 16, a: "I will surely bless her provisions,",
   b: "and satisfy her poor with bread." },

  { n: 17, a: "I will clothe her priests with salvation,",
   b: "and her faithful people will rejoice and sing." },

  { n: 18, a: "There will I make the horn of David flourish;",
   b: "I have prepared a lamp for my Anointed." },

  { n: 19, a: "As for his enemies, I will clothe them with shame;",
   b: "but as for him, his crown will shine.\"" }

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
 title: "Go, Tell It on the Mountain",
 lyrics: [
  { label: "Refrain", lines: [
   "Go, tell it on the mountain,",
   "Over the hills and everywhere.",
   "Go, tell it on the mountain",
   "That Jesus Christ is born."
 ]},
  { label: "Verse 1", lines: [
   "While shepherds kept their watching",
   "O'er silent flocks by night,",
   "Behold thru-out the heavens",
   "There shone a holy light."
 ]},
  { label: "Verse 2", lines: [
   "The shepherds feared and trembled",
   "When lo! above the earth",
   "Rang out the angel chorus",
   "That hailed our Savior's birth."
 ]},
  { label: "Verse 3", lines: [
   "Down in a lowly manger",
   "The humble Christ was born,",
   "And God sent us salvation",
   "That blessed Christmas morn."
 ]}
 ]
},
{
 title: "The First Noel",
 lyrics: [
  { label: "Verse 1", lines: [
   "The First Noel the Angels did say",
   "Was to certain poor shepherds in fields as they lay",
   "In fields where they lay keeping their sheep",
   "On a cold winter's night that was so deep"
 ]},
  { label: "Chorus", lines: [
   "Noel Noel Noel Noel",
   "Born is the King of Israel!"
 ]},
  { label: "Verse 2", lines: [
   "They looked up and saw a star",
   "Shining in the East beyond them far",
   "And to the earth it gave great light",
   "And so it continued both day and night"
 ]},
  { label: "Verse 3", lines: [
   "Then let us all with one accord",
   "Sing praises to our heavenly Lord",
   "That hath made Heaven and earth of nought",
   "And with his blood mankind hath bought"
 ]}
 ]
},
{
 title: "Silent Night",
 lyrics: [
  { label: "Verse 1", lines: [
   "Silent night, holy night,",
   "All is calm, all is bright",
   "Round yon virgin mother and child.",
   "Holy infant so tender and mild,",
   "Sleep in heavenly peace.",
   "Sleep in heavenly peace."
 ]},
  { label: "Verse 2", lines: [
   "Silent night, holy night,",
   "Shepherds quake at the sight,",
   "Glories stream from heaven afar,",
   "Heavenly hosts sing alleluia;",
   "Christ the Savior, is born!",
   "Christ the Savior, is born!"
 ]},
  { label: "Verse 3", lines: [
   "Silent night, holy night,",
   "Son of God, love's pure light",
   "Radiant beams from thy holy face,",
   "With the dawn of redeeming grace,",
   "Jesus, Lord, at thy birth.",
   "Jesus, Lord, at thy birth."
 ]}
 ]
},
{
 title: "Away in a Manger",
 lyrics: [
  { label: "Verse 1", lines: [
   "Away in a manger",
   "No crib for a bed",
   "The little Lord Jesus",
   "Laid down His sweet head",
   "The stars in the bright sky",
   "Looked down where He lay",
   "The little Lord Jesus",
   "Asleep on the hay"
 ]},
  { label: "Verse 2", lines: [
   "The cattle are lowing",
   "The Baby awakes",
   "But little Lord Jesus",
   "No crying He makes",
   "I love You, Lord Jesus",
   "Look down from the sky",
   "And stay by my side",
   "Until morning is nigh"
 ]},
  { label: "Verse 3", lines: [
   "Be near me, Lord Jesus",
   "I ask You to stay",
   "Close by me forever",
   "And love me I pray",
   "Bless all the dear children",
   "In Your tender care",
   "And fit us for heaven",
   "To live with You there"
 ]}
 ]
}
],

/* --------------------------------------------------------
ANNOUNCEMENTS

 Three is the ceiling. Anything else goes in the newsletter.
-------------------------------------------------------- */

announcements: [
 { title: "No Church Next Sunday",
  body: "Sunday, December 27." },
 { title: "Year-End Gifts",
  body: "Give your year-end gifts today (and before December 31)." },
],

/* --------------------------------------------------------
PRAYER

 The Collect appointed for this week.
 "Amen." is added for you at the end.
-------------------------------------------------------- */

collect: {
 title: "The Collect for the Fourth Sunday of Advent",
 rubric: "Prayed together, out loud.",
 text: "Purify our conscience, Almighty God, by your daily visitation, that your Son Jesus Christ, at his coming, may find in us a mansion prepared for himself; who lives and reigns with you, in the unity of the Holy Spirit, one God, now and for ever."
},

/* --------------------------------------------------------
SERMON

 Just the passages. Leave "text" out if you only want the
 reference on the screen.
-------------------------------------------------------- */

sermon: {
 title: "Love as the Reason",
 readings: [
  { reference: "Romans 16:25-27" },
  { reference: "Luke 2:1-20 NRSV" },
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
