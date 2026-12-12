const riddleBank = {
  academic: [
    { question: 'I have three straight sides and three corners. What shape am I?', answer: 'triangle', explanation: 'A triangle has three sides and three angles.' },
    { question: 'I am the only even prime number. What number am I?', answer: 'two', accepted: ['2'], explanation: 'Two has exactly two factors, 1 and 2.' },
    { question: 'Multiply me by 7 and you get 42. What number am I?', answer: 'six', accepted: ['6'], explanation: '42 divided by 7 is 6.' },
    { question: 'Add 5 to me and the answer is 12. What number am I?', answer: 'seven', accepted: ['7'], explanation: '12 minus 5 is 7.' },
    { question: 'What is 0.75 as a fraction in simplest form?', answer: '3/4', accepted: ['three quarters', 'three fourths'], explanation: 'Three divided by four equals 0.75.' },
    { question: 'A rectangle is 8 cm long and 5 cm wide. What is its area in square centimetres?', answer: '40', accepted: ['forty'], explanation: 'Area is length times width: 8 times 5 equals 40 square centimetres.' },
    { question: 'I am the planet called the Red Planet. Which planet am I?', answer: 'Mars', explanation: 'Iron-rich dust gives Mars its reddish appearance.' },
    { question: 'Plants take me from the air during photosynthesis. What gas am I?', answer: 'carbon dioxide', explanation: 'Plants use carbon dioxide, water, and light to make sugars.' },
    { question: 'Two hydrogen atoms and one oxygen atom make me. What am I?', answer: 'water', accepted: ['h2o'], explanation: 'A water molecule has the formula H2O.' },
    { question: 'I keep planets in orbit around the Sun. What force am I?', answer: 'gravity', explanation: 'Gravity attracts objects with mass and keeps planets in orbit.' },
    { question: 'I am the largest organ of the human body. What am I?', answer: 'skin', explanation: 'Skin covers and protects the body.' },
    { question: 'At sea level, water boils at about how many degrees Celsius?', answer: '100', accepted: ['100 degrees', '100 celsius', '100 degrees celsius'], explanation: 'At standard atmospheric pressure, water boils at 100 degrees Celsius.' },
    { question: 'I am the star closest to Earth. What am I?', answer: 'the Sun', accepted: ['sun'], explanation: 'The Sun is the star at the centre of our solar system.' },
    { question: 'I am the smallest basic unit that can carry out the processes of life. What am I?', answer: 'cell', explanation: 'Living organisms are made of one or more cells.' },
    { question: 'Plants use light energy to make food in a process called what?', answer: 'photosynthesis', explanation: 'Photosynthesis stores light energy in sugars made by plants.' },
    { question: 'How many hours are there in one full day?', answer: '24', accepted: ['24 hours', 'twenty four', 'twenty four hours'], explanation: 'One day has 24 hours.' },
    { question: 'Two lines that meet at a 90-degree angle are called what?', answer: 'perpendicular lines', accepted: ['perpendicular'], explanation: 'Perpendicular lines meet at a right angle.' },
    { question: 'How many degrees are in one complete turn?', answer: '360', accepted: ['360 degrees'], explanation: 'A complete turn measures 360 degrees.' },
    { question: 'A square has sides of 4 cm. What is its perimeter in centimetres?', answer: '16', accepted: ['16 cm', 'sixteen'], explanation: 'A square has four equal sides, so 4 times 4 cm is 16 cm.' },
    { question: 'Which fraction is equivalent to one half: 2/4, 2/3, or 3/5?', answer: '2/4', accepted: ['two fourths', 'two quarters'], explanation: 'Two quarters simplifies to one half.' },
    { question: 'Three of eight equal pieces are shaded. What fraction is shaded?', answer: '3/8', accepted: ['three eighths'], explanation: 'The numerator counts the shaded pieces and the denominator counts all pieces.' },
    { question: 'I am the prime number between 10 and 12. What number am I?', answer: 'eleven', accepted: ['11'], explanation: 'Eleven is divisible only by 1 and itself.' },
    { question: 'An angle measuring exactly 90 degrees is called what?', answer: 'right angle', accepted: ['a right angle'], explanation: 'A right angle measures 90 degrees.' },
    { question: 'I have four equal sides and four right angles. What shape am I?', answer: 'square', explanation: 'A square has four equal sides and four right angles.' },
    { question: 'How many months are there in one year?', answer: '12', accepted: ['twelve'], explanation: 'A year has 12 months.' },
    { question: 'I am the largest continent on Earth. Which continent am I?', answer: 'Asia', explanation: 'Asia is the largest continent by area and population.' },
    { question: 'A standard compass needle points toward which direction?', answer: 'north', explanation: 'A compass aligns with the magnetic field of Earth and indicates north.' },
    { question: 'I am the usual opposite of hot. What word am I?', answer: 'cold', explanation: 'Cold is the opposite of hot.' },
    { question: 'I name a person, place, thing, or idea. What part of speech am I?', answer: 'noun', explanation: 'Nouns name people, places, things, and ideas.' },
    { question: 'I tell what someone or something does or is. What part of speech am I?', answer: 'verb', explanation: 'Verbs express actions or states of being.' },
    { question: 'I describe a noun, as in a bright star. What part of speech am I?', answer: 'adjective', explanation: 'Adjectives describe nouns.' },
    { question: 'In British English, what punctuation mark usually ends a statement?', answer: 'full stop', accepted: ['period'], explanation: 'A full stop, also called a period, ends a statement.' },
    { question: 'I am the capital city of Nigeria. Which city am I?', answer: 'Abuja', explanation: 'Abuja is the capital city of Nigeria.' },
    { question: 'I am the largest ocean on Earth. Which ocean am I?', answer: 'Pacific Ocean', accepted: ['Pacific'], explanation: 'The Pacific Ocean is the largest and deepest ocean.' },
    { question: 'How many centimetres are in one metre?', answer: '100', accepted: ['one hundred', '100 centimetres', '100 centimeters'], explanation: 'One metre is equal to 100 centimetres.' },
    { question: 'How many minutes are in one hour?', answer: '60', accepted: ['sixty', '60 minutes'], explanation: 'One hour has 60 minutes.' },
  ],
  morals: [
    { question: 'You find a pencil on the classroom floor and do not know who owns it. What is a fair thing to do?', answer: 'Give it to the teacher or lost-and-found so its owner can find it.', explanation: 'Honesty means trying to return something that belongs to someone else.' },
    { question: 'A new student is sitting alone at lunch. What kind action could you take?', answer: 'Invite them to sit with you and include them in the conversation.', explanation: 'A welcoming invitation can help someone feel that they belong.' },
    { question: 'You make a mistake that affects your group. What should you do first?', answer: 'Be honest about the mistake, apologize, and help fix it.', explanation: 'Taking responsibility helps rebuild trust and solve the problem.' },
    { question: 'A friend asks you to keep a secret, but says someone may be in danger. What is the caring choice?', answer: 'Tell a trusted adult who can help keep everyone safe.', explanation: 'Safety matters more than keeping a secret about possible harm.' },
    { question: 'Two classmates disagree while you are speaking together. How can you show respect?', answer: 'Listen to each person without interrupting, then respond calmly.', explanation: 'Listening fairly helps everyone feel heard.' },
    { question: 'You are waiting in a line and someone arrives after you. What is the fair action?', answer: 'Let people keep their place and wait for your own turn.', explanation: 'Taking turns gives everyone an equal chance.' },
    { question: 'Your group has a project, but one person is doing all the work. What could you do?', answer: 'Share the tasks fairly and check that everyone has a useful role.', explanation: 'Teamwork means contributing and sharing responsibility.' },
    { question: 'You see an unkind message about a classmate online. What is a helpful response?', answer: 'Do not forward it; support the classmate and tell a trusted adult if needed.', explanation: 'Refusing to spread hurtful content protects people from further harm.' },
    { question: 'You borrowed a library book and finished reading it. What should you remember to do?', answer: 'Return it on time and in good condition.', explanation: 'Keeping a borrowed item safe shows responsibility.' },
    { question: 'You win a game and notice your friend feels disappointed. What is good sportsmanship?', answer: 'Celebrate kindly and encourage your friend to keep trying.', explanation: 'Winning is best when it does not involve putting others down.' },
    { question: 'A classmate is left out when teams are chosen. What could you do?', answer: 'Invite them to join your team or help make sure teams include everyone.', explanation: 'Inclusion helps people take part and feel respected.' },
    { question: 'You agree to finish a task for your family. What shows responsibility?', answer: 'Do the task carefully, or explain early if you need help or more time.', explanation: 'Following through, and communicating honestly, builds trust.' },
    { question: 'You hear a rumor about someone but do not know if it is true. What should you do?', answer: 'Do not spread it; check facts with a reliable person if it matters.', explanation: 'Pausing before repeating a claim protects people from unfair harm.' },
    { question: 'You accidentally damage something at school. What is the honest next step?', answer: 'Tell the responsible adult what happened and offer to help make it right.', explanation: 'Admitting what happened is the first step to repairing the damage.' },
    { question: 'You have a snack and a friend says they forgot theirs. How can you be generous while respecting your own needs?', answer: 'Offer to share if you are comfortable, or help them find another option.', explanation: 'Generosity can include sharing and finding help without pressure.' },
    { question: 'You notice a tap running in an empty room. What responsible action can you take?', answer: 'Turn it off if safe and let an adult know if it is broken.', explanation: 'Caring for water and shared resources helps everyone.' },
    { question: 'Someone speaks differently from you or has a different background. What is respectful?', answer: 'Listen with curiosity and do not mock their words, culture, or identity.', explanation: 'Respect means treating differences with dignity.' },
    { question: 'A friend apologizes after upsetting you. What can you do?', answer: 'Listen, say how you feel, and decide whether you are ready to forgive while keeping healthy boundaries.', explanation: 'Forgiveness is personal, and kindness can coexist with boundaries.' },
    { question: 'Your team presents an idea that came from another member. What is fair?', answer: 'Give that teammate credit and acknowledge everyone who contributed.', explanation: 'Giving credit recognizes the effort and ideas of others.' },
    { question: 'You find a wallet in a public place. What should you do?', answer: 'Give it to a trusted adult or the lost-and-found office without taking anything.', explanation: 'Returning lost property is an honest choice.' },
    { question: 'You have an important point, but someone else is still speaking. What shows patience?', answer: 'Wait until they finish, then ask for a turn to share your point.', explanation: 'Patience gives others the same chance to speak that you want.' },
    { question: 'A friend loses a competition and looks sad. What is an empathetic thing to say or do?', answer: 'Acknowledge their feelings, listen, and remind them their effort matters.', explanation: 'Empathy begins by noticing and respecting how another person feels.' },
    { question: 'You think a classroom rule is unfair. How can you raise the concern constructively?', answer: 'Explain your concern respectfully and ask a teacher to discuss it.', explanation: 'Calm discussion can help people understand and improve a rule.' },
    { question: 'You see litter near a shared playground. What is a responsible choice?', answer: 'Put it in a bin if it is safe, or tell someone who can help.', explanation: 'Looking after shared places benefits the whole community.' },
    { question: 'Your group cannot agree on which activity to do. What is a cooperative solution?', answer: 'Take turns choosing or find an option everyone can accept.', explanation: 'Compromise helps a group move forward fairly.' },
    { question: 'A classmate asks for help with a difficult maths problem. How can you help them learn?', answer: 'Explain the steps and let them try, instead of simply doing it for them.', explanation: 'Teaching the process supports confidence and understanding.' },
    { question: 'You promised to help but now cannot make it. What is the considerate response?', answer: 'Tell the person as soon as possible, explain honestly, and discuss another way to help.', explanation: 'Early communication gives others time to make a new plan.' },
    { question: 'Someone has an accent you are not used to hearing. What is a kind response?', answer: 'Pay attention to what they are saying and speak to them respectfully.', explanation: 'An accent is not a reason to tease or dismiss someone.' },
    { question: 'You feel angry during an argument. What can help you respond without hurting someone?', answer: 'Pause, take a breath, and speak when you can use calm words.', explanation: 'Self-control gives you a moment to choose a helpful response.' },
    { question: 'A friend shares a private photo with you and asks you not to forward it. What should you do?', answer: 'Do not share it; respect their consent and ask a trusted adult for help if safety is at risk.', explanation: 'Private images should not be shared without permission.' },
    { question: 'You are tempted to copy homework completed by another student. What is the honest alternative?', answer: 'Do your own work and ask the teacher or classmate to explain a step you do not understand.', explanation: 'Integrity means showing your own learning and asking for support.' },
    { question: 'A friend asks you to do something that feels unsafe. What is a strong and sensible choice?', answer: 'Say no clearly, move to a safer place, and talk to a trusted adult.', explanation: 'Protecting your safety is more important than pleasing someone.' },
    { question: 'Your team wins a match. How can you show respect to the other team?', answer: 'Thank them for playing and congratulate them on their effort.', explanation: 'Sportsmanship respects people on every side of a game.' },
    { question: 'A classmate makes a mistake while reading aloud and others laugh. What could you do?', answer: 'Do not join in; offer encouragement and help make the room feel safe.', explanation: 'Compassion helps people recover from embarrassment.' },
    { question: 'A shared classroom book is becoming worn. What can everyone do?', answer: 'Handle it carefully and return it to its place so others can use it.', explanation: 'Stewardship means caring for things the community shares.' },
    { question: 'Two friends both want to lead the same activity. What fair plan could they try?', answer: 'Share the leadership, take turns, or agree on roles together.', explanation: 'A fair solution recognizes both contributions.' },
  ],
  mental: [
    { question: 'I have many keys but open no locks. I can make music when you press them. What am I?', answer: 'piano', accepted: ['a piano'], explanation: 'A piano has musical keys, not keys for locks.' },
    { question: 'The more I dry, the wetter I become. What am I?', answer: 'towel', accepted: ['a towel'], explanation: 'A towel gets wet as it dries another thing.' },
    { question: 'I can answer you without a mouth and repeat your words without a mind. What am I?', answer: 'echo', explanation: 'An echo is sound reflected back to you.' },
    { question: 'I have a face and hands, but no arms. I tell you when it is time to go. What am I?', answer: 'clock', accepted: ['a clock'], explanation: 'A clock has a face and hands that show time.' },
    { question: 'I show roads and towns, but I have no cars or people living in me. What am I?', answer: 'map', accepted: ['a map'], explanation: 'A map represents places without containing the real places.' },
    { question: 'The more you take away from me, the larger I become. What am I?', answer: 'hole', accepted: ['a hole'], explanation: 'Removing material makes a hole bigger.' },
    { question: 'I have an eye but cannot see. I help thread pass through cloth. What am I?', answer: 'needle', accepted: ['a needle'], explanation: 'A sewing needle has an eye for its thread.' },
    { question: 'I have a neck but no head, and I can hold a drink. What am I?', answer: 'bottle', accepted: ['a bottle'], explanation: 'A bottle has a neck and holds liquid.' },
    { question: 'I can travel around the world while staying in one corner of an envelope. What am I?', answer: 'stamp', accepted: ['a stamp', 'postage stamp'], explanation: 'A stamp stays in the envelope corner as the letter travels.' },
    { question: 'I have many teeth but I never bite. What am I?', answer: 'comb', accepted: ['a comb'], explanation: 'A comb has teeth that help arrange hair.' },
    { question: 'I have a head and a foot, four legs, and I never walk. What am I?', answer: 'bed', accepted: ['a bed'], explanation: 'A bed has a head, a foot, and legs.' },
    { question: 'I have pages full of days and dates, and I help you know what comes next. What am I?', answer: 'calendar', accepted: ['a calendar'], explanation: 'A calendar organizes days, weeks, and months.' },
    { question: 'How many months of the year have at least 28 days?', answer: '12', accepted: ['twelve', 'all of them', 'every month'], explanation: 'Every month has at least 28 days.' },
    { question: 'You can catch me, but you cannot throw me. What am I?', answer: 'cold', accepted: ['a cold'], explanation: 'People can catch a cold, but it is not something they can throw.' },
    { question: 'I go up with every birthday and never go down. What am I?', answer: 'age', accepted: ['your age'], explanation: 'Your age increases as birthdays pass.' },
    { question: 'I have rings but no fingers. Count them to learn how old I am. What am I?', answer: 'tree', accepted: ['a tree', 'tree trunk'], explanation: 'Growth rings in a tree can show its age.' },
    { question: 'I wear a cap and have a stem, but I am not a person. What am I?', answer: 'mushroom', accepted: ['a mushroom'], explanation: 'A mushroom has a cap and stem.' },
    { question: 'I keep money safe and may have branches, but I have no leaves. What am I?', answer: 'bank', accepted: ['a bank'], explanation: 'A bank can have branches in different places.' },
    { question: 'I have 52 cards and 13 hearts, but I am not alive. What am I?', answer: 'deck of cards', accepted: ['a deck of cards', 'playing cards', 'deck'], explanation: 'A standard deck has 52 cards, including 13 hearts.' },
    { question: 'I can fill an entire room but take up no space. What am I?', answer: 'light', explanation: 'Light can spread through a room without taking up physical space.' },
    { question: 'I fall from clouds but never climb back into them as the same drops. What am I?', answer: 'rain', explanation: 'Rain falls from clouds; the water later moves through the water cycle.' },
    { question: 'My name begins and ends with T, and I can hold tea inside. What am I?', answer: 'teapot', accepted: ['a teapot'], explanation: 'A teapot begins and ends with the letter T and holds tea.' },
    { question: 'You can make me, keep me, or break me, but you cannot hold me in your hand. What am I?', answer: 'promise', accepted: ['a promise'], explanation: 'A promise is a commitment, not a physical object.' },
    { question: 'I have a spine, pages, and a cover, but no bones. What am I?', answer: 'book', accepted: ['a book'], explanation: 'A book has a spine and pages.' },
    { question: 'I have a thumb and four fingers, but I am not alive. What am I?', answer: 'glove', accepted: ['a glove'], explanation: 'A glove has spaces for a thumb and fingers.' },
    { question: 'Two fathers and two sons go fishing, but there are only three people. How is that possible?', answer: 'A grandfather, a father, and a son.', accepted: ['grandfather father son', 'grandfather dad son', 'grandfather father child'], explanation: 'The middle person is both a son and a father.' },
    { question: 'You take two apples from a group of three. How many apples do you have?', answer: 'two', accepted: ['2'], explanation: 'You have the two apples that you took.' },
    { question: 'Before people climbed Mount Everest, what was the highest mountain on Earth?', answer: 'Mount Everest', accepted: ['Everest'], explanation: 'Everest was still the highest mountain before anyone climbed it.' },
    { question: 'Five sisters each have the same one brother. How many children are in the family?', answer: 'six', accepted: ['6'], explanation: 'The five sisters share one brother: five plus one is six.' },
    { question: 'What word is spelled "incorrectly" in every dictionary?', answer: 'incorrectly', explanation: 'The word "incorrectly" is spelled that way in dictionaries.' },
    { question: 'I have a head and a tail but no body, and I can be flipped. What am I?', answer: 'coin', accepted: ['a coin'], explanation: 'A coin has heads and tails sides.' },
    { question: 'What can you hold with your left hand but not with your right hand?', answer: 'right elbow', accepted: ['your right elbow'], explanation: 'Your left hand can hold your right elbow; your right hand cannot hold itself that way.' },
    { question: 'I have eyes all over my body but cannot see. What am I?', answer: 'potato', accepted: ['a potato'], explanation: 'The small buds on a potato are called eyes.' },
    { question: 'I run, have a bed, and sometimes have a mouth, but I never sleep. What am I?', answer: 'river', accepted: ['a river'], explanation: 'A river runs in a riverbed and flows toward its mouth.' },
    { question: 'I am full of holes but can still hold water. What am I?', answer: 'sponge', accepted: ['a sponge'], explanation: 'A sponge absorbs and holds water in its many pores.' },
    { question: 'I begin with E, end with E, and can carry one letter inside. What am I?', answer: 'envelope', accepted: ['an envelope'], explanation: 'An envelope begins and ends with E and can hold a letter.' },
  ],
};

const categoryLabels = {
  academic: 'Academic riddles',
  morals: 'Good morals riddles',
  mental: 'Mental riddles',
};

const totalRiddles = Object.values(riddleBank).reduce((total, riddles) => total + riddles.length, 0);
if (totalRiddles <= 100) throw new Error(`The riddle collection must contain more than 100 riddles; found ${totalRiddles}.`);

const categoryButtons = document.querySelectorAll('[data-riddle-category]');
const riddleToggle = document.querySelector('#riddle-toggle');
const riddleContent = document.querySelector('#riddle-content');
const categoryPicker = document.querySelector('#riddle-categories');
const workspace = document.querySelector('#riddle-workspace');
const picker = document.querySelector('#riddle-picker');
const currentRiddle = document.querySelector('#riddle-current');
const selector = document.querySelector('#riddle-selector');
const categoryTitle = document.querySelector('#riddle-category-title');
const categoryCount = document.querySelector('#riddle-category-count');
const riddleProgress = document.querySelector('#riddle-progress');
const riddleQuestion = document.querySelector('#riddle-question');
const answerForm = document.querySelector('#riddle-answer-form');
const answerInput = document.querySelector('#riddle-answer');
const checkButton = document.querySelector('#riddle-check');
const feedback = document.querySelector('#riddle-feedback');
const previousButton = document.querySelector('#riddle-previous');
const nextButton = document.querySelector('#riddle-next');
const backToCategoriesButton = document.querySelector('#riddle-back-categories');
const chooseAnotherButton = document.querySelector('#riddle-choose-another');
let activeCategory = '';
let activeIndex = 0;
let hasAnswered = false;

document.querySelector('#riddle-total').textContent = String(totalRiddles);

function getActiveRiddles() {
  return riddleBank[activeCategory] || [];
}

function showCategory(category) {
  const riddles = riddleBank[category];
  if (!riddles) return;

  activeCategory = category;
  activeIndex = 0;
  categoryTitle.textContent = categoryLabels[category];
  categoryCount.textContent = `${riddles.length} riddles · Choose one to open it.`;
  selector.replaceChildren();
  riddles.forEach((riddle, index) => {
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = `Riddle ${index + 1}: ${riddle.question}`;
    selector.append(option);
  });
  selector.value = '0';
  categoryButtons.forEach((button) => {
    button.setAttribute('aria-expanded', String(button.dataset.riddleCategory === category));
  });
  categoryPicker.hidden = true;
  workspace.hidden = false;
  picker.hidden = false;
  currentRiddle.hidden = true;
  selector.focus();
}

function showPicker() {
  picker.hidden = false;
  currentRiddle.hidden = true;
  selector.value = String(activeIndex);
  selector.focus();
}

function renderRiddle() {
  const riddles = getActiveRiddles();
  const riddle = riddles[activeIndex];
  if (!riddle) throw new Error(`No riddle exists at index ${activeIndex} for ${activeCategory}.`);

  riddleProgress.textContent = `${categoryLabels[activeCategory]} · Riddle ${activeIndex + 1} of ${riddles.length}`;
  riddleQuestion.textContent = riddle.question;
  answerInput.value = '';
  answerInput.readOnly = false;
  checkButton.disabled = false;
  feedback.textContent = '';
  feedback.hidden = true;
  feedback.classList.remove('is-incorrect');
  previousButton.disabled = activeIndex === 0;
  nextButton.disabled = true;
  nextButton.textContent = activeIndex === riddles.length - 1 ? 'Back to riddle list →' : 'Next riddle →';
  selector.value = String(activeIndex);
  picker.hidden = true;
  currentRiddle.hidden = false;
  hasAnswered = false;
  answerInput.focus();
}

function normalizeAnswer(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/^(a|an|the)\s+/, '');
}

categoryButtons.forEach((button) => {
  const riddles = riddleBank[button.dataset.riddleCategory];
  if (!riddles) throw new Error(`Unknown riddle category: ${button.dataset.riddleCategory}.`);
  button.querySelector('span').textContent = `${riddles.length} riddles · ${button.querySelector('span').textContent}`;
  button.addEventListener('click', () => showCategory(button.dataset.riddleCategory));
});

riddleToggle.addEventListener('click', () => {
  const isExpanded = riddleToggle.getAttribute('aria-expanded') === 'true';
  riddleToggle.setAttribute('aria-expanded', String(!isExpanded));
  riddleContent.hidden = isExpanded;

  if (isExpanded) {
    riddleToggle.focus();
  } else if (workspace.hidden) {
    categoryButtons[0]?.focus();
  } else if (!currentRiddle.hidden) {
    (hasAnswered ? nextButton : answerInput).focus();
  } else {
    selector.focus();
  }
});

document.querySelector('#riddle-open').addEventListener('click', () => {
  activeIndex = Number(selector.value);
  renderRiddle();
});
backToCategoriesButton.addEventListener('click', () => {
  workspace.hidden = true;
  categoryPicker.hidden = false;
  categoryButtons.forEach((button) => button.setAttribute('aria-expanded', 'false'));
  currentRiddle.hidden = true;
  categoryPicker.querySelector('button').focus();
});
chooseAnotherButton.addEventListener('click', showPicker);
previousButton.addEventListener('click', () => {
  if (activeIndex <= 0) return;
  activeIndex -= 1;
  renderRiddle();
});
nextButton.addEventListener('click', () => {
  const riddles = getActiveRiddles();
  if (!hasAnswered) return;
  if (activeIndex >= riddles.length - 1) {
    showPicker();
    return;
  }
  activeIndex += 1;
  renderRiddle();
});
answerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (hasAnswered) return;

  const response = answerInput.value.trim();
  if (!response) {
    answerInput.focus();
    return;
  }

  const riddle = getActiveRiddles()[activeIndex];
  if (activeCategory === 'morals') {
    feedback.textContent = `Thank you for reflecting. One thoughtful response is: ${riddle.answer} ${riddle.explanation}`;
  } else {
    const acceptedAnswers = [riddle.answer, ...(riddle.accepted || [])].map(normalizeAnswer);
    const isCorrect = acceptedAnswers.includes(normalizeAnswer(response));
    feedback.textContent = isCorrect
      ? `That's right! ${riddle.explanation}`
      : `Not quite. A suggested answer is: ${riddle.answer}. ${riddle.explanation}`;
    feedback.classList.toggle('is-incorrect', !isCorrect);
  }

  hasAnswered = true;
  answerInput.readOnly = true;
  checkButton.disabled = true;
  feedback.hidden = false;
  nextButton.disabled = false;
  nextButton.focus();
});
