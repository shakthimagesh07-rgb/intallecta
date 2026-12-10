export const TOPICS = [
  { id: 'world', name: 'World Knowledge', icon: 'globe', color: 'lavender', description: 'Places, people, and the world around us.' },
  { id: 'science', name: 'Science', icon: 'flask', color: 'mint', description: 'Big questions, tiny discoveries.' },
  { id: 'history', name: 'History', icon: 'landmark', color: 'peach', description: 'Stories that shaped our world.' },
  { id: 'sports', name: 'Sports', icon: 'trophy', color: 'yellow', description: 'Movement, teamwork, and play.' },
  { id: 'vocabulary', name: 'Vocabulary', icon: 'spell', color: 'pink', description: 'Find the right words for your ideas.' },
  { id: 'current', name: 'Current Affairs', icon: 'newspaper', color: 'blue', description: 'Understand what is happening today.' },
];

const quiz = (first, second) => [first, second].map((item) => ({
  question: item[0],
  options: item[1],
  answer: item[2],
  explanation: item[3],
}));

export const LESSONS = [
  { id: 'world-1-5', topicId: 'world', ageTier: 'early', title: 'Our big, blue home', minutes: 4, content: 'Earth is our home. It is round, like a ball. Big oceans cover much of it, and people, plants, and animals live on the land.', quiz: quiz(
    ['What is Earth like?', ['A ball', 'A square', 'A cloud'], 0, 'Earth is round like a ball.'],
    ['What covers much of Earth?', ['Oceans', 'Sandcastles', 'Snow'], 0, 'Big oceans cover much of our planet.'],
  ) },
  { id: 'world-6-12', topicId: 'world', ageTier: 'middle', title: 'A planet of many places', minutes: 7, content: 'Earth has seven large land areas called continents. Oceans connect distant shores, while mountains, forests, and deserts create very different homes for people and wildlife.', quiz: quiz(
    ['What is a continent?', ['A large area of land', 'A kind of ocean', 'A weather pattern'], 0, 'Continents are Earth’s large connected land areas.'],
    ['What can connect distant shores?', ['Oceans', 'Deserts', 'Mountains'], 0, 'Oceans link coastlines across the planet.'],
  ) },
  { id: 'world-13-20', topicId: 'world', ageTier: 'older', title: 'How maps shape our view', minutes: 9, content: 'A map turns a curved world into a flat image. Every projection makes trade-offs: some preserve area, while others preserve direction or shape. Reading a map well means asking what it emphasizes—and what it leaves out.', quiz: quiz(
    ['Why do map projections make trade-offs?', ['A curved surface is shown on a flat page', 'All maps use the same scale', 'Continents move every year'], 0, 'Flattening a curved surface always changes some spatial properties.'],
    ['What is a useful question to ask about a map?', ['What does it emphasize?', 'Who drew the longest line?', 'How many colors are used?'], 0, 'A map can highlight some information and make other details less visible.'],
  ) },
  { id: 'science-1-5', topicId: 'science', ageTier: 'early', title: 'The little seed', minutes: 4, content: 'A seed can grow into a plant. It needs water, air, and sunshine. First a tiny root reaches down. Then a green shoot reaches up!', quiz: quiz(
    ['What can a seed grow into?', ['A plant', 'A fish', 'A kite'], 0, 'A seed can grow into a plant.'],
    ['What does a new shoot reach toward?', ['The sky', 'The ground', 'A puddle'], 0, 'The green shoot grows up toward the light.'],
  ) },
  { id: 'science-6-12', topicId: 'science', ageTier: 'middle', title: 'Why do shadows move?', minutes: 7, content: 'Light travels in straight lines. When an object blocks the light, a shadow forms behind it. As the Sun appears to move across the sky, the angle of its light changes, so shadows change length and direction too.', quiz: quiz(
    ['How does light travel?', ['In straight lines', 'In circles', 'Only underground'], 0, 'Light travels in straight lines until something blocks it.'],
    ['Why can a shadow change during the day?', ['The angle of sunlight changes', 'The object becomes invisible', 'The ground turns around'], 0, 'A changing light angle changes a shadow’s size and direction.'],
  ) },
  { id: 'science-13-20', topicId: 'science', ageTier: 'older', title: 'The hidden life of ecosystems', minutes: 10, content: 'An ecosystem is a community of living things interacting with one another and their environment. Energy flows through food webs, while nutrients cycle between organisms, soil, water, and air. A change to one population can ripple through the system.', quiz: quiz(
    ['What does a food web help describe?', ['How energy moves among organisms', 'How rocks form', 'How planets orbit'], 0, 'Food webs show feeding connections and energy transfer in an ecosystem.'],
    ['What may happen when one population changes?', ['Effects can ripple through the ecosystem', 'All other species disappear instantly', 'The ecosystem stops needing energy'], 0, 'Species are connected, so population changes can have wider effects.'],
  ) },
  { id: 'history-1-5', topicId: 'history', ageTier: 'early', title: 'A very old story', minutes: 4, content: 'Long ago, people made pictures on cave walls. They drew animals and handprints. These pictures help us imagine what life was like a long, long time ago.', quiz: quiz(
    ['Where did people make some very old pictures?', ['On cave walls', 'On glass screens', 'On paper planes'], 0, 'People painted pictures on cave walls long ago.'],
    ['What can old pictures help us do?', ['Imagine life in the past', 'See the future', 'Talk to animals'], 0, 'Old pictures give us clues about people who lived before us.'],
  ) },
  { id: 'history-6-12', topicId: 'history', ageTier: 'middle', title: 'Messages before the internet', minutes: 7, content: 'For centuries, people carried news by hand, on foot, horseback, or by ship. In the 1800s, the telegraph sent coded messages along wires much faster than a person could travel. New ways to communicate changed how communities shared information.', quiz: quiz(
    ['How did the telegraph send messages?', ['As coded signals along wires', 'By printing books underwater', 'With moving pictures'], 0, 'Telegraph operators sent coded electrical signals along wires.'],
    ['What changed as communication got faster?', ['How communities shared information', 'The size of the Earth', 'The length of a day'], 0, 'Faster messages changed how people shared news across distance.'],
  ) },
  { id: 'history-13-20', topicId: 'history', ageTier: 'older', title: 'The printing press and public ideas', minutes: 10, content: 'Movable-type printing made it possible to reproduce texts more quickly and consistently than copying each by hand. Printed books and pamphlets helped ideas travel across regions, although literacy, access, and censorship still shaped who could participate.', quiz: quiz(
    ['What did movable type make easier?', ['Reproducing texts', 'Sending instant video', 'Growing paper trees'], 0, 'Movable type let printers reuse individual characters to create many copies.'],
    ['Did printing guarantee everyone could read every text?', ['No, access and literacy still mattered', 'Yes, immediately', 'Only during the night'], 0, 'Printing spread texts, but literacy and access remained uneven.'],
  ) },
  { id: 'sports-1-5', topicId: 'sports', ageTier: 'early', title: 'Teamwork makes a game', minutes: 4, content: 'In a team game, we play together. We take turns, share the ball, and cheer for our friends. Playing kindly makes the game fun for everyone.', quiz: quiz(
    ['What can teammates do?', ['Take turns', 'Hide the ball forever', 'Never listen'], 0, 'Taking turns helps everyone join in.'],
    ['How can we make a game fun for everyone?', ['Play kindly', 'Cheat to win', 'Leave friends out'], 0, 'Kind play helps everyone feel welcome.'],
  ) },
  { id: 'sports-6-12', topicId: 'sports', ageTier: 'middle', title: 'How practice builds a skill', minutes: 6, content: 'Practice gives your brain and body a chance to repeat a movement and learn from feedback. Rest matters too: muscles recover between sessions, and a small, steady routine often works better than one very long practice.', quiz: quiz(
    ['What does feedback help a learner do?', ['Adjust and improve a movement', 'Skip every practice', 'Avoid learning'], 0, 'Feedback helps you notice what to adjust next time.'],
    ['Why is rest part of practice?', ['It gives the body time to recover', 'It makes skills disappear', 'It replaces every lesson'], 0, 'Rest supports recovery and helps keep a practice routine sustainable.'],
  ) },
  { id: 'sports-13-20', topicId: 'sports', ageTier: 'older', title: 'The science of recovery', minutes: 9, content: 'Training creates a stimulus; recovery lets the body adapt to it. Sleep, hydration, nutrition, and planned lighter sessions all contribute. More training is not always better—performance depends on balancing challenge with recovery.', quiz: quiz(
    ['What allows the body to adapt after training?', ['Recovery', 'Ignoring fatigue', 'Skipping sleep'], 0, 'Adaptation happens as the body recovers from a training stimulus.'],
    ['Which is part of recovery?', ['Sleep', 'Training at maximum effort every day', 'Avoiding water'], 0, 'Sleep is one of several important recovery supports.'],
  ) },
  { id: 'vocabulary-1-5', topicId: 'vocabulary', ageTier: 'early', title: 'A word for wondering', minutes: 4, content: 'Curious means wanting to know more. If you ask, “Why is the moon bright?” you are curious. Questions help our minds grow!', quiz: quiz(
    ['What does curious mean?', ['Wanting to know more', 'Ready for bed', 'Very tiny'], 0, 'Curious means eager to learn or find out.'],
    ['What can help our minds grow?', ['Questions', 'Keeping every question secret', 'Closing a book'], 0, 'Asking questions helps us learn new things.'],
  ) },
  { id: 'vocabulary-6-12', topicId: 'vocabulary', ageTier: 'middle', title: 'Words with more than one meaning', minutes: 6, content: 'Some words have several meanings. A “bright” room has lots of light, while a “bright” idea is clever. The surrounding words—called context—help readers work out which meaning fits.', quiz: quiz(
    ['What can help you choose the right meaning?', ['Context', 'The number of letters', 'The font color'], 0, 'Context gives clues about how a word is being used.'],
    ['In “a bright idea,” what does bright mean?', ['Clever', 'Full of sunlight', 'Very loud'], 0, 'Here, bright describes an idea as clever.'],
  ) },
  { id: 'vocabulary-13-20', topicId: 'vocabulary', ageTier: 'older', title: 'Precision, nuance, and word choice', minutes: 8, content: 'Words that seem similar can carry different shades of meaning. “Confident” suggests trust in one’s ability; “arrogant” implies an exaggerated sense of superiority. Precise word choice helps a writer communicate not only facts, but attitude.', quiz: quiz(
    ['What can nuance describe?', ['A subtle shade of meaning', 'A spelling mistake', 'A punctuation mark'], 0, 'Nuance is a small but meaningful difference in expression.'],
    ['Which word choice suggests an exaggerated sense of superiority?', ['Arrogant', 'Confident', 'Curious'], 0, 'Arrogant carries a negative judgment about excessive superiority.'],
  ) },
  { id: 'current-1-5', topicId: 'current', ageTier: 'early', title: 'News helps us learn', minutes: 4, content: 'News tells us about things happening nearby and far away. A trusted grown-up can help you understand a story and answer your questions.', quiz: quiz(
    ['What can news tell us about?', ['Things happening in the world', 'Only make-believe dragons', 'Tomorrow’s exact weather everywhere'], 0, 'News shares information about real events.'],
    ['Who can help a young learner understand a story?', ['A trusted grown-up', 'A stranger online', 'Nobody ever'], 0, 'A trusted grown-up can explain a story and answer questions.'],
  ) },
  { id: 'current-6-12', topicId: 'current', ageTier: 'middle', title: 'How to read a news story', minutes: 7, content: 'A useful first read asks: who is reporting this, what happened, and when? Look for more than one reliable source before deciding what a claim means. Separate what the article knows from what it is still investigating.', quiz: quiz(
    ['What is useful to check first?', ['Who reported it and when', 'How many emojis it uses', 'Whether the headline rhymes'], 0, 'The source and publication time help you understand a report.'],
    ['Why compare reliable sources?', ['To check claims and context', 'To make every story identical', 'To avoid reading the article'], 0, 'Comparing sources can clarify evidence and important context.'],
  ) },
  { id: 'current-13-20', topicId: 'current', ageTier: 'older', title: 'A framework for evaluating claims', minutes: 9, content: 'When a current-affairs claim appears, trace it to its original source, check the date and evidence, and distinguish reporting from commentary. Independent corroboration strengthens confidence, but uncertainty should remain visible when evidence is incomplete.', quiz: quiz(
    ['What should you do when possible?', ['Trace a claim to its original source', 'Rely only on a cropped screenshot', 'Ignore the date'], 0, 'An original source helps you inspect the evidence directly.'],
    ['What should readers do when evidence is incomplete?', ['Keep uncertainty visible', 'Present guesses as facts', 'Stop asking questions'], 0, 'Good evaluation communicates what is known and what remains uncertain.'],
  ) },
];

export const TIER_LABELS = {
  early: 'Ages 1–5',
  middle: 'Ages 6–12',
  older: 'Ages 13–20',
};

export function getAgeTier(age) {
  if (age <= 5) return 'early';
  if (age <= 12) return 'middle';
  return 'older';
}

export function getDailyLesson(lessons, date = new Date()) {
  if (!lessons.length) return null;
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return lessons[((day % lessons.length) + lessons.length) % lessons.length];
}
