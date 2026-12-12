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

 date: "December 13, 2026",

 season: "The Third Sunday of Advent",

 title: "Joy in Decreasing",

 preacher: "Pastor Joshua Brown",

/* --------------------------------------------------------
THE PSALM

 Each verse has a number, a first half (a), and a second
 half (b). The asterisk between them is added for you.

-------------------------------------------------------- */

psalm: {
 reference: "Psalm 126",
 rubric: "Read together, the whole room, unhurried.",
 verses: [
  { n: 1, a: "When the LORD restored the fortunes of Zion,",
   b: "then were we like those who dream." },

  { n: 2, a: "Then was our mouth filled with laughter,",
   b: "and our tongue with shouts of joy." },

  { n: 3, a: "Then they said among the nations,",
   b: "\"The LORD has done great things for them.\"" },

  { n: 4, a: "The LORD has done great things for us,",
   b: "and we are glad indeed." },

  { n: 5, a: "Restore our fortunes, O LORD,",
   b: "like the watercourses of the Negev." },

  { n: 6, a: "Those who sowed with tears",
   b: "will reap with songs of joy." },

  { n: 7, a: "Those who go out weeping, carrying the seed,",
   b: "will come again with joy, shouldering their sheaves." }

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
 title: "Joy to the World",
 lyrics: [
  { label: "Verse 1", lines: [
   "Joy to the world, the Lord is come",
   "Let earth receive her King",
   "Let every heart prepare him room",
   "And heaven and nature sing",
   "And heaven and nature sing",
   "And heaven, and heaven and nature sing"
 ]},
  { label: "Verse 2", lines: [
   "Joy to the world, the Savior reigns",
   "Let men their songs employ",
   "While fields and floods, Rocks, hills, and plains",
   "Repeat the sounding joy",
   "Repeat the sounding joy",
   "Repeat, repeat the sounding joy"
 ]},
  { label: "Chorus", lines: [
   "Joy to the world",
   "Joy to the world",
   "He is come"
 ]},
  { label: "Verse 3", lines: [
   "He rules the world with truth and grace",
   "And makes the nations prove",
   "And glories of his righteousness",
   "And wonders of his love",
   "And wonders of his love",
   "And wonders, and wonders of his love"
 ]},
  { label: "Outro Verse", lines: [
   "Joy to the world, the Lord is come",
   "Let earth receive her king",
   "Let earth receive her king"
 ]}
 ]
},
{
 title: "Gratitude",
 lyrics: [
  { label: "Verse 1", lines: [
   "All my words fall short",
   "I got nothing new",
   "How could I express",
   "All my gratitude?"
 ]},
  { label: "Verse 2", lines: [
   "I could sing these songs",
   "As I often do",
   "But every song must end",
   "And you never do"
 ]},
  { label: "Chorus", lines: [
   "So I throw up my hands",
   "And praise You again and again",
   "'Cause all that I have is a hallelujah",
   "Hallelujah",
   "And I know it's not much",
   "But I've nothing else fit for a King",
   "Except for a heart singing hallelujah",
   "Hallelujah"
 ]},
  { label: "Verse 3", lines: [
   "I've got one response",
   "I've got just one move",
   "With my arm stretched wide",
   "I will worship You"
 ]},
  { label: "Bridge", lines: [
   "Come on, my soul. Don't you get shy on me",
   "Lift up your song",
   "'Cause you've got a lion inside of those lungs",
   "Get up and praise the Lord"
 ]},
  { label: "Bridge Turnaround", lines: [
   "Praise the Lord",
   "Praise the Lord",
   "Praise the Lord"
 ]}
 ]
},
{
 title: "Noel (He Is Born)",
 lyrics: [
  { label: "Verse 1", lines: [
   "The first Noel, the angel did say",
   "Was to certain poor shepherds in fields as they lay",
   "In fields where they lay keeping their sheep",
   "On a cold winter's night that was so deep"
 ]},
  { label: "Chorus", lines: [
   "Noel, Noel",
   "Noel, Noel",
   "Born is the King of Israel"
 ]},
  { label: "Verse 2", lines: [
   "Now let us all with one accord",
   "Sing praises to our heavenly Lord",
   "That hath made Heaven and Earth of naught",
   "And with his blood mankind has bought"
 ]},
  { label: "Bridge 1", lines: [
   "He is born, He is born",
   "The Son of God has come to dwell",
   "The King of kings and Lord of lords",
   "Emmanuel",
   "He is born, He is born",
   "Hope for all, now, go and tell",
   "He has come to save the world",
   "We sing Noel"
 ]},
  { label: "Bridge 2", lines: [
   "Noel, Noel",
   "Noel, Noel",
   "The King of kings and Lord of lords",
   "Emmanuel",
   "Noel, Noel",
   "Noel, Noel",
   "He has come to save the world",
   "We sing Noel, Noel"
 ]}
 ]
}
],

/* --------------------------------------------------------
ANNOUNCEMENTS

 Three is the ceiling. Anything else goes in the newsletter.
-------------------------------------------------------- */

announcements: [
 { title: "Dream Christmas Party",
  body: "This Tuesday at the Pastor's Study. Sign up sheet for food is in GroupMe or back at the coffee area." },
],

/* --------------------------------------------------------
PRAYER

 The Collect appointed for this week.
 "Amen." is added for you at the end.
-------------------------------------------------------- */

collect: {
 title: "The Collect for the Third Sunday of Advent",
 rubric: "Prayed together, out loud.",
 text: "Stir up your power, O Lord, and with great might come among us; and, because we are sorely hindered by our sins, let your bountiful grace and mercy speedily help and deliver us; through Jesus Christ our Lord, to whom, with you and the Holy Spirit, be honor and glory, now and for ever."
},

/* --------------------------------------------------------
SERMON

 Just the passages. Leave "text" out if you only want the
 reference on the screen.
-------------------------------------------------------- */

sermon: {
 title: "Joy in Decreasing",
 readings: [
  { reference: "John 3:22-30" },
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
