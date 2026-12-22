/* ------------------------------------------------------------------
   EVERYTHING YOU NEED TO EDIT IS IN THIS FILE.
   Change the studio details here and they update on every page.
------------------------------------------------------------------- */
const STUDIO = {
  line1: "Studio",               // first line of the logo
  line2: "Name",                 // second line of the logo
  initials: "SN",
  city: "Lagos, Nigeria",
  email: "hello@example.com",
  phone: "+234 000 000 0000",
  instagram: ""                  // full link, e.g. https://instagram.com/yourstudio (blank = hidden)
};

const CATEGORIES = [
  { id: "couples", name: "Couples", cover: "couple", pos: "50% 21%", tall: true,
    line: "Two people, good light, and nobody rushing them.",
    text: ["The best couple pictures happen just after the pose, when someone laughs and the shoulders drop.",
           "We keep direction light, find a patch of shade, and wait for that moment."] },
  { id: "events", name: "Events", cover: "4624", pos: "50% 40%",
    line: "The programme, and everything that happens around it.",
    text: ["An event is more than its stage. It is the queue at the door, the table someone spent all night arranging, the row that claps first.",
           "We cover the full day so the pictures tell it in order."] },
  { id: "speakers", name: "Speakers", cover: "4729", pos: "50% 30%",
    line: "The person at the microphone, mid-thought.",
    text: ["Anyone can photograph a person behind a lectern. The picture worth keeping is the one where they mean it.",
           "We listen to the speech, because that is how you know when to press the shutter."] },
  { id: "portraits", name: "Portraits", cover: "4768", pos: "50% 28%",
    line: "One face at a time, exactly as they are.",
    text: ["Some people arrive ready for the camera. Most need a minute, and a reason to forget about it.",
           "We give them both."] },
  { id: "groups", name: "Groups", cover: "4580", pos: "50% 45%",
    line: "Everyone in the frame, and everyone awake.",
    text: ["Team pictures and friends' pictures ask for the same thing: a little order, then a little chaos.",
           "We take the neat one first. The one people share is usually the next."] }
];

/* photos: [file name in /img without .jpg, short description] */
const SHOOTS = [
  { id: "tosin-julius", cat: "couples", title: "Tosin & Julius", note: "Couple session", pos: "50% 21%", tall: true,
    line: "Green suit, white lace, and a tree that did half the work.",
    text: "Photographed outdoors in soft shade, close enough to keep the attention on the two of them.",
    photos: [["couple", "A couple smiling under a leafy tree, he in a green suit, she in white lace"]] },

  { id: "flag-off-day", cat: "events", title: "Flag-off day", note: "Training launch", pos: "50% 40%",
    line: "The opening of a 280-trainee programme in early childhood development.",
    text: "A full hall, a high table and a long programme, covered from the front row to the back wall.",
    photos: [["4732", "Guests standing together at the front of the hall"], ["4624", "Audience members applauding"], ["4626", "The high table on stage beneath the event banner"], ["4668", "Wide view of the hall during a presentation"], ["4761", "The full class of trainees gathered for a photograph"], ["4779", "Trainees seated in rows in front of the stage"]] },

  { id: "listening-in", cat: "events", title: "Listening in", note: "The audience", pos: "50% 30%",
    line: "What the room looks like from the stage's point of view.",
    text: "Faces in the crowd: concentrating, praying, taking notes, deciding what they think.",
    photos: [["4739", "Three women in the audience with their eyes closed"], ["4616", "A woman in a purple headwrap seated beside a man reading"], ["4706", "Two guests watching from the front row"], ["4636", "Women seated in the audience reading the programme"], ["4738", "Trainees with their heads bowed"], ["4648", "Guests talking among the seats"]] },

  { id: "before-the-doors", cat: "events", title: "Before the doors", note: "Registration", pos: "50% 35%",
    line: "Shirts to sort, names to write, and a queue already forming.",
    text: "The hour before an event starts is often the one its organisers most like to remember.",
    photos: [["4558", "Organisers sorting T-shirts at a table"], ["4560", "Guests arriving in the entrance hall"], ["4566", "Two women leaning over the registration table"], ["4570", "Setting up the registration desk by a window"], ["4583", "A woman with blonde cropped hair working on a handmade book"], ["4561", "Visitors signing in"]] },

  { id: "the-learning-table", cat: "events", title: "The learning table", note: "Details", pos: "50% 50%",
    line: "Handmade teaching aids, photographed before anyone touched them.",
    text: "Ribbon, card, clay and paint. Small things made with care deserve a careful picture.",
    photos: [["4693", "Handmade landform model beside a red box"], ["4690", "Pink and green ribbons on yellow card"], ["4691", "Number trays and picture cards on a green cloth"], ["4689", "A table filled with classroom materials"], ["4672", "A display board of training photographs"]] },

  { id: "at-the-microphone", cat: "speakers", title: "At the microphone", note: "On stage", pos: "50% 28%",
    line: "Seven voices from one stage.",
    text: "The same lectern and the same lights every time. What changes is the person.",
    photos: [["4729", "A speaker in a purple headwrap addressing the room"], ["4752", "A speaker in a wide black hat gesturing"], ["4700", "A woman speaking into a microphone"], ["4694", "A man in a patterned cap at the lectern"], ["4755", "A woman in orange speaking on stage"], ["4724", "A speaker in a bright print dress"], ["4798", "A presenter reading at the lectern"]] },

  { id: "one-at-a-time", cat: "portraits", title: "One at a time", note: "Singles", pos: "50% 24%",
    line: "Full of character, and never the same pose twice.",
    text: "Quick portraits made between sessions, with whatever light and chair were nearby.",
    photos: [["4803", "A woman seated with her chin on her hand"], ["4527", "A woman in orange with both arms raised"], ["4711", "A woman seated in an embroidered black top"], ["4793", "A woman standing in front of a blue banner"], ["4529", "A woman in orange with a hand on her hip"], ["4712", "A woman in a blue cap leaning on her hand"]] },

  { id: "side-by-side", cat: "portraits", title: "Side by side", note: "Pairs", pos: "50% 28%",
    line: "Colleagues, old friends, and people who just met.",
    text: "Two people in a frame will always tell you something about each other.",
    photos: [["4768", "Two women in glasses standing together"], ["4688", "Two women in bright blue T-shirts"], ["4776", "Two women smiling at the camera"], ["4679", "Two trainees standing close together"], ["4769", "Three guests in front of the event backdrop"]] },

  { id: "the-whole-team", cat: "groups", title: "The whole team", note: "Large groups", pos: "50% 45%",
    line: "Three rows, one red carpet, and somebody lying down in front.",
    text: "Big groups need clear direction and a fast hand, before the back row starts talking.",
    photos: [["4580", "A large team posing on a red carpet"], ["4545", "A team in black shirts posing playfully"], ["4591", "A team in navy shirts in three rows"], ["4787", "A crowd of trainees around the event backdrop"], ["4569", "A row of women striking poses"]] },

  { id: "good-company", cat: "groups", title: "Good company", note: "Small groups", pos: "50% 30%",
    line: "The friends who find each other at every event.",
    text: "Small groups arrange themselves. Our job is to be close by when they do.",
    photos: [["4782", "A group of friends laughing and leaning together"], ["4546", "Four women in front of a blue backdrop"], ["4604", "Four women making hand signs"], ["4548", "Three women in black T-shirts"], ["4613", "A group standing along a stair rail"], ["4554", "Four women in shades of blue and white"]] }
];

const ABOUT = {
  lede: "We photograph people the way their friends would describe them.",
  text: ["We are a photography studio in " + STUDIO.city + ", working with couples, organisations, and anyone gathering people in a room.",
         "Our approach is simple. Arrive before the guests, learn who matters to whom, and stay near enough to catch what happens between the planned moments.",
         "In the edit we keep colour rich and skin true. You should look like yourself, on a very good day."],
  photos: ["4803", "4624"],
  bookingTitle: "Where we work",
  booking: ["Weddings and couple sessions, conferences, trainings, launches, portraits and team pictures.",
            "Based in " + STUDIO.city + ". For work in other cities, send the date and place and we will plan it with you."]
};

const PROCESS = {
  lede: "Four steps from first message to finished pictures.",
  text: "Every booking follows the same path, whether it is a one-hour portrait or a full day with hundreds of guests.",
  steps: [["Say hello", "Tell us the date, the place, and which pictures would upset you to miss. That last one shapes everything else."],
          ["Make a plan", "We go through the programme or the locations together and agree on the people, groups and moments that matter most."],
          ["The day itself", "We arrive early and work quietly. You get direction when it helps, and room when it doesn't."],
          ["Your pictures", "We choose the strongest frames, finish each one by hand, and send you a private gallery to download and share."]]
};
