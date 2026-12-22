/* ------------------------------------------------------------------
   EVERYTHING YOU NEED TO EDIT IS IN THIS FILE.
   Change the studio details here and they update on every page.
------------------------------------------------------------------- */
const STUDIO = {
  line1: "Christone",
  line2: "Pixel",
  city: "Lagos, Nigeria",
  instagram: "christone_pixels",  // username only
  email: "",                      // leave blank to hide
  phone: "0803 557 5187",         // shown on the site, leave blank to hide
  whatsapp: "2348035575187"       // country code first, digits only
};

const CATEGORIES = [
  { id: "weddings", name: "Weddings", cover: "red2", pos: "36% 4%", tall: true,
    line: "Full colour, full family, and the look between two people.",
    text: ["A wedding has two stories running at once: the big one everybody came for, and the small one between the couple.",
           "We photograph both, and we film them too."] },
  { id: "couples", name: "Couples", cover: "brown2", pos: "50% 13%", tall: true,
    line: "Pre-wedding shoots with time to breathe.",
    text: ["The best couple pictures happen just after the pose, when someone laughs and the shoulders drop.",
           "In the studio or outdoors, we keep direction light and wait for that moment."] },
  { id: "portraits", name: "Portraits", cover: "white3", pos: "50% 36%",
    line: "One person, one backdrop, and nowhere for the light to hide.",
    text: ["Birthdays, new jobs, new outfits, or no reason at all. A good portrait looks like you on a very good day.",
           "Come as you are, or bring three changes of clothes."] },
  { id: "events", name: "Events", cover: "4624", pos: "50% 40%",
    line: "The programme, and everything that happens around it.",
    text: ["An event is more than its stage. It is the table someone spent all night arranging, and the row that claps first.",
           "We cover the full day so the pictures tell it in order."] },
  { id: "music", name: "Music", cover: "music6", pos: "50% 38%",
    line: "Live recordings, rehearsals, and the quiet between takes.",
    text: ["Music sessions move fast and the lights are rarely kind. That is what makes them worth photographing.",
           "We cover them in stills and on video."] }
];

/* photos: [file name in /img without .jpg, short description] */
const SHOOTS = [
  { id: "coral-and-red", cat: "weddings", title: "Coral and red", note: "Traditional dress", pos: "50% 6%", tall: true,
    line: "Beaded lace, a coral gele, and a man who could not stop looking.",
    text: "Photographed outdoors against a dark wall, so the red could do the talking.",
    photos: [["red2", "A couple in deep red traditional dress, her head on his shoulder"], ["red1", "The couple holding hands at arm's length and smiling"], ["red3", "The bride in a coral gele with the groom behind her"], ["red4", "The couple laughing face to face"]] },

  { id: "shades-of-brown", cat: "couples", title: "Shades of brown", note: "Studio session", pos: "50% 13%", tall: true,
    line: "One colour from head to toe, and all the attention on two faces.",
    text: "Brown lace, a brown agbada and a warm backdrop, kept within a single tone.",
    photos: [["brown2", "A couple in brown embracing with their eyes closed"], ["brown1", "The couple laughing together in the studio"], ["brown3", "The couple seated close against a brown backdrop"], ["brown4", "The couple standing together and smiling"], ["brown5", "The woman in brown lace with a hand raised to her gele"], ["brown7", "The man lifting the sleeve of his agbada"], ["brown6", "The woman seated with a beaded purse"], ["brown8", "The man in his agbada, hands resting on a cane"]] },

  { id: "the-register", cat: "weddings", title: "The register", note: "Court wedding", pos: "50% 35%",
    line: "One signature, and one look up at the camera.",
    text: "Everyone else is watching the pen. She is not.",
    photos: [["registry1", "A bride in a veil looking up as she signs the marriage register beside the groom"]] },

  { id: "burgundy-and-gold", cat: "weddings", title: "Burgundy and gold", note: "Traditional wedding", pos: "50% 30%",
    line: "Pearls on the shoulder, a fan in hand, and a word before the dancing starts.",
    text: "The quiet before the hall, the portrait together, and the embrace everyone stood up to film.",
    photos: [["burgundy1", "A bride in burgundy and gold resting her arms on an older woman's shoulders"], ["burgundy2", "The bride standing behind the groom, who is seated in gold with a carved staff"], ["burgundy3", "The bride at a wooden door holding a beaded fan"]] },

  { id: "white-on-slate", cat: "portraits", title: "White on slate", note: "Studio portrait", pos: "50% 40%",
    line: "A white dress, red hair, and a cool grey wall.",
    text: "Two poses, one dress. Seated, it fills the frame. Standing, it draws a single line.",
    photos: [["white3", "A woman with red hair seated in a flowing white dress"], ["white1", "The same woman standing with folded arms"]] },

  { id: "two-blues", cat: "weddings", title: "Two blues", note: "Traditional dress", pos: "50% 8%",
    line: "Sky and navy, with coral beads to finish.",
    text: "Bright daylight, a green hedge, and a couple who had clearly planned their outfits together.",
    photos: [["blue2", "A couple in blue traditional dress standing cheek to cheek"], ["blue3", "The couple embracing beside a dark blue car"]] },

  { id: "flowers-on-navy", cat: "portraits", title: "Flowers on navy", note: "Studio portrait", pos: "50% 14%",
    line: "A printed gown, copper hair, and light from behind.",
    text: "A plain backdrop leaves room for the pattern, and for the person wearing it.",
    photos: [["floral1", "A woman with copper hair in a floral navy gown, hands folded"], ["floral2", "The woman looking up with her hands open"], ["floral3", "The woman standing full length in the gown"]] },

  { id: "studio-session", cat: "music", title: "Studio session", note: "Behind the scenes", pos: "50% 38%",
    line: "A band, a small room, and one more take.",
    text: "Pictures from both sides of the microphone: the performance, and the waiting.",
    photos: [["music6", "Five musicians standing around a studio microphone"], ["music7", "Three musicians under red studio light"], ["music3", "Two musicians singing into one microphone"], ["music5", "A singer alone on stage in black and white"], ["music4", "Two men resting on a sofa in black and white"], ["music2", "Musicians talking between takes"]] },

  { id: "tosin-julius", cat: "couples", title: "Tosin & Julius", note: "Outdoor session", pos: "50% 21%", tall: true,
    line: "Green suit, white lace, and a tree that did half the work.",
    text: "Photographed outdoors in soft shade, close enough to keep the attention on the two of them.",
    photos: [["couple", "A couple smiling under a leafy tree, he in a green suit, she in white lace"]] },

  { id: "patchwork", cat: "portraits", title: "Patchwork", note: "Studio portrait", pos: "50% 32%",
    line: "Woven stripes, loose threads, and a floor that shines back.",
    text: "Cool light on a dark backdrop, so every colour in the cloth comes forward.",
    photos: [["black4", "A woman in a striped patchwork outfit seated on the studio floor"], ["patch2", "The woman cross-legged with her palms together and eyes closed"], ["patch3", "The woman standing and smiling in the patchwork outfit"]] },

  { id: "emerald", cat: "weddings", title: "Emerald", note: "Traditional dress", pos: "50% 14%",
    line: "Deep green, bright green, and two very wide smiles.",
    text: "Aso-oke, lace and white beads, with soft window light behind.",
    photos: [["emerald1", "A smiling couple in matching emerald traditional dress"]] },

  { id: "purple-day", cat: "weddings", title: "A day in purple", note: "Traditional wedding", pos: "50% 8%",
    line: "Sequins, feathers, turquoise beads, and cake.",
    text: "Follow the colour from the first gift to the last slice.",
    photos: [["purple4", "A couple in purple standing behind their wedding cake"], ["purple2", "The groom opening a gift with the bride"], ["purple3", "The couple seated with family beside them"]] },

  { id: "ink", cat: "portraits", title: "Ink", note: "Studio portrait", pos: "50% 4%", tall: true,
    line: "Dark cloth, a steady look, and a little wind.",
    text: "It starts still and formal. Then the fabric goes up.",
    photos: [["black1", "A woman in a dark shirt with folded arms"], ["black2", "The same woman with her long sleeve thrown into the air"], ["black5", "The same woman standing with folded arms, looking away"]] },

  { id: "in-black", cat: "couples", title: "In black", note: "Indoor session", pos: "50% 22%",
    line: "Black cloth, silver stones, and a quiet glance.",
    text: "A simple white room, so nothing competes with the two of them.",
    photos: [["night1", "A couple in black holding each other and exchanging a look"]] },

  { id: "gold-in-daylight", cat: "couples", title: "Gold in daylight", note: "Outdoor session", pos: "50% 38%", tall: true,
    line: "He said something. She lost it.",
    text: "A gold lace dress, a feathered fascinator, and the kind of laugh nobody can pose.",
    photos: [["gold1", "A woman in gold lace laughing as a man in a dark suit looks at her"]] },

  { id: "peach-and-white", cat: "couples", title: "Before the big day", note: "Studio session", pos: "50% 10%",
    line: "Two outfits, one backdrop, and plenty of laughing in between.",
    text: "White lace first, then peach. The best frames came during the change of mood.",
    photos: [["peach3", "A couple looking at each other, she in a peach dress"], ["peach2", "The woman leaning back and laughing in a white dress"], ["peach1", "The couple standing together in the studio"]] },

  { id: "lace-and-gele", cat: "portraits", title: "Lace and gele", note: "Studio portrait", pos: "50% 22%",
    line: "Four outfits that deserved to be photographed properly.",
    text: "Fabric like this asks for patient light, so every thread shows.",
    photos: [["lace1", "A smiling woman in white lace resting her chin on her hands"], ["mama1", "An elderly woman in purple lace holding a gold purse"], ["lace4", "A woman in white lace seated with folded hands"], ["lace3", "A woman in white holding out the sides of her lace gown"], ["lace2", "A woman in gold lace dancing"]] },

  { id: "pink-and-mustard", cat: "portraits", title: "Pink and mustard", note: "Studio portrait", pos: "50% 45%",
    line: "One portrait to frame, and one to laugh about.",
    text: "Some sittings need a serious picture. Most are better for having the other kind too.",
    photos: [["mustard1", "A woman in mustard sitting on the floor, laughing with her hands raised"], ["pink1", "A woman in a pink floral gown with her hands on her hips, looking up"]] },

  { id: "at-the-microphone", cat: "events", title: "At the microphone", note: "On stage", pos: "50% 28%",
    line: "Seven voices from one stage.",
    text: "The same lectern and the same lights every time. What changes is the person.",
    photos: [["4729", "A speaker in a purple headwrap addressing the room"], ["4752", "A speaker in a wide black hat gesturing"], ["4700", "A woman speaking into a microphone"], ["4694", "A man in a patterned cap at the lectern"], ["4755", "A woman in orange speaking on stage"], ["4724", "A speaker in a bright print dress"], ["4798", "A presenter reading at the lectern"]] },

  { id: "well-dressed", cat: "portraits", title: "Well dressed", note: "Portraits", pos: "50% 10%",
    line: "Agbada, kaftans, clean lines, and good posture.",
    text: "Simple backdrops, so the cut and the colour carry the picture.",
    photos: [["green1", "A man in a dark green agbada holding a cane"], ["kaftan1", "A man in a royal blue kaftan pointing at the camera"], ["stripe2", "A man in a mustard outfit seated on a white block"], ["stripe1", "A man in blue against a dark green backdrop"], ["kaftan2", "A man in navy seated on a tall chair"]] },

  { id: "flag-off-day", cat: "events", title: "Flag-off day", note: "Training launch", pos: "50% 40%",
    line: "The opening of a 280-trainee programme in early childhood development.",
    text: "A full hall, a high table and a long programme, covered from the front row to the back wall.",
    photos: [["4732", "Guests standing together at the front of the hall"], ["4624", "Audience members applauding"], ["4626", "The high table on stage beneath the event banner"], ["4668", "Wide view of the hall during a presentation"], ["4761", "The full class of trainees gathered for a photograph"], ["4779", "Trainees seated in rows in front of the stage"]] },

  { id: "listening-in", cat: "events", title: "Listening in", note: "The audience", pos: "50% 30%",
    line: "What the room looks like from the stage's point of view.",
    text: "Faces in the crowd: concentrating, praying, taking notes, deciding what they think.",
    photos: [["4739", "Three women in the audience with their eyes closed"], ["4616", "A woman in a purple headwrap seated beside a man reading"], ["4706", "Two guests watching from the front row"], ["4636", "Women seated in the audience reading the programme"], ["4738", "Trainees with their heads bowed"], ["4648", "Guests talking among the seats"]] },

  { id: "the-whole-team", cat: "events", title: "The whole team", note: "Large groups", pos: "50% 45%",
    line: "Three rows, one red carpet, and somebody lying down in front.",
    text: "Big groups need clear direction and a fast hand, before the back row starts talking.",
    photos: [["4580", "A large team posing on a red carpet"], ["4545", "A team in black shirts posing playfully"], ["4591", "A team in navy shirts in three rows"], ["4787", "A crowd of trainees around the event backdrop"], ["4569", "A row of women striking poses"]] },

  { id: "the-learning-table", cat: "events", title: "The learning table", note: "Details", pos: "50% 50%",
    line: "Handmade teaching aids, photographed before anyone touched them.",
    text: "Ribbon, card, clay and paint. Small things made with care deserve a careful picture.",
    photos: [["4693", "Handmade landform model beside a red box"], ["4690", "Pink and green ribbons on yellow card"], ["4691", "Number trays and picture cards on a green cloth"], ["4689", "A table filled with classroom materials"], ["4672", "A display board of training photographs"]] }
];

const ABOUT = {
  lede: "Photographs for the days you will want to talk about for years.",
  text: ["Christone Pixel is a photography and film studio in " + STUDIO.city + ". We cover portraits, weddings, events and music, in stills and on video.",
         "Our approach is simple. Arrive before the guests, learn who matters to whom, and stay near enough to catch what happens between the planned moments.",
         "In the edit we keep colour rich and skin true. You should look like yourself, on a very good day."],
  photos: ["brown3", "4624"],
  bookingTitle: "What we cover",
  booking: ["Weddings and pre-wedding shoots, naming ceremonies, birthdays, school and corporate events, portraits, and music recordings.",
            "To book, send a WhatsApp message with the date and the place."]
};

const PROCESS = {
  lede: "Four steps from first message to finished pictures.",
  text: "Every booking follows the same path, whether it is a one-hour portrait or a full day with hundreds of guests.",
  steps: [["Say hello", "Tell us the date, the place, and which pictures would upset you to miss. That last one shapes everything else."],
          ["Make a plan", "We go through the programme or the locations together and agree on the people, groups and moments that matter most."],
          ["The day itself", "We arrive early and work quietly. You get direction when it helps, and room when it doesn't."],
          ["Your pictures", "We choose the strongest frames, finish each one by hand, and send you a private gallery to download and share."]]
};
