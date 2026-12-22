const STORAGE_KEYS = {
  records: 'distinct-youngsters-account-progress',
  dailyPractice: 'distinct-youngsters-daily-practice',
};
const FREE_QUESTION_LIMIT = 20;
const MAX_QUESTIONS_PER_QUIZ = 60;
const SECONDS_PER_QUESTION = 0;
const QUESTION_COUNT_OPTIONS = [20, 50, 60];
const PROFILE_CONSENT_VERSION = 'quiz-profile-v1';
const EXAM_STANDARD_LABELS = {
  year6: 'Year 6',
  year7: 'Year 7',
  year8: 'Year 8',
  year9: 'Year 9',
  jss1: 'JSS 1',
  jss2: 'JSS 2',
  jss3: 'JSS 3',
  ss1: 'SS 1',
  ss2: 'SS 2',
  ss3: 'SS 3',
  year10: 'Year 10',
  year11: 'Year 11',
  year12: 'Year 12',
};
const EXAM_TRACK_LABELS = {
  waec: 'WAEC-style',
  neco: 'NECO-style',
  jamb: 'JAMB/UTME-style',
  gcse: 'GCSE-style',
};
const CURRICULUM_BANK_SOURCES = {
  math: './question-bank/nigeria-jss1-mathematics.md',
  science: './question-bank/nigeria-jss1-basic-science.md',
  english: './question-bank/nigeria-jss1-english-studies.md',
};
const CURRICULUM_BANK_CATEGORIES = {
  math: 'MATHEMATICS · NIGERIA JSS 1',
  science: 'BASIC SCIENCE · NIGERIA JSS 1',
  english: 'ENGLISH STUDIES · NIGERIA JSS 1',
};

const questionBank = {
  math: [
    { category: 'MATHEMATICS', question: 'What is 15% of 200?', answers: ['20', '30', '35', '40'], correct: 1, fact: '10% of 200 is 20 and 5% is 10, so 15% is 30.' },
    { category: 'MATHEMATICS', question: 'Which number is a prime number?', answers: ['21', '27', '29', '33'], correct: 2, fact: '29 has exactly two factors: 1 and 29.' },
    { category: 'MATHEMATICS', question: 'What is the area of a rectangle 8 cm long and 5 cm wide?', answers: ['13 cm²', '26 cm²', '40 cm²', '80 cm²'], correct: 2, fact: 'Area = length × width, so 8 × 5 = 40 cm².' },
    { category: 'MATHEMATICS', question: 'What is the next term: 3, 6, 12, 24, …?', answers: ['30', '36', '42', '48'], correct: 3, fact: 'Each term doubles, so 24 × 2 = 48.' },
    { category: 'MATHEMATICS', question: 'What is 3/4 as a decimal?', answers: ['0.25', '0.34', '0.70', '0.75'], correct: 3, fact: '3 ÷ 4 = 0.75.' },
    { category: 'MATHEMATICS', question: 'What is 7 × 8?', answers: ['54', '56', '58', '64'], correct: 1, fact: 'Seven groups of eight make 56.' },
    { category: 'MATHEMATICS', question: 'If x + 8 = 15, what is x?', answers: ['5', '7', '8', '23'], correct: 1, fact: 'Subtract 8 from both sides: x = 7.' },
    { category: 'MATHEMATICS', question: 'What is the perimeter of a square with side 7 cm?', answers: ['14 cm', '21 cm', '28 cm', '49 cm'], correct: 2, fact: 'Perimeter = 4 × side = 28 cm.' },
    { category: 'MATHEMATICS', question: 'How many metres are in 1 kilometre?', answers: ['100', '500', '1,000', '10,000'], correct: 2, fact: 'Kilo means 1,000.' },
    { category: 'MATHEMATICS', question: 'What is the value of 9²?', answers: ['18', '72', '81', '99'], correct: 2, fact: '9 × 9 = 81.' },
    { category: 'MATHEMATICS', question: 'What is the mean of 4, 6 and 8?', answers: ['5', '6', '7', '18'], correct: 1, fact: '(4 + 6 + 8) ÷ 3 = 6.' },
    { category: 'MATHEMATICS', question: 'What is 5³?', answers: ['15', '25', '75', '125'], correct: 3, fact: '5³ = 5 × 5 × 5 = 125.' },
    { category: 'MATHEMATICS', question: 'What is the square root of 81?', answers: ['7', '8', '9', '10'], correct: 2, fact: '9 × 9 = 81.' },
    { category: 'MATHEMATICS', question: 'What is 18 ÷ 3 + 4?', answers: ['6', '10', '14', '22'], correct: 1, fact: '18 ÷ 3 = 6, then 6 + 4 = 10.' },
    { category: 'MATHEMATICS', question: 'A circle has radius 5 cm. What is the diameter?', answers: ['5 cm', '10 cm', '15 cm', '25 cm'], correct: 1, fact: 'Diameter = 2 × radius = 10 cm.' },
    { category: 'MATHEMATICS', question: 'What is 25% more than 80?', answers: ['90', '100', '105', '120'], correct: 1, fact: '25% of 80 is 20, so 80 + 20 = 100.' },
    { category: 'MATHEMATICS', question: 'Simplify 12/16.', answers: ['2/3', '3/4', '4/5', '6/8'], correct: 1, fact: 'Divide numerator and denominator by 4 to get 3/4.' },
    { category: 'MATHEMATICS', question: 'What is 2/3 of 30?', answers: ['10', '15', '20', '25'], correct: 2, fact: '30 ÷ 3 = 10, then 10 × 2 = 20.' },
    { category: 'MATHEMATICS', question: 'What is 8% of 250?', answers: ['16', '20', '25', '32'], correct: 1, fact: '1% of 250 is 2.5; 8% is 20.' },
    { category: 'MATHEMATICS', question: 'How many degrees are in a straight angle?', answers: ['90°', '120°', '180°', '360°'], correct: 2, fact: 'A straight line forms a 180° angle.' },
  ],
  science: [
    { category: 'SCIENCE', question: 'Which planet is known as the Red Planet?', answers: ['Venus', 'Mars', 'Jupiter', 'Mercury'], correct: 1, fact: 'Mars appears red because of iron-rich dust on its surface.' },
    { category: 'SCIENCE', question: 'What gas do plants absorb from the air for photosynthesis?', answers: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], correct: 2, fact: 'Plants take in carbon dioxide and use sunlight to make food.' },
    { category: 'SCIENCE', question: 'What is the largest organ of the human body?', answers: ['The liver', 'The brain', 'The lungs', 'The skin'], correct: 3, fact: 'The skin is the body’s largest organ.' },
    { category: 'SCIENCE', question: 'Which force keeps planets in orbit around the Sun?', answers: ['Magnetism', 'Gravity', 'Friction', 'Electricity'], correct: 1, fact: 'Gravity keeps planets moving around the Sun.' },
    { category: 'SCIENCE', question: 'At sea level, water boils at what temperature?', answers: ['0°C', '50°C', '100°C', '150°C'], correct: 2, fact: 'At standard pressure, water boils at 100°C.' },
    { category: 'SCIENCE', question: 'Which part of the plant absorbs water from the soil?', answers: ['The flower', 'The leaves', 'The roots', 'The stem'], correct: 2, fact: 'Roots absorb water and minerals from the soil.' },
    { category: 'SCIENCE', question: 'How many legs do insects usually have?', answers: ['Four', 'Six', 'Eight', 'Ten'], correct: 1, fact: 'Insects have six legs.' },
    { category: 'SCIENCE', question: 'Which state of matter keeps its volume but changes shape?', answers: ['Solid', 'Liquid', 'Gas', 'Plasma'], correct: 1, fact: 'Liquids have fixed volume but take the shape of their container.' },
    { category: 'SCIENCE', question: 'What is the chemical symbol for water?', answers: ['CO₂', 'H₂O', 'O₂', 'NaCl'], correct: 1, fact: 'Water is H₂O.' },
    { category: 'SCIENCE', question: 'Which organ pumps blood around the body?', answers: ['Lungs', 'Brain', 'Heart', 'Liver'], correct: 2, fact: 'The heart is the muscular pump that circulates blood.' },
    { category: 'SCIENCE', question: 'What gas makes up most of Earth’s atmosphere?', answers: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'], correct: 2, fact: 'Nitrogen makes up around 78% of the atmosphere.' },
    { category: 'SCIENCE', question: 'What is the process of water vapour cooling to liquid droplets called?', answers: ['Evaporation', 'Condensation', 'Melting', 'Freezing'], correct: 1, fact: 'Condensation is when gas changes into liquid.' },
    { category: 'SCIENCE', question: 'Which is a mammal that lays eggs?', answers: ['Dolphin', 'Platypus', 'Penguin', 'Lizard'], correct: 1, fact: 'The platypus is a mammal that lays eggs.' },
    { category: 'SCIENCE', question: 'Which blood cells help fight infection?', answers: ['Red blood cells', 'White blood cells', 'Platelets', 'Plasma'], correct: 1, fact: 'White blood cells defend the body against disease.' },
    { category: 'SCIENCE', question: 'What is the main source of energy for Earth?', answers: ['The Moon', 'The Sun', 'Earth’s core', 'Ocean tides'], correct: 1, fact: 'The Sun provides Earth with nearly all its energy.' },
    { category: 'SCIENCE', question: 'What is the basic unit of life?', answers: ['Atom', 'Cell', 'Organ', 'Tissue'], correct: 1, fact: 'All living things are made of cells.' },
    { category: 'SCIENCE', question: 'Which part of the cell contains most genetic material?', answers: ['Nucleus', 'Cell wall', 'Cytoplasm', 'Membrane'], correct: 0, fact: 'The nucleus stores the genetic instructions in DNA.' },
    { category: 'SCIENCE', question: 'What is the closest planet to the Sun?', answers: ['Venus', 'Earth', 'Mercury', 'Mars'], correct: 2, fact: 'Mercury is closest to the Sun.' },
    { category: 'SCIENCE', question: 'Which type of rock is formed when magma cools?', answers: ['Sedimentary', 'Metamorphic', 'Igneous', 'Fossil'], correct: 2, fact: 'Igneous rock forms from cooled magma or lava.' },
    { category: 'SCIENCE', question: 'How do we measure temperature?', answers: ['Thermometer', 'Barometer', 'Ruler', 'Compass'], correct: 0, fact: 'A thermometer measures temperature.' },
  ],
  english: [
    { category: 'ENGLISH', question: 'Choose the correctly spelled word.', answers: ['Neccessary', 'Necessary', 'Necesary', 'Necessery'], correct: 1, fact: 'Necessary is spelled with one c and two s letters.' },
    { category: 'ENGLISH', question: 'Choose the noun in “The bright moon appeared.”', answers: ['bright', 'moon', 'appeared', 'the'], correct: 1, fact: 'Moon is the noun in the sentence.' },
    { category: 'ENGLISH', question: 'What is the past tense of “teach”?', answers: ['teached', 'taught', 'teaching', 'teaches'], correct: 1, fact: 'Teach changes to taught in the past tense.' },
    { category: 'ENGLISH', question: 'Choose the synonym of “brief.”', answers: ['short', 'late', 'wide', 'quiet'], correct: 0, fact: 'Brief means short in duration.' },
    { category: 'ENGLISH', question: 'Which punctuation marks a direct question?', answers: ['Comma', 'Full stop', 'Question mark', 'Colon'], correct: 2, fact: 'A direct question ends with a question mark.' },
    { category: 'ENGLISH', question: 'Choose the correct verb: “She ___ to school every day.”', answers: ['go', 'goes', 'going', 'gone'], correct: 1, fact: 'With singular “she,” the verb is goes.' },
    { category: 'ENGLISH', question: 'What is the opposite of “ancient”?', answers: ['old', 'historic', 'modern', 'early'], correct: 2, fact: 'Modern is the opposite of ancient.' },
    { category: 'ENGLISH', question: 'What is the plural of “child”?', answers: ['childs', 'children', 'childes', 'childrens'], correct: 1, fact: 'Children is the irregular plural form.' },
    { category: 'ENGLISH', question: 'Which is the passive voice sentence?', answers: ['Ada wrote the letter.', 'The letter was written by Ada.', 'Ada is writing.', 'Ada will write tomorrow.'], correct: 1, fact: 'In passive voice, the subject receives the action.' },
    { category: 'ENGLISH', question: 'Which sentence uses a semicolon correctly?', answers: ['I studied; and passed.', 'The bell rang; we entered.', 'She; likes reading.', 'They went; home.'], correct: 1, fact: 'A semicolon joins two related independent clauses.' },
  ],
  accounting: [
    { category: 'ACCOUNTING', question: 'Which accounting concept treats a business as separate from its owner?', answers: ['Business entity concept', 'Matching concept', 'Going concern concept', 'Historical cost concept'], correct: 0, fact: 'The business entity concept keeps the business and its owner separate.' },
    { category: 'ACCOUNTING', question: 'The accounting equation is:', answers: ['Assets = Liabilities + Capital', 'Assets + Liabilities = Capital', 'Liabilities = Assets + Capital', 'Assets = Capital - Liabilities'], correct: 0, fact: 'Assets are funded by liabilities and owner’s capital.' },
    { category: 'ACCOUNTING', question: 'The book used to record credit sales is the:', answers: ['Sales day book', 'Cash book', 'Journal proper', 'Petty cash book'], correct: 0, fact: 'The sales day book records credit sales before posting to the ledger.' },
    { category: 'ACCOUNTING', question: 'A debit entry normally increases:', answers: ['Capital', 'Sales', 'Asset', 'Income'], correct: 2, fact: 'Debits increase asset accounts.' },
    { category: 'ACCOUNTING', question: 'The principal book of final entry is the:', answers: ['Cash book', 'Journal', 'Ledger', 'Invoice book'], correct: 2, fact: 'The ledger is the main book of final entry.' },
    { category: 'ACCOUNTING', question: 'Depreciation is the:', answers: ['Loss of value due to inflation', 'Apportionment of cost over useful life', 'Reduction of liabilities', 'Gain from disposal of asset'], correct: 1, fact: 'Depreciation spreads the cost of a non-current asset over its useful life.' },
    { category: 'ACCOUNTING', question: 'Current assets include:', answers: ['Plant and machinery', 'Land', 'Inventory', 'Building'], correct: 2, fact: 'Inventory is a short-term asset expected to be sold or used soon.' },
    { category: 'ACCOUNTING', question: 'The purpose of a trial balance is to:', answers: ['Prepare final accounts', 'Check arithmetic accuracy of postings', 'Record cash receipts only', 'Calculate capital'], correct: 1, fact: 'A trial balance checks whether the ledger balances arithmetically.' },
    { category: 'ACCOUNTING', question: 'Accounts payable are usually shown as:', answers: ['Current liabilities', 'Current assets', 'Fixed assets', 'Capital'], correct: 0, fact: 'Amounts owed to suppliers are liabilities due in the short term.' },
    { category: 'ACCOUNTING', question: 'A profit is recorded when:', answers: ['Revenue exceeds expenses', 'Expenses exceed revenue', 'Assets equal liabilities', 'Cash is received'], correct: 0, fact: 'Profit is the excess of revenue over expenses.' },
  ],
  britishEnglish: [
    { category: 'BRITISH ENGLISH', question: 'Which grammatical element identifies the naming word in a sentence?', answers: ['Verb', 'Adjective', 'Noun', 'Adverb'], correct: 2, fact: 'A noun names a person, place, thing, or idea.' },
    { category: 'BRITISH ENGLISH', question: 'Which word is the antonym of “ancient”?', answers: ['Historic', 'Modern', 'Old', 'Classic'], correct: 1, fact: 'Modern is the opposite of ancient.' },
    { category: 'BRITISH ENGLISH', question: 'Which device gives human qualities to non-human things?', answers: ['Metaphor', 'Personification', 'Simile', 'Hyperbole'], correct: 1, fact: 'Personification gives human qualities to objects or ideas.' },
    { category: 'BRITISH ENGLISH', question: 'Which punctuation mark ends a direct question?', answers: ['Full stop', 'Exclamation mark', 'Semicolon', 'Question mark'], correct: 3, fact: 'A direct question ends with a question mark.' },
    { category: 'BRITISH ENGLISH', question: 'A word that describes a noun is called an:', answers: ['Adverb', 'Pronoun', 'Adjective', 'Preposition'], correct: 2, fact: 'Adjectives describe nouns and pronouns.' },
    { category: 'BRITISH ENGLISH', question: 'Which sentence uses the correct subject-verb agreement?', answers: ['She go to school every day.', 'She goes to school every day.', 'She going to school every day.', 'She gone to school every day.'], correct: 1, fact: 'With “she,” the verb takes the singular form “goes.”' },
    { category: 'BRITISH ENGLISH', question: 'A word that shows a relationship between nouns and other words is a:', answers: ['Conjunction', 'Preposition', 'Interjection', 'Verb'], correct: 1, fact: 'Prepositions show relationship in time, place, or direction.' },
    { category: 'BRITISH ENGLISH', question: 'Which sentence is written in passive voice?', answers: ['The teacher praised the student.', 'The student was praised by the teacher.', 'The student praises the teacher.', 'The teacher is praising the student.'], correct: 1, fact: 'Passive voice makes the receiver of the action the subject.' },
    { category: 'BRITISH ENGLISH', question: 'Which word is a synonym for “brief”?', answers: ['Long', 'Short', 'Wide', 'Late'], correct: 1, fact: 'Brief means short in duration or length.' },
    { category: 'BRITISH ENGLISH', question: 'Which word is the correct plural of “child”?', answers: ['Childs', 'Children', 'Childes', 'Childrens'], correct: 1, fact: 'The plural of child is children.' },
  ],
  civicEducation: [
    { category: 'CIVIC EDUCATION', question: 'A citizen gains citizenship primarily through birth or naturalisation.', answers: ['Birth or naturalisation', 'Buying a house', 'Having a visa', 'Marriage only'], correct: 0, fact: 'Citizenship is usually acquired by birth or naturalisation.' },
    { category: 'CIVIC EDUCATION', question: 'Fundamental rights are usually contained in the:', answers: ['Constitution', 'Traffic code', 'School handbook', 'Newspaper'], correct: 0, fact: 'A constitution contains the rights and powers of the state and citizens.' },
    { category: 'CIVIC EDUCATION', question: 'The principle that no person is above the law is called:', answers: ['Rule of law', 'Rule of force', 'Majority rule', 'State immunity'], correct: 0, fact: 'Rule of law means the law binds everyone equally.' },
    { category: 'CIVIC EDUCATION', question: 'A democracy is best described as government by:', answers: ['The monarch', 'The army', 'The people', 'A single leader'], correct: 2, fact: 'Democracy is government of the people, by the people, and for the people.' },
    { category: 'CIVIC EDUCATION', question: 'Voting is an example of:', answers: ['Civil disobedience', 'Civic responsibility', 'Tax evasion', 'Private business'], correct: 1, fact: 'Voting is a way citizens participate and fulfil civic responsibility.' },
    { category: 'CIVIC EDUCATION', question: 'Which is a civic duty?', answers: ['Paying taxes', 'Keeping a private car', 'Watching television', 'Buying foreign goods'], correct: 0, fact: 'Paying taxes supports public services and government functions.' },
    { category: 'CIVIC EDUCATION', question: 'A law made by the legislature is called a:', answers: ['Executive order', 'Judgment', 'Act', 'Constitution'], correct: 2, fact: 'An act is a law enacted by the legislature.' },
    { category: 'CIVIC EDUCATION', question: 'A society where people live together peacefully under shared laws is known as:', answers: ['Anarchy', 'Civil society', 'Military rule', 'Isolation'], correct: 1, fact: 'Civil society includes organised groups and institutions beyond the state.' },
    { category: 'CIVIC EDUCATION', question: 'Which is a basic right of a citizen?', answers: ['Freedom of expression', 'Forced labour', 'Unlimited property seizure', 'No education'], correct: 0, fact: 'Freedom of expression is a core civil liberty in democratic systems.' },
    { category: 'CIVIC EDUCATION', question: 'National service is an example of:', answers: ['A private business activity', 'A civic obligation', 'A marriage rite', 'A personal hobby'], correct: 1, fact: 'National service can be part of a country’s civic obligations.' },
  ],
  government: [
    { category: 'GOVERNMENT', question: 'Which ideology is based on common ownership of production?', answers: ['Capitalism', 'Communism', 'Feudalism', 'Fascism'], correct: 1, fact: 'Communism advocates common ownership and a classless society.' },
    { category: 'GOVERNMENT', question: 'Supreme authority within a state is called:', answers: ['Sovereignty', 'Legitimacy', 'Autocracy', 'Pluralism'], correct: 0, fact: 'Sovereignty is the supreme authority of the state.' },
    { category: 'GOVERNMENT', question: 'A single ruler with unchecked power is practicing:', answers: ['Oligarchy', 'Autocracy', 'Democracy', 'Aristocracy'], correct: 1, fact: 'Autocracy is rule by one person with broad, often unchecked authority.' },
    { category: 'GOVERNMENT', question: 'The rule of law means:', answers: ['The judge is above the law', 'No one is above the law', 'Only leaders obey the law', 'The law is optional'], correct: 1, fact: 'The rule of law implies equal application of law to everyone.' },
    { category: 'GOVERNMENT', question: 'Which document limits government power and protects rights?', answers: ['A budget', 'A constitution', 'A manifesto', 'A police report'], correct: 1, fact: 'A constitution defines the structure and limits of government.' },
    { category: 'GOVERNMENT', question: 'A government run by the people is called:', answers: ['Monarchy', 'Democracy', 'Autocracy', 'Theocracy'], correct: 1, fact: 'Democracy gives authority to the people.' },
    { category: 'GOVERNMENT', question: 'Power shared among several institutions is called:', answers: ['Separation of powers', 'Pluralism', 'Monopoly', 'Feudalism'], correct: 0, fact: 'Separation of powers prevents any one branch from dominating.' },
    { category: 'GOVERNMENT', question: 'A system in which political power is held by a few is:', answers: ['Oligarchy', 'Democracy', 'Socialism', 'Republic'], correct: 0, fact: 'Oligarchy is rule by a small group.' },
    { category: 'GOVERNMENT', question: 'Which of the following is a duty of citizens?', answers: ['Paying taxes', 'Ignoring school rules', 'Destroying public property', 'Refusing to vote'], correct: 0, fact: 'Citizens pay taxes to support public services.' },
    { category: 'GOVERNMENT', question: 'The branch that interprets laws is the:', answers: ['Legislature', 'Executive', 'Judiciary', 'Police'], correct: 2, fact: 'The judiciary interprets laws and decides disputes.' },
  ],
  literature: [
    { category: 'LITERATURE', question: 'Which device is used when a character speaks inner thoughts aloud to the audience?', answers: ['Monologue', 'Soliloquy', 'Aside', 'Dialogue'], correct: 1, fact: 'A soliloquy is a speech in which a character reveals thoughts to the audience.' },
    { category: 'LITERATURE', question: 'The tragic flaw in a hero is called:', answers: ['Catharsis', 'Hubris', 'Atmosphere', 'Irony'], correct: 1, fact: 'Hubris is excessive pride or self-confidence, often the hero’s tragic flaw.' },
    { category: 'LITERATURE', question: 'A deliberate contrast between appearance and reality is called:', answers: ['Irony', 'Personification', 'Rhythm', 'Metaphor'], correct: 0, fact: 'Irony creates a contrast between expectation and reality.' },
    { category: 'LITERATURE', question: 'The final emotional release in a tragedy is called:', answers: ['Tone', 'Catharsis', 'Dialogue', 'Setting'], correct: 1, fact: 'Catharsis is the emotional release felt by the audience.' },
    { category: 'LITERATURE', question: 'A play that is intended to amuse and entertain is called:', answers: ['Tragedy', 'Comedy', 'Epic', 'Ballad'], correct: 1, fact: 'Comedy aims to amuse and often ends happily.' },
    { category: 'LITERATURE', question: 'A speech made to the audience while others are on stage is:', answers: ['Monologue', 'Aside', 'Soliloquy', 'Prologue'], correct: 1, fact: 'An aside is a brief speech directed to the audience.' },
    { category: 'LITERATURE', question: 'A comparison using “like” or “as” is a:', answers: ['Metaphor', 'Simile', 'Alliteration', 'Assonance'], correct: 1, fact: 'A simile compares two things using “like” or “as”.' },
    { category: 'LITERATURE', question: 'What is the term for a character with both good and bad qualities?', answers: ['Antihero', 'Villain', 'Narrator', 'Foil'], correct: 0, fact: 'An antihero is a central character with flawed or mixed traits.' },
    { category: 'LITERATURE', question: 'A humorous scene used to relieve tension is called:', answers: ['A soliloquy', 'Comic relief', 'A climax', 'A prologue'], correct: 1, fact: 'Comic relief temporarily relieves dramatic tension.' },
    { category: 'LITERATURE', question: 'The main idea or message in a literary text is the:', answers: ['Theme', 'Tone', 'Plot', 'Character'], correct: 0, fact: 'Theme is the central idea or message explored in a text.' },
  ],
  mathematics: [
    { category: 'MATHEMATICS', question: 'Solve for x: x + 3 = 23', answers: ['20', '19', '18', '17'], correct: 0, fact: 'Subtract 3 from both sides: x = 20.' },
    { category: 'MATHEMATICS', question: 'Solve for x: 2x + 6 = 20', answers: ['5', '6', '7', '8'], correct: 2, fact: '2x = 14 so x = 7.' },
    { category: 'MATHEMATICS', question: 'Simplify 3x + 5x', answers: ['8x', '15x', 'x', '3x'], correct: 0, fact: '3x and 5x are like terms; combine them to get 8x.' },
    { category: 'MATHEMATICS', question: 'What is 15% of 200?', answers: ['20', '30', '35', '40'], correct: 1, fact: '10% of 200 is 20 and 5% is 10, so 15% is 30.' },
    { category: 'MATHEMATICS', question: 'The sum of the angles in a triangle is:', answers: ['90°', '180°', '270°', '360°'], correct: 1, fact: 'The interior angles of a triangle add up to 180°.' },
    { category: 'MATHEMATICS', question: 'The value of 9² is:', answers: ['18', '72', '81', '99'], correct: 2, fact: '9² = 9 × 9 = 81.' },
    { category: 'MATHEMATICS', question: 'What is the mean of 4, 6, and 8?', answers: ['5', '6', '7', '18'], correct: 1, fact: 'The mean is (4 + 6 + 8) ÷ 3 = 6.' },
    { category: 'MATHEMATICS', question: 'Solve for x: 3x = 21', answers: ['5', '6', '7', '8'], correct: 2, fact: 'Divide both sides by 3 to get x = 7.' },
    { category: 'MATHEMATICS', question: 'The perimeter of a square with side 7 cm is:', answers: ['14 cm', '21 cm', '28 cm', '49 cm'], correct: 2, fact: 'Perimeter = 4 × 7 = 28 cm.' },
    { category: 'MATHEMATICS', question: 'What is 2/3 of 30?', answers: ['10', '15', '20', '25'], correct: 2, fact: '30 ÷ 3 = 10, then 10 × 2 = 20.' },
  ],
  physics: [
    { category: 'PHYSICS', question: 'What is the SI unit of force?', answers: ['Joule', 'Newton', 'Watt', 'Pascal'], correct: 1, fact: 'Force is measured in newtons.' },
    { category: 'PHYSICS', question: 'Which instrument measures electric current?', answers: ['Voltmeter', 'Ammeter', 'Thermometer', 'Barometer'], correct: 1, fact: 'An ammeter measures current in amperes.' },
    { category: 'PHYSICS', question: 'What is the approximate speed of light in a vacuum?', answers: ['300,000 km/s', '30,000 km/s', '3,000 km/s', '300 km/s'], correct: 0, fact: 'Light travels at about 300,000 km/s in a vacuum.' },
    { category: 'PHYSICS', question: 'Which energy increases when an object is lifted?', answers: ['Chemical', 'Gravitational potential', 'Sound', 'Nuclear'], correct: 1, fact: 'Lifting an object increases its gravitational potential energy.' },
    { category: 'PHYSICS', question: 'Which type of wave needs a medium?', answers: ['Light wave', 'Radio wave', 'Sound wave', 'X-ray'], correct: 2, fact: 'Sound needs a medium like air or water to travel.' },
    { category: 'PHYSICS', question: 'What is the SI unit of electrical resistance?', answers: ['Ohm', 'Ampere', 'Volt', 'Coulomb'], correct: 0, fact: 'Resistance is measured in ohms.' },
    { category: 'PHYSICS', question: 'If a 2 kg object accelerates at 3 m/s², what is the force?', answers: ['1.5 N', '5 N', '6 N', '9 N'], correct: 2, fact: 'F = ma = 2 × 3 = 6 N.' },
    { category: 'PHYSICS', question: 'Which lens converges parallel rays?', answers: ['Concave', 'Convex', 'Plane', 'Prism'], correct: 1, fact: 'A convex lens bends rays together to a focus.' },
    { category: 'PHYSICS', question: 'What is the value of gravity near Earth?', answers: ['1.6 m/s²', '9.8 m/s²', '30 m/s²', '98 m/s²'], correct: 1, fact: 'Acceleration due to gravity is about 9.8 m/s².' },
    { category: 'PHYSICS', question: 'What is the SI unit of power?', answers: ['Joule', 'Watt', 'Newton', 'Ampere'], correct: 1, fact: 'Power is measured in watts.' },
    { category: 'PHYSICS', question: 'What does a barometer measure?', answers: ['Temperature', 'Pressure', 'Current', 'Distance'], correct: 1, fact: 'A barometer measures atmospheric pressure.' },
    { category: 'PHYSICS', question: 'Which quantity is a vector?', answers: ['Speed', 'Mass', 'Velocity', 'Time'], correct: 2, fact: 'Velocity has both magnitude and direction, so it is a vector.' },
    { category: 'PHYSICS', question: 'What is the unit of work in the SI system?', answers: ['Watt', 'Newton', 'Joule', 'Pascal'], correct: 2, fact: 'Work and energy are measured in joules.' },
    { category: 'PHYSICS', question: 'Which colour of visible light has the longest wavelength?', answers: ['Red', 'Blue', 'Green', 'Violet'], correct: 0, fact: 'Red light has the longest wavelength in the visible spectrum.' },
    { category: 'PHYSICS', question: 'What type of mirror is commonly used as a car rear-view mirror?', answers: ['Concave', 'Convex', 'Plane', 'Cylindrical'], correct: 1, fact: 'Convex mirrors give a wider field of view.' },
    { category: 'PHYSICS', question: 'What is transferred by a mechanical wave?', answers: ['Matter only', 'Energy', 'A vacuum', 'Mass at every point'], correct: 1, fact: 'A wave transfers energy without permanently transferring matter.' },
    { category: 'PHYSICS', question: 'Which instrument measures potential difference?', answers: ['Ammeter', 'Voltmeter', 'Ohmmeter', 'Galvanometer'], correct: 1, fact: 'A voltmeter measures potential difference in volts.' },
    { category: 'PHYSICS', question: 'A force that opposes motion between surfaces is:', answers: ['Tension', 'Friction', 'Thrust', 'Upthrust'], correct: 1, fact: 'Friction opposes relative motion or attempted motion.' },
    { category: 'PHYSICS', question: 'Which law states that F = ma?', answers: ['Newton’s first law', 'Newton’s second law', 'Ohm’s law', 'Hooke’s law'], correct: 1, fact: 'Newton’s second law relates force, mass and acceleration.' },
    { category: 'PHYSICS', question: 'What happens to a metal rod when it is heated uniformly?', answers: ['It contracts', 'It expands', 'It freezes', 'It loses mass'], correct: 1, fact: 'Most metals expand when heated.' },
    { category: 'PHYSICS', question: 'Which energy is stored in a stretched spring?', answers: ['Elastic potential', 'Chemical', 'Nuclear', 'Sound'], correct: 0, fact: 'A stretched or compressed spring stores elastic potential energy.' },
    { category: 'PHYSICS', question: 'What is the SI unit of frequency?', answers: ['Hertz', 'Metre', 'Second', 'Decibel'], correct: 0, fact: 'Frequency is measured in hertz.' },
    { category: 'PHYSICS', question: 'Which part of the electromagnetic spectrum has the highest frequency?', answers: ['Radio waves', 'Infrared', 'Visible light', 'Gamma rays'], correct: 3, fact: 'Gamma rays have the highest frequencies and shortest wavelengths.' },
    { category: 'PHYSICS', question: 'An object at rest tends to remain at rest according to:', answers: ['Newton’s first law', 'Newton’s second law', 'Newton’s third law', 'Law of conservation of energy'], correct: 0, fact: 'Newton’s first law describes inertia.' },
    { category: 'PHYSICS', question: 'Which simple machine is a see-saw?', answers: ['Lever', 'Pulley', 'Inclined plane', 'Wheel and axle'], correct: 0, fact: 'A see-saw is an example of a first-class lever.' },
    { category: 'PHYSICS', question: 'What is the normal atmospheric pressure at sea level approximately?', answers: ['101 kPa', '10 kPa', '1 kPa', '1000 kPa'], correct: 0, fact: 'Normal atmospheric pressure at sea level is about 101 kilopascals.' },
    { category: 'PHYSICS', question: 'Which quantity is measured in coulombs?', answers: ['Electric charge', 'Resistance', 'Current', 'Voltage'], correct: 0, fact: 'Electric charge is measured in coulombs.' },
    { category: 'PHYSICS', question: 'Which process is heat transfer in solids without bulk movement?', answers: ['Conduction', 'Convection', 'Radiation', 'Evaporation'], correct: 0, fact: 'Conduction transfers thermal energy through solids.' },
    { category: 'PHYSICS', question: 'Heat transfer by movement of fluids is called:', answers: ['Conduction', 'Convection', 'Reflection', 'Radiation'], correct: 1, fact: 'Convection involves the movement of heated fluids.' },
    { category: 'PHYSICS', question: 'Which state of matter can flow and take the shape of its container?', answers: ['Solid', 'Liquid', 'Plasma only', 'Crystal'], correct: 1, fact: 'Liquids flow and take the shape of their container.' },
    { category: 'PHYSICS', question: 'What is the density formula?', answers: ['mass × volume', 'mass ÷ volume', 'volume ÷ mass', 'weight × volume'], correct: 1, fact: 'Density equals mass divided by volume.' },
    { category: 'PHYSICS', question: 'Which lens is used to correct short-sightedness?', answers: ['Convex', 'Concave', 'Cylindrical', 'Biconvex'], correct: 1, fact: 'A concave lens helps a short-sighted eye focus distant objects.' },
    { category: 'PHYSICS', question: 'What is the bending of light as it passes between media called?', answers: ['Reflection', 'Refraction', 'Dispersion', 'Diffraction'], correct: 1, fact: 'Refraction is the change in direction as light changes speed between media.' },
    { category: 'PHYSICS', question: 'Which instrument is used to measure small lengths accurately?', answers: ['Micrometer screw gauge', 'Thermometer', 'Ammeter', 'Stopwatch'], correct: 0, fact: 'A micrometer screw gauge measures very small lengths accurately.' },
    { category: 'PHYSICS', question: 'What is the unit of density in the SI system?', answers: ['kg/m³', 'm/kg', 'N/m²', 'J/kg'], correct: 0, fact: 'SI density is measured in kilograms per cubic metre.' },
    { category: 'PHYSICS', question: 'Which effect describes a change in frequency caused by relative motion?', answers: ['Doppler effect', 'Photoelectric effect', 'Piezoelectric effect', 'Tyndall effect'], correct: 0, fact: 'The Doppler effect changes observed frequency because of relative motion.' },
    { category: 'PHYSICS', question: 'What is the main energy transfer in an electric motor?', answers: ['Electrical to mechanical', 'Chemical to light', 'Heat to sound', 'Mechanical to electrical'], correct: 0, fact: 'An electric motor converts electrical energy to mechanical energy.' },
    { category: 'PHYSICS', question: 'What is the main energy transfer in a generator?', answers: ['Mechanical to electrical', 'Electrical to heat', 'Chemical to sound', 'Light to chemical'], correct: 0, fact: 'A generator converts mechanical energy into electrical energy.' },
    { category: 'PHYSICS', question: 'Which particle carries negative electric charge?', answers: ['Proton', 'Neutron', 'Electron', 'Photon'], correct: 2, fact: 'An electron carries negative electric charge.' },
  ],
  chemistry: [
    { category: 'CHEMISTRY', question: 'What is the chemical symbol for sodium?', answers: ['So', 'S', 'Na', 'N'], correct: 2, fact: 'Sodium is Na from natrium.' },
    { category: 'CHEMISTRY', question: 'A substance with pH 2 is best described as:', answers: ['Strongly acidic', 'Neutral', 'Weakly alkaline', 'Strongly alkaline'], correct: 0, fact: 'pH values below 7 are acidic; 2 is strongly acidic.' },
    { category: 'CHEMISTRY', question: 'Which particle has a negative charge?', answers: ['Proton', 'Neutron', 'Electron', 'Nucleus'], correct: 2, fact: 'Electrons carry negative charge.' },
    { category: 'CHEMISTRY', question: 'What is the formula for carbon dioxide?', answers: ['CO', 'CO₂', 'C₂O', 'CaO'], correct: 1, fact: 'Carbon dioxide has one carbon and two oxygen atoms.' },
    { category: 'CHEMISTRY', question: 'Which method separates an insoluble solid from a liquid?', answers: ['Filtration', 'Distillation', 'Chromatography', 'Evaporation'], correct: 0, fact: 'Filtration traps the solid while the liquid passes through.' },
    { category: 'CHEMISTRY', question: 'What gas is produced when an acid reacts with a carbonate?', answers: ['Oxygen', 'Hydrogen', 'Carbon dioxide', 'Nitrogen'], correct: 2, fact: 'Acid + carbonate → salt + water + carbon dioxide.' },
    { category: 'CHEMISTRY', question: 'What is the atomic number of an element?', answers: ['Number of neutrons', 'Number of protons', 'Total particles', 'Number of shells'], correct: 1, fact: 'Atomic number equals the number of protons.' },
    { category: 'CHEMISTRY', question: 'What type of bond is formed by sharing electrons?', answers: ['Ionic', 'Covalent', 'Metallic', 'Hydrogen'], correct: 1, fact: 'Covalent bonds form by sharing electron pairs.' },
    { category: 'CHEMISTRY', question: 'Which gas turns limewater milky?', answers: ['Oxygen', 'Carbon dioxide', 'Hydrogen', 'Chlorine'], correct: 1, fact: 'Carbon dioxide reacts with limewater to make calcium carbonate.' },
    { category: 'CHEMISTRY', question: 'What is the formula of methane?', answers: ['CH₄', 'CO₂', 'NH₃', 'H₂O'], correct: 0, fact: 'Methane has one carbon and four hydrogens: CH₄.' },
  ],
  biology: [
    { category: 'BIOLOGY', question: 'Which cell structure controls most activities of the cell?', answers: ['Nucleus', 'Cell wall', 'Vacuole', 'Cytoplasm'], correct: 0, fact: 'The nucleus contains DNA and controls cell activity.' },
    { category: 'BIOLOGY', question: 'Which blood vessels carry blood away from the heart?', answers: ['Veins', 'Arteries', 'Capillaries', 'Alveoli'], correct: 1, fact: 'Arteries carry blood away from the heart.' },
    { category: 'BIOLOGY', question: 'What is the role of chlorophyll?', answers: ['Absorb light energy', 'Absorb minerals', 'Make roots', 'Transport sugar'], correct: 0, fact: 'Chlorophyll absorbs light for photosynthesis.' },
    { category: 'BIOLOGY', question: 'Which organ produces insulin?', answers: ['Liver', 'Pancreas', 'Kidney', 'Lung'], correct: 1, fact: 'The pancreas produces insulin.' },
    { category: 'BIOLOGY', question: 'What is the basic unit of inheritance?', answers: ['Tissue', 'Gene', 'Organ', 'Enzyme'], correct: 1, fact: 'Genes carry inherited information.' },
    { category: 'BIOLOGY', question: 'Where does most gas exchange happen in the lungs?', answers: ['Bronchi', 'Alveoli', 'Trachea', 'Diaphragm'], correct: 1, fact: 'Alveoli are the tiny air sacs where gas exchange occurs.' },
    { category: 'BIOLOGY', question: 'Which organisms make their own food?', answers: ['Consumers', 'Predators', 'Producers', 'Parasites'], correct: 2, fact: 'Producers like plants make their own food through photosynthesis.' },
    { category: 'BIOLOGY', question: 'What is the function of the kidneys?', answers: ['Pump blood', 'Filter waste from blood', 'Exchange gases', 'Digest proteins'], correct: 1, fact: 'The kidneys filter blood and remove waste.' },
    { category: 'BIOLOGY', question: 'Which nutrient is used for body growth and repair?', answers: ['Protein', 'Water', 'Fibre', 'Vitamin C'], correct: 0, fact: 'Proteins help build and repair tissues.' },
    { category: 'BIOLOGY', question: 'What type of reproduction uses one parent only?', answers: ['Sexual', 'Asexual', 'Cross-pollination', 'Fertilisation'], correct: 1, fact: 'Asexual reproduction needs just one parent.' },
  ],
  geography: [
    { category: 'GEOGRAPHY', question: 'What is the line at 0° latitude called?', answers: ['Prime Meridian', 'Equator', 'Tropic of Cancer', 'Arctic Circle'], correct: 1, fact: 'The equator is 0° latitude.' },
    { category: 'GEOGRAPHY', question: 'Which instrument records earthquake waves?', answers: ['Anemometer', 'Seismograph', 'Hygrometer', 'Rain gauge'], correct: 1, fact: 'A seismograph records ground movement during earthquakes.' },
    { category: 'GEOGRAPHY', question: 'What is the process by which water vapour becomes liquid droplets?', answers: ['Evaporation', 'Condensation', 'Infiltration', 'Transpiration'], correct: 1, fact: 'Condensation changes vapour into liquid droplets.' },
    { category: 'GEOGRAPHY', question: 'What is a delta?', answers: ['A desert dune', 'A river mouth sediment deposit', 'A mountain pass', 'A cloud type'], correct: 1, fact: 'A delta forms where a river deposits sediment near its mouth.' },
    { category: 'GEOGRAPHY', question: 'What does the map legend explain?', answers: ['Distance only', 'The meaning of symbols', 'The date', 'Traffic laws'], correct: 1, fact: 'The legend explains map symbols.' },
    { category: 'GEOGRAPHY', question: 'Weather over a long period is called:', answers: ['Climate', 'Forecast', 'Season', 'Atmosphere'], correct: 0, fact: 'Climate is the long-term average of weather.' },
    { category: 'GEOGRAPHY', question: 'Which process wears away and transports rock?', answers: ['Erosion', 'Deposition', 'Weathering', 'Rotation'], correct: 0, fact: 'Erosion removes and carries away rock and soil.' },
    { category: 'GEOGRAPHY', question: 'What is urbanisation?', answers: ['Growth in city living', 'Loss of all rivers', 'Movement from cities to farms only', 'A weather event'], correct: 0, fact: 'Urbanisation is the rise in population living in towns and cities.' },
    { category: 'GEOGRAPHY', question: 'Which instrument measures wind speed?', answers: ['Anemometer', 'Barometer', 'Thermometer', 'Seismograph'], correct: 0, fact: 'An anemometer measures wind speed.' },
    { category: 'GEOGRAPHY', question: 'What is deforestation?', answers: ['Large-scale removal of trees', 'Planting new trees', 'A river delta', 'Cloud formation'], correct: 0, fact: 'Deforestation is the clearing or removal of forests.' },
  ],
  economics: [
    { category: 'ECONOMICS', question: 'What is opportunity cost?', answers: ['Money printed by banks', 'The next best alternative given up', 'A sales tax', 'Total profit'], correct: 1, fact: 'Opportunity cost is the value of the next best option forgone.' },
    { category: 'ECONOMICS', question: 'What usually happens to demand when price falls?', answers: ['It falls', 'It rises', 'It becomes zero', 'It stops changing'], correct: 1, fact: 'Lower prices usually increase quantity demanded.' },
    { category: 'ECONOMICS', question: 'Which factor of production includes workers?', answers: ['Land', 'Labour', 'Capital', 'Enterprise'], correct: 1, fact: 'Labour is human effort used in production.' },
    { category: 'ECONOMICS', question: 'What is inflation?', answers: ['A general rise in prices', 'A fall in wages', 'A tax on exports', 'A type of loan'], correct: 0, fact: 'Inflation is a sustained rise in the general price level.' },
    { category: 'ECONOMICS', question: 'What does GDP measure?', answers: ['Value of production within a country', 'The number of schools', 'Rainfall levels', 'A tax rate'], correct: 0, fact: 'GDP measures the total value of goods and services produced.' },
    { category: 'ECONOMICS', question: 'What is a central bank responsible for?', answers: ['Managing money policy', 'Selling fruit', 'Running schools', 'Inspecting roads'], correct: 0, fact: 'A central bank manages monetary policy and interest rates.' },
    { category: 'ECONOMICS', question: 'What is a subsidy?', answers: ['Government financial support', 'A tax only', 'A household budget', 'A bank statement'], correct: 0, fact: 'A subsidy lowers cost or encourages activity.' },
    { category: 'ECONOMICS', question: 'What is the law of supply?', answers: ['Higher prices tend to increase supply', 'Supply is always fixed', 'Demand never changes', 'Price has no effect'], correct: 0, fact: 'The law of supply says higher prices usually increase quantity supplied.' },
    { category: 'ECONOMICS', question: 'What is a trade deficit?', answers: ['Imports exceed exports', 'Exports exceed imports', 'No trade at all', 'A tax on local sales'], correct: 0, fact: 'A trade deficit means imports are greater than exports.' },
    { category: 'ECONOMICS', question: 'What is a progressive tax?', answers: ['A rate that rises with income', 'A fixed fee for all', 'A tax only on exports', 'A voluntary donation'], correct: 0, fact: 'Progressive tax takes a larger share as income rises.' },
  ],
  commerce: [
    { category: 'COMMERCE', question: 'What is trade?', answers: ['Exchange of goods and services', 'Growing crops only', 'Making laws', 'Measuring rainfall'], correct: 0, fact: 'Trade is the exchange of goods and services.' },
    { category: 'COMMERCE', question: 'Which document asks a buyer to pay?', answers: ['Invoice', 'Receipt', 'Agenda', 'Catalogue'], correct: 0, fact: 'An invoice requests payment for goods or services supplied.' },
    { category: 'COMMERCE', question: 'Who is a retailer?', answers: ['Seller to final consumers', 'Factory owner only', 'A tax collector', 'A lender only'], correct: 0, fact: 'Retailers sell to final consumers.' },
    { category: 'COMMERCE', question: 'What is a wholesaler?', answers: ['Sells in bulk to retailers', 'A final consumer', 'An importer only', 'A bank officer'], correct: 0, fact: 'Wholesalers sell large quantities to retailers.' },
    { category: 'COMMERCE', question: 'What is warehousing?', answers: ['Storing goods before sale', 'Printing money', 'A type of tax', 'Selling only online'], correct: 0, fact: 'Warehousing stores goods until they are needed.' },
    { category: 'COMMERCE', question: 'What does insurance do?', answers: ['Covers certain risks', 'Guarantees profit', 'Eliminates competition', 'Sets wages'], correct: 0, fact: 'Insurance reduces the financial impact of specific risks.' },
    { category: 'COMMERCE', question: 'What is e-commerce?', answers: ['Buying and selling online', 'Road transport', 'A warehouse', 'A local tax'], correct: 0, fact: 'E-commerce uses electronic networks for commerce.' },
    { category: 'COMMERCE', question: 'What is a receipt?', answers: ['Proof payment was made', 'A product list', 'A cash loan', 'A customer survey'], correct: 0, fact: 'A receipt confirms payment or goods received.' },
    { category: 'COMMERCE', question: 'What is hire purchase?', answers: ['Paying in instalments while using goods', 'Paying every item in cash', 'Selling only to one customer', 'A bank account'], correct: 0, fact: 'Hire purchase allows instalment payments and use of the item.' },
    { category: 'COMMERCE', question: 'What is a tariff?', answers: ['A tax on imported goods', 'A market survey', 'A delivery note', 'A type of receipt'], correct: 0, fact: 'A tariff is a duty charged on imports.' },
  ],
  businessStudies: [
    { category: 'BUSINESS STUDIES', question: 'What is an entrepreneur?', answers: ['Someone who organises resources and takes business risks', 'A tax officer', 'A bank statement', 'A customer only'], correct: 0, fact: 'An entrepreneur combines resources and accepts risk.' },
    { category: 'BUSINESS STUDIES', question: 'Which function deals with recruitment and staff development?', answers: ['Human resources', 'Marketing', 'Production', 'Accounting'], correct: 0, fact: 'Human resources manages people in the business.' },
    { category: 'BUSINESS STUDIES', question: 'What is a sole trader?', answers: ['Owned by one person', 'Owned by shareholders', 'A government body', 'A charity only'], correct: 0, fact: 'A sole trader is owned and run by one person.' },
    { category: 'BUSINESS STUDIES', question: 'What does profit mean?', answers: ['Revenue minus costs', 'Sales plus expenses', 'Total assets', 'Government taxes'], correct: 0, fact: 'Profit is the amount left after costs are deducted.' },
    { category: 'BUSINESS STUDIES', question: 'What is a stakeholder?', answers: ['Anyone affected by the business', 'Only the owner', 'A tax collector', 'Attendance sheet'], correct: 0, fact: 'Stakeholders include employees, suppliers, customers and communities.' },
    { category: 'BUSINESS STUDIES', question: 'What is a fixed cost?', answers: ['A cost that stays roughly the same over time', 'Only raw material cost', 'Daily sales tax', 'A payment to a customer'], correct: 0, fact: 'Rent is often a fixed cost.' },
    { category: 'BUSINESS STUDIES', question: 'What is a mission statement?', answers: ['A statement of purpose', 'A list of staff names', 'A receipt', 'Customer complaint'], correct: 0, fact: 'A mission statement explains the organisation’s purpose.' },
    { category: 'BUSINESS STUDIES', question: 'What is cash flow?', answers: ['Movement of money in and out of a business', 'A staff salary only', 'An item in a warehouse', 'A customer order'], correct: 0, fact: 'Cash flow tracks receipts and payments.' },
    { category: 'BUSINESS STUDIES', question: 'What is a break-even point?', answers: ['Where total revenue equals total cost', 'A time of zero sales', 'A point of bankruptcy', 'A tax threshold'], correct: 0, fact: 'Break-even means no profit but no loss.' },
    { category: 'BUSINESS STUDIES', question: 'What is quality control?', answers: ['Checking standards in products or services', 'Removing all customers', 'Giving every product away', 'Lowering prices always'], correct: 0, fact: 'Quality control checks if output meets standards.' },
  ],
};

const subjectLabels = {
  math: 'Mathematics',
  science: 'Integrated Science',
  english: 'English Language',
  physics: 'Physics',
  chemistry: 'Chemistry',
  biology: 'Biology',
  geography: 'Geography',
  economics: 'Economics',
  commerce: 'Commerce',
  businessStudies: 'Business Studies',
  accounting: 'Principles of Accounting',
  britishEnglish: 'British Curriculum English',
  civicEducation: 'Civic Education',
  government: 'Government',
  literature: 'Literature in English',
  mathematics: 'Mathematics',
};

const CURRICULUM_SUBJECT_LABELS = {
  math: 'Mathematics',
  science: 'Basic Science',
  english: 'English Studies',
};

const questionBankSubjectGroups = {
  science: ['math', 'science', 'english', 'physics', 'chemistry', 'biology', 'geography', 'civicEducation', 'government'],
  commercial: ['math', 'english', 'economics', 'commerce', 'businessStudies', 'geography', 'accounting', 'government', 'mathematics'],
  arts: ['english', 'science', 'geography', 'economics', 'businessStudies', 'britishEnglish', 'civicEducation', 'literature', 'government', 'mathematics'],
};

const departmentSubjects = Object.fromEntries(
  Object.entries(questionBankSubjectGroups).map(([department, subjects]) => [
    department,
    subjects.filter((subject) => Object.prototype.hasOwnProperty.call(questionBank, subject)),
  ])
);

const setupPanel = document.querySelector('#setup-panel');
const signInPanel = document.querySelector('#sign-in-panel');
const signInForm = document.querySelector('#sign-in-form');
const signInEmailInput = document.querySelector('#sign-in-email');
const signInStatus = document.querySelector('#sign-in-status');
const createProfileButton = document.querySelector('#create-profile-button');
const switchProfileButton = document.querySelector('#switch-profile-button');
const trialStatus = document.querySelector('#trial-status');
const startButton = document.querySelector('#start-button');
const profileDataConsent = document.querySelector('#profile-data-consent');
const profileDataConsentLabel = document.querySelector('#profile-data-consent-label');
const accountStatus = document.querySelector('#account-status');
const dailyPracticeButtons = document.querySelectorAll('[data-daily-practice]');
const dailyPracticeStatusElements = document.querySelectorAll('[data-daily-status]');
const quizPanel = document.querySelector('#quiz-panel');
const resultPanel = document.querySelector('#result-panel');
const candidateNameInput = document.querySelector('#candidate-name');
const candidateAgeInput = document.querySelector('#candidate-age');
const candidateClassInput = document.querySelector('#candidate-class');
const candidateEmailInput = document.querySelector('#candidate-email');
const examStandardSelect = document.querySelector('#exam-standard-select');
const examTrackField = document.querySelector('#exam-track-field');
const examTrackSelect = document.querySelector('#exam-track-select');
const difficultyNote = document.querySelector('#difficulty-note');
const departmentSelect = document.querySelector('#department-select');
const subjectSelect = document.querySelector('#subject-select');
const questionCountSelect = document.querySelector('#question-count-select');
const timeLimitDisplay = document.querySelector('#time-limit-display');
const setupQuestionSummary = document.querySelector('#setup-question-summary');
const questionBankNote = document.querySelector('#question-bank-note');
const setupTimeSummary = document.querySelector('#setup-time-summary');
const questionCount = document.querySelector('#question-count');
const quizDifficulty = document.querySelector('#quiz-difficulty');
const quizTimer = document.querySelector('#quiz-timer');
const scoreDisplay = document.querySelector('#score-display');
const progressTrack = document.querySelector('#progress-track');
const progressFill = document.querySelector('#progress-fill');
const questionCategory = document.querySelector('#question-category');
const questionSource = document.querySelector('#question-source');
const questionText = document.querySelector('#question-text');
const answersElement = document.querySelector('#answers');
const feedback = document.querySelector('#feedback');
const nextButton = document.querySelector('#next-button');
const previousButton = document.querySelector('#previous-button');
const candidateSummary = document.querySelector('#candidate-summary');
const resultCandidate = document.querySelector('#result-candidate');
const resultTitle = document.querySelector('#result-title');
const resultPercentage = document.querySelector('#result-percentage');
const resultScore = document.querySelector('#result-score');
const resultMessage = document.querySelector('#result-message');
const resultRecommendation = document.querySelector('#result-recommendation');
const resultBadge = document.querySelector('#result-badge');
const restartButton = document.querySelector('#restart-button');
const createProfileFromResultButton = document.querySelector('#create-profile-from-result');
const installButton = document.querySelector('#install-button');
const installStatus = document.querySelector('#install-status');
const signOutButton = document.querySelector('#sign-out-button');

let questions = [];
let questionIndex = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;
let candidate = null;
let quizDifficultyLevel = 'standard';
let timeRemaining = 0;
let timerInterval = null;
let pendingInstallPrompt = null;
let trialAttemptStart = 0;
let trialLimitApplied = false;
let authenticatedUser = null;
let learnerProfile = null;
let activeAccess = {
  approved: false,
  trialStartedAt: '',
  trialExpiresAt: '',
  trialExpired: false,
};
let supabaseClientPromise = null;
let quizAttemptId = null;
let curriculumQuestionBank = {};
let curriculumBankLoaded = false;
let curriculumBankLoadError = false;
let curriculumBankReady = Promise.resolve();
let answerHistory = [];
let guestReturnToSetup = false;

function shuffle(items) {
  const cloned = [...items];
  for (let i = cloned.length - 1; i > 0; i -= 1) {
    const swapIndex = Math.floor(Math.random() * (i + 1));
    [cloned[i], cloned[swapIndex]] = [cloned[swapIndex], cloned[i]];
  }
  return cloned;
}

function getTimeLimitSeconds(questionTotal) {
  if (!SECONDS_PER_QUESTION) return 0;
  return Math.max(0, Number(questionTotal) || 0) * SECONDS_PER_QUESTION;
}

function formatTimeLimit(seconds) {
  if (!seconds) return 'No time limit';
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  if (!minutes) return `${remainingSeconds} seconds`;
  if (!remainingSeconds) return `${minutes} minutes`;
  return `${minutes} minutes ${remainingSeconds} seconds`;
}

function updateRoundTimeDisplay(questionTotal = Number(questionCountSelect.value)) {
  if (!questionTotal) {
    timeLimitDisplay.textContent = 'Choose a question count';
    setupTimeSummary.textContent = 'Time set by question count';
    return;
  }
  if (!SECONDS_PER_QUESTION) {
    timeLimitDisplay.textContent = 'No time limit';
    setupTimeSummary.textContent = 'No time limit';
    return;
  }
  const attemptedQuestionTotal = activeAccess && !activeAccess.approved && isTrialExpired(activeAccess)
    ? Math.min(FREE_QUESTION_LIMIT, questionTotal)
    : questionTotal;
  const duration = formatTimeLimit(getTimeLimitSeconds(attemptedQuestionTotal));
  timeLimitDisplay.textContent = duration;
  setupTimeSummary.textContent = duration;
}

function getClassGrade(className) {
  const value = String(className || '').toLowerCase();
  const junior = value.match(/(?:jss|junior\s+secondary)\s*(\d{1,2})/);
  if (junior) return Math.min(9, Number(junior[1]) + 6);
  const senior = value.match(/(?:sss|senior\s+secondary)\s*(\d{1,2})/);
  if (senior) return Math.min(12, Number(senior[1]) + 9);
  const grade = value.match(/(?:grade|year|class|standard|primary)\s*(\d{1,2})/) || value.match(/^(\d{1,2})/);
  if (grade) return Math.min(12, Number(grade[1]));
  return null;
}

function getDifficulty(age, className) {
  const classValue = getClassGrade(className);
  const ageValue = Number(age || 0);
  const gradeValue = classValue ?? (Number.isFinite(ageValue) && ageValue > 0 ? Math.min(12, Math.max(1, Math.ceil(ageValue / 2))) : 8);
  if (gradeValue >= 10) return 'ss';
  if (gradeValue >= 7) return 'jss';
  return 'year';
}

function getSubjectLabel(subject) {
  return subjectLabels[subject];
}

function parseCurriculumMarkdown(markdown, subject) {
  const sections = markdown.split('## Answer guide and explanations');
  const questionSection = sections[0]?.split('## Questions')[1];
  const answerSection = sections[1];
  if (!questionSection || !answerSection) throw new Error(`Question bank format is invalid for ${subject}.`);

  const answerGuide = new Map();
  const answerPattern = /^[ \t]{0,6}(\d{1,3})\.[ \t]+\*\*([A-D])\*\*[ \t]+—[ \t]+([^\r\n]*)/gm;
  for (const match of answerSection.matchAll(answerPattern)) {
    answerGuide.set(Number(match[1]), { letter: match[2], fact: match[3].trim() });
  }

  const questionPattern = /^[ \t]{0,6}(\d{1,3})\.[ \t]+([\s\S]*?)(?=^[ \t]{0,6}\d{1,3}\.[ \t]+|(?![\s\S]))/gm;
  const questions = [];
  for (const match of questionSection.matchAll(questionPattern)) {
    const number = Number(match[1]);
    const entry = match[2].trim();
    const options = entry.match(/(?:^|\s)A\.[ \t]+([\s\S]*?)\s+B\.[ \t]+([\s\S]*?)\s+C\.[ \t]+([\s\S]*?)\s+D\.[ \t]+([\s\S]*)$/);
    const answer = answerGuide.get(number);
    if (!options || !answer) continue;

    const choices = options.slice(1).map((choice) => choice.trim());
    const correct = answer.letter.charCodeAt(0) - 65;
    if (choices.length !== 4 || choices.some((choice) => !choice) || correct < 0 || correct > 3) continue;
    questions.push({
      category: CURRICULUM_BANK_CATEGORIES[subject],
      question: entry.slice(0, options.index).trim(),
      answers: choices,
      correct,
      fact: answer.fact,
    });
  }

  if (questions.length !== 100) throw new Error(`Expected 100 complete questions for ${subject}, found ${questions.length}.`);
  return questions;
}

async function loadCurriculumQuestionBank() {
  const entries = await Promise.all(Object.entries(CURRICULUM_BANK_SOURCES).map(async ([subject, source]) => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(source, { signal: controller.signal });
      if (!response.ok) throw new Error(`Could not load ${source}: ${response.status}.`);
      return [subject, parseCurriculumMarkdown(await response.text(), subject)];
    } finally {
      window.clearTimeout(timeout);
    }
  }));
  curriculumQuestionBank = Object.fromEntries(entries);
  curriculumBankLoaded = true;
}

function getQuestionPoolForDifficulty(subject, difficultyLevel, examTrack = '') {
  const bankSubject = subject === 'mathematics' ? 'math' : subject;
  const examTrackPool = window.DY_EXAM_QUESTION_BANK?.[examTrack]?.[bankSubject];
  if (Array.isArray(examTrackPool) && examTrackPool.length) return examTrackPool;
  if (difficultyLevel === 'jss1' && curriculumQuestionBank[bankSubject]?.length) {
    return curriculumQuestionBank[bankSubject];
  }
  const extendedPool = window.DY_EXTENDED_QUESTION_BANK?.[bankSubject];
  if (Array.isArray(extendedPool) && extendedPool.length) return extendedPool;
  const importedPool = window.DY_IMPORTED_QUESTION_BANK?.[bankSubject];
  if (Array.isArray(importedPool) && importedPool.length) return importedPool;
  return questionBank[bankSubject] || [];
}

function getUniqueQuestions(pool) {
  const seen = new Set();
  return pool.filter((item) => {
    const key = String(item.question || '').trim().replace(/\s+/g, ' ').toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function updateDifficultyHint() {
  const selectedLevel = EXAM_STANDARD_LABELS[examStandardSelect.value];
  if (!candidateAgeInput.value && !candidateClassInput.value.trim()) {
    difficultyNote.textContent = selectedLevel
      ? `Selected learner level: ${selectedLevel}.`
      : 'Choose the learner’s class level. Available curriculum-matched questions are shown below.';
    return;
  }
  const level = getDifficulty(candidateAgeInput.value, candidateClassInput.value);
  const stage = level === 'ss' ? 'Senior secondary / Year 10–12' : level === 'jss' ? 'Junior secondary / JSS 1–3' : 'Primary / Year 6–9';
  difficultyNote.textContent = `Learner age/class suggests ${stage}; selected practice level: ${selectedLevel || 'not selected'}.`;
}

function buildQuestionSet(subject, count, difficultyLevel = 'jss1', examTrack = '') {
  const pool = getQuestionPoolForDifficulty(subject, difficultyLevel, examTrack);
  if (!pool.length || count <= 0) return [];
  return shuffle(getUniqueQuestions(pool)).slice(0, count);
}

function getLocalDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getDailyPracticeState() {
  const raw = window.localStorage.getItem(STORAGE_KEYS.dailyPractice);
  if (!raw) return { lastCompletedDate: '', streak: 0, bestPercent: 0, lastPercent: 0, recommendedTopic: '' };
  let state;
  try {
    state = JSON.parse(raw);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    console.warn('Saved daily practice data is invalid and will be reset.', error);
    return { lastCompletedDate: '', streak: 0, bestPercent: 0, lastPercent: 0, recommendedTopic: '' };
  }
  if (!state || typeof state !== 'object' || Array.isArray(state)) {
    return { lastCompletedDate: '', streak: 0, bestPercent: 0, lastPercent: 0, recommendedTopic: '' };
  }
  return {
    lastCompletedDate: typeof state.lastCompletedDate === 'string' ? state.lastCompletedDate : '',
    streak: Number.isSafeInteger(state.streak) && state.streak > 0 ? state.streak : 0,
    bestPercent: Number.isFinite(state.bestPercent) ? state.bestPercent : 0,
    lastPercent: Number.isFinite(state.lastPercent) ? state.lastPercent : 0,
    recommendedTopic: typeof state.recommendedTopic === 'string' ? state.recommendedTopic : '',
  };
}

function hashPracticeKey(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash = Math.imul(hash ^ value.charCodeAt(index), 16777619);
  }
  return hash >>> 0;
}

function buildDailyPracticeQuestions() {
  const dateKey = getLocalDateKey(new Date());
  const usedQuestions = new Set();
  return ['math', 'science', 'english'].map((subject) => {
    const pool = getUniqueQuestions(getQuestionPoolForDifficulty(subject, 'jss1'));
    if (!pool.length) throw new Error(`No daily practice questions are available for ${getSubjectLabel(subject)}.`);
    const startIndex = hashPracticeKey(`${dateKey}:${subject}`) % pool.length;
    for (let offset = 0; offset < pool.length; offset += 1) {
      const question = pool[(startIndex + offset) % pool.length];
      const key = String(question.question || '').trim().replace(/\s+/g, ' ').toLowerCase();
      if (key && !usedQuestions.has(key)) {
        usedQuestions.add(key);
        return { ...question, practiceSubject: getSubjectLabel(subject) };
      }
    }
    throw new Error(`Could not build a unique daily practice round for ${getSubjectLabel(subject)}.`);
  });
}

function setDailyPracticeStatus(message) {
  dailyPracticeStatusElements.forEach((status) => {
    status.textContent = message;
    status.hidden = !message;
  });
}

function updateQuestionCountOptions() {
  const subject = subjectSelect.value;
  const standard = examStandardSelect.value;
  const supportsExamTrack = ['math', 'mathematics'].includes(subject)
    && Boolean(window.DY_EXAM_QUESTION_BANK);
  examTrackField.hidden = !supportsExamTrack;
  examTrackSelect.disabled = !supportsExamTrack;
  if (!supportsExamTrack) examTrackSelect.value = '';
  const examTrack = supportsExamTrack ? examTrackSelect.value : '';
  const pool = getQuestionPoolForDifficulty(subject, standard, examTrack);
  const previousCount = Number(questionCountSelect.value);
  if (!subject || !pool.length) {
    questionCountSelect.replaceChildren(new Option('Select a subject first', '', true, true));
    questionCountSelect.disabled = true;
    setupQuestionSummary.textContent = 'Choose a subject';
    updateRoundTimeDisplay(0);
    questionBankNote.hidden = true;
    return;
  }
  const uniqueQuestionCount = getUniqueQuestions(pool).length;
  const trialExpired = !activeAccess.approved && isTrialExpired(activeAccess);
  const availableCounts = QUESTION_COUNT_OPTIONS.filter((count) => (
    count <= uniqueQuestionCount
    && count <= MAX_QUESTIONS_PER_QUIZ
    && (!trialExpired || count <= FREE_QUESTION_LIMIT)
  ));
  if (!availableCounts.length) {
    questionCountSelect.replaceChildren(new Option('At least 20 unique questions required', '', true, true));
    questionCountSelect.disabled = true;
    setupQuestionSummary.textContent = 'Not enough questions';
    updateRoundTimeDisplay(0);
    questionBankNote.hidden = false;
    questionBankNote.textContent = `${uniqueQuestionCount} ${getSubjectLabel(subject)} questions are available; at least 20 unique questions are needed to start practice.`;
    return;
  }
  questionCountSelect.replaceChildren(...availableCounts.map((count) => new Option(`${count} questions`, String(count))));
  const nextValue = availableCounts.includes(previousCount) ? String(previousCount) : String(availableCounts[0]);
  questionCountSelect.value = nextValue;
  questionCountSelect.disabled = false;
  setupQuestionSummary.textContent = `${nextValue} questions`;
  updateRoundTimeDisplay(Number(nextValue));
  questionBankNote.hidden = false;
  const selectedLevel = EXAM_STANDARD_LABELS[standard] || 'class level';
  const bankSubject = subject === 'mathematics' ? 'math' : subject;
  if (examTrack && EXAM_TRACK_LABELS[examTrack]) {
    questionBankNote.textContent = `${uniqueQuestionCount} original ${EXAM_TRACK_LABELS[examTrack]} questions available. These are practice questions, not official examination papers.`;
  } else if (standard === 'jss1' && curriculumQuestionBank[bankSubject]?.length) {
    questionBankNote.textContent = `${uniqueQuestionCount} JSS 1 curriculum questions available. This subject set is a working draft and should be checked against the current scheme of work.`;
  } else if (standard === 'jss1' && curriculumBankLoadError && CURRICULUM_SUBJECT_LABELS[bankSubject]) {
    questionBankNote.textContent = `The JSS 1 curriculum bank could not load; using ${uniqueQuestionCount} general ${getSubjectLabel(subject)} questions instead.`;
  } else if (standard === 'jss1' && !curriculumBankLoaded && CURRICULUM_SUBJECT_LABELS[bankSubject]) {
    questionBankNote.textContent = 'Loading the JSS 1 curriculum bank. The available question count will update when it is ready.';
  } else {
    questionBankNote.textContent = `${uniqueQuestionCount} general ${getSubjectLabel(subject)} questions available. This bank is not filtered to ${selectedLevel}.`;
  }
}

function updateDepartmentSubjects() {
  const subjectKeys = departmentSubjects[departmentSelect.value] || [];
  subjectSelect.replaceChildren(new Option('Select a subject', '', true, true));
  subjectKeys.forEach((key) => subjectSelect.add(new Option(getSubjectLabel(key), key)));
  subjectSelect.disabled = subjectKeys.length === 0;
  updateQuestionCountOptions();
}

function escapeForText(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

async function getSupabaseClient() {
  const config = window.DY_SUPABASE_CONFIG;
  if (!config || typeof config.url !== 'string' || typeof config.anonKey !== 'string'
    || !config.url.trim() || !config.anonKey.trim()) {
    throw new Error('Secure accounts are not configured yet. Add the Supabase project URL and public anon key to supabase-config.js.');
  }
  const projectUrl = new URL(config.url);
  const isLocalDevelopment = ['localhost', '127.0.0.1'].includes(projectUrl.hostname);
  if ((projectUrl.protocol !== 'https:' && !(isLocalDevelopment && projectUrl.protocol === 'http:'))
    || !config.anonKey.trim()) {
    throw new Error('Supabase configuration must use an HTTPS project URL and a public anon key.');
  }
  if (!supabaseClientPromise) {
    supabaseClientPromise = import('https://esm.sh/@supabase/supabase-js@2.120.1')
      .then(({ createClient }) => createClient(projectUrl.toString().replace(/\/$/, ''), config.anonKey.trim(), {
        auth: {
          autoRefreshToken: true,
          detectSessionInUrl: true,
          flowType: 'pkce',
          persistSession: true,
        },
      }))
      .catch((error) => {
        supabaseClientPromise = null;
        throw error;
      });
  }
  return supabaseClientPromise;
}

function mapLearnerProfile(row, email) {
  return {
    id: row.user_id,
    name: row.display_name,
    email,
    age: String(row.age),
    className: row.class_name,
    examStandard: row.selected_exam_standard || '',
    examTrack: row.selected_exam_track || '',
    departmentValue: row.selected_department || '',
    subjectValue: row.selected_subject || '',
    questionCount: row.selected_question_count || '',
    guardianApproved: row.guardian_approved,
  };
}

async function loadLearnerProfile(client, user) {
  const { data: existingProfile, error } = await client
    .from('learner_profiles')
    .select('user_id, display_name, age, class_name, selected_exam_standard, selected_department, selected_subject, selected_exam_track, selected_question_count, guardian_approved')
    .eq('user_id', user.id)
    .maybeSingle();
  if (error) throw error;
  if (existingProfile) return mapLearnerProfile(existingProfile, user.email || '');

  const metadata = user.user_metadata || {};
  const age = Number(metadata.learner_age);
  if (typeof metadata.learner_name !== 'string'
    || typeof metadata.learner_class !== 'string'
    || !Number.isInteger(age)
    || !metadata.guardian_approved
    || metadata.consent_version !== PROFILE_CONSENT_VERSION) {
    return null;
  }

  const { data: createdProfile, error: insertError } = await client
    .from('learner_profiles')
    .insert({
      user_id: user.id,
      display_name: metadata.learner_name,
      age,
      class_name: metadata.learner_class,
      selected_exam_standard: metadata.exam_standard || null,
      selected_department: metadata.department || null,
      selected_subject: metadata.subject || null,
      selected_exam_track: metadata.exam_track || null,
      selected_question_count: Number(metadata.question_count) || null,
      guardian_approved: true,
      consent_version: PROFILE_CONSENT_VERSION,
    })
    .select('user_id, display_name, age, class_name, selected_exam_standard, selected_department, selected_subject, selected_exam_track, selected_question_count, guardian_approved')
    .single();
  if (insertError) throw insertError;
  return mapLearnerProfile(createdProfile, user.email || '');
}

async function saveLearnerProfile(client, user) {
  const profileValues = {
    display_name: candidateNameInput.value.trim(),
    age: Number(candidateAgeInput.value),
    class_name: candidateClassInput.value.trim(),
    selected_exam_standard: examStandardSelect.value,
    selected_department: departmentSelect.value,
    selected_subject: subjectSelect.value,
    selected_exam_track: examTrackSelect.value || null,
    selected_question_count: Number(questionCountSelect.value),
    updated_at: new Date().toISOString(),
  };
  const profileQuery = learnerProfile
    ? client.from('learner_profiles').update(profileValues).eq('user_id', user.id)
    : client.from('learner_profiles').insert({
      ...profileValues,
      user_id: user.id,
      guardian_approved: profileDataConsent.checked,
      consent_version: PROFILE_CONSENT_VERSION,
    });
  const { data, error } = await profileQuery
    .select('user_id, display_name, age, class_name, selected_exam_standard, selected_department, selected_subject, selected_exam_track, selected_question_count, guardian_approved')
    .single();
  if (error) throw error;
  learnerProfile = mapLearnerProfile(data, user.email || '');
  profileDataConsent.checked = false;
  profileDataConsent.required = false;
  profileDataConsentLabel.hidden = true;
}

async function refreshQuizAccess(client) {
  const { data, error } = await client.rpc('get_quiz_access');
  if (error) throw error;
  const access = Array.isArray(data) ? data[0] : data;
  activeAccess = {
    approved: Boolean(access?.has_full_access),
    trialStartedAt: access?.trial_started_at || '',
    trialExpiresAt: access?.trial_expires_at || '',
    trialExpired: Boolean(access?.trial_expired),
  };
}

function setActiveProfile(isActive) {
  signOutButton.hidden = !isActive;
}

async function activateSession(client, session) {
  authenticatedUser = session.user;
  learnerProfile = await loadLearnerProfile(client, authenticatedUser);
  await refreshQuizAccess(client);
  candidateEmailInput.value = authenticatedUser.email || '';
  candidateEmailInput.readOnly = true;
  profileDataConsent.required = !learnerProfile;
  profileDataConsentLabel.hidden = Boolean(learnerProfile);
  if (learnerProfile) restoreParticipantProfile(learnerProfile);
  signInPanel.hidden = true;
  setupPanel.hidden = false;
  setActiveProfile(true);
  updateTrialStatus();
  updatePracticeDashboard();
  if (!learnerProfile) {
    accountStatus.hidden = false;
    accountStatus.textContent = 'Complete your learner profile and consent below to continue.';
  }
}

async function signOut() {
  try {
    const client = await getSupabaseClient();
    const { error } = await client.auth.signOut({ scope: 'local' });
    if (error) throw error;
    authenticatedUser = null;
    learnerProfile = null;
    activeAccess = { approved: false, trialStartedAt: '', trialExpiresAt: '', trialExpired: false };
    candidateEmailInput.readOnly = false;
    clearInterval(timerInterval);
    timerInterval = null;
    closeAccessModal();
    candidate = null;
    questions = [];
    quizAttemptId = null;
    candidateNameInput.value = '';
    candidateAgeInput.value = '';
    candidateClassInput.value = '';
    candidateEmailInput.value = '';
    accountStatus.hidden = true;
    quizPanel.hidden = true;
    resultPanel.hidden = true;
    setupPanel.hidden = true;
    signInPanel.hidden = false;
    setActiveProfile(false);
    signInStatus.hidden = true;
    signInEmailInput.value = '';
    signInEmailInput.focus({ preventScroll: true });
  } catch (error) {
    console.error('Could not sign out from Supabase.', error);
    signInStatus.hidden = false;
    signInStatus.textContent = `Sign-out failed: ${error.message}`;
  }
}

async function restoreActiveProfile() {
  if (!window.DY_SUPABASE_CONFIG?.url || !window.DY_SUPABASE_CONFIG?.anonKey) {
    signInStatus.hidden = false;
    signInStatus.textContent = 'Secure sign-in is unavailable until Supabase is configured by the site owner.';
    return;
  }
  try {
    const client = await getSupabaseClient();
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    if (data.session) await activateSession(client, data.session);
  } catch (error) {
    console.error('Could not restore the Supabase session.', error);
    signInStatus.hidden = false;
    signInStatus.textContent = `Secure sign-in could not start: ${error.message}`;
  }
}

function restoreParticipantProfile(profile) {
  candidateNameInput.value = profile.name || '';
  candidateAgeInput.value = profile.age || '';
  candidateClassInput.value = profile.className || '';
  candidateEmailInput.value = profile.email || '';
  candidateEmailInput.readOnly = Boolean(authenticatedUser);
  profileDataConsent.checked = false;
  profileDataConsent.required = !profile.id;
  profileDataConsentLabel.hidden = Boolean(profile.id);
  examStandardSelect.value = profile.examStandard || '';
  departmentSelect.value = profile.departmentValue || '';
  updateDepartmentSubjects();
  if (profile.subjectValue && [...subjectSelect.options].some((option) => option.value === profile.subjectValue)) {
    subjectSelect.value = profile.subjectValue;
    examTrackSelect.value = profile.examTrack || '';
    updateQuestionCountOptions();
  }
  if (profile.questionCount && [...questionCountSelect.options].some((option) => option.value === String(profile.questionCount))) {
    questionCountSelect.value = String(profile.questionCount);
    setupQuestionSummary.textContent = `${questionCountSelect.value} questions`;
  }
  updateRoundTimeDisplay();
  updateDifficultyHint();
}

function getTrialExpiry(access) {
  const expiresAt = Date.parse(access.trialExpiresAt || '');
  return Number.isFinite(expiresAt) ? expiresAt : null;
}

function isTrialExpired(access) {
  const expiresAt = getTrialExpiry(access);
  return expiresAt !== null && Date.now() >= expiresAt;
}

function updateTrialStatus() {
  if (!trialStatus) return;
  if (!authenticatedUser) {
    trialStatus.textContent = 'Create an account or sign in with an email link to start full practice.';
    return;
  }
  if (activeAccess.approved) {
    trialStatus.textContent = 'Full access is enabled for your account.';
    return;
  }
  const expiresAt = getTrialExpiry(activeAccess);
  if (expiresAt === null) {
    trialStatus.textContent = 'Your 7-day full-access trial starts with your first quiz. After it ends, rounds are limited to 20 questions.';
  } else if (Date.now() < expiresAt) {
    const date = new Date(expiresAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    trialStatus.textContent = `Your 7-day full-access trial ends ${date}. After that, rounds are limited to 20 questions.`;
  } else {
    trialStatus.textContent = 'Your free week has ended. Each round is limited to 20 questions until full access is approved.';
  }
}

async function sendSignInLink(email, registrationData = null) {
  const client = await getSupabaseClient();
  const options = {
    emailRedirectTo: `${window.location.origin}${window.location.pathname}`,
    shouldCreateUser: Boolean(registrationData),
  };
  if (registrationData) options.data = registrationData;
  const { error } = await client.auth.signInWithOtp({ email, options });
  if (error) {
    if (error.message.toLowerCase().includes('signups not allowed for otp')) {
      throw new Error('New email signups are disabled in Supabase. Enable user signups in Authentication settings, then try again. Existing accounts can still sign in.');
    }
    throw error;
  }
}

async function saveQuizAttemptResult(completedQuestions, correctAnswers, recommendedTopic) {
  if (!quizAttemptId || !authenticatedUser) return;
  accountStatus.hidden = false;
  accountStatus.textContent = 'Saving your result to your account…';
  try {
    const client = await getSupabaseClient();
    const { error } = await client.rpc('complete_quiz_attempt', {
      p_attempt_id: quizAttemptId,
      p_completed_questions: completedQuestions,
      p_correct_answers: correctAnswers,
      p_recommended_topic: recommendedTopic || null,
    });
    if (error) throw error;
    accountStatus.textContent = 'Your result was saved to your account.';
  } catch (error) {
    console.error('Could not save the quiz result to Supabase.', error);
    accountStatus.textContent = `Your result could not be saved online: ${error.message}`;
  }
}

function getStoredRecords() {
  try {
    const records = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.records) || '[]');
    return Array.isArray(records) ? records : [];
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    console.warn('Saved account progress is invalid and will be reset.', error);
    return [];
  }
}

function saveStoredRecords(records) {
  window.localStorage.setItem(STORAGE_KEYS.records, JSON.stringify(records));
}

function updateParticipantRecord(participant) {
  if (!authenticatedUser) return;
  const records = getStoredRecords();
  const userId = authenticatedUser.id;
  const nextRecord = {
    userId,
    attempts: Number(participant.attempts || 0),
    score: Number(participant.score || 0),
    lastUpdated: new Date().toISOString(),
  };
  if (Number.isFinite(participant.scorePercent)) nextRecord.scorePercent = participant.scorePercent;
  if (typeof participant.recommendedTopic === 'string') nextRecord.recommendedTopic = participant.recommendedTopic;
  const index = records.findIndex((entry) => entry.userId === userId);
  if (index >= 0) records[index] = { ...records[index], ...nextRecord };
  else records.push(nextRecord);
  saveStoredRecords(records);
}

function updatePracticeDashboard() {
  const daily = getDailyPracticeState();
  const messages = [];
  if (daily.lastCompletedDate) {
    messages.push(`Daily streak: ${daily.streak} ${daily.streak === 1 ? 'day' : 'days'} · latest score: ${daily.lastPercent}% · best: ${daily.bestPercent}%.`);
  } else {
    messages.push('No daily round yet. Today’s three questions build a streak saved only on this device.');
  }

  if (authenticatedUser) {
    const record = getStoredRecords().find((entry) => entry.userId === authenticatedUser.id);
    if (record && Number(record.attempts) > 0) {
      const scoreSummary = Number.isFinite(record.scorePercent) ? ` Latest completed score: ${record.scorePercent}%.` : '';
      const nextTopic = record.recommendedTopic ? ` Suggested next: review ${record.recommendedTopic}.` : '';
      messages.push(`${record.attempts} questions answered in your saved profile.${scoreSummary}${nextTopic}`);
    }
  }

  document.querySelectorAll('[data-progress-summary]').forEach((summary) => {
    summary.textContent = messages.join(' ');
  });
}

function initialiseProfileControls() {
  signInForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = signInEmailInput.value.trim().toLowerCase();
    signInStatus.hidden = false;
    signInStatus.textContent = 'Sending a secure sign-in link…';
    try {
      await sendSignInLink(email);
      signInStatus.textContent = 'Check your email for a secure sign-in link. It expires after a short time.';
    } catch (error) {
      console.error('Could not send the Supabase sign-in link.', error);
      signInStatus.textContent = `Sign-in link could not be sent: ${error.message}`;
    }
  });

  createProfileButton.addEventListener('click', () => {
    signInPanel.hidden = true;
    setupPanel.hidden = false;
    if (!candidateEmailInput.value) candidateEmailInput.value = signInEmailInput.value.trim();
    candidateEmailInput.readOnly = false;
    profileDataConsent.required = true;
    profileDataConsentLabel.hidden = false;
    updateTrialStatus();
    updatePracticeDashboard();
    candidateNameInput.focus({ preventScroll: true });
  });

  switchProfileButton.addEventListener('click', () => {
    void signOut();
  });
}

function getRecommendedTopic() {
  const incorrectTopics = new Map();
  questions.forEach((question, index) => {
    const answer = answerHistory[index];
    if (!answer?.answered || answer.correct) return;
    const topic = question.practiceSubject || question.category;
    incorrectTopics.set(topic, (incorrectTopics.get(topic) || 0) + 1);
  });
  return [...incorrectTopics.entries()].sort((first, second) => second[1] - first[1])[0]?.[0] || '';
}

function saveDailyPracticeResult(percent, recommendedTopic) {
  const today = getLocalDateKey(new Date());
  const previousDate = new Date();
  previousDate.setDate(previousDate.getDate() - 1);
  const state = getDailyPracticeState();
  const streak = state.lastCompletedDate === today
    ? Math.max(1, state.streak)
    : state.lastCompletedDate === getLocalDateKey(previousDate)
      ? state.streak + 1
      : 1;
  const nextState = {
    lastCompletedDate: today,
    streak,
    bestPercent: Math.max(state.bestPercent, percent),
    lastPercent: percent,
    recommendedTopic,
  };
  window.localStorage.setItem(STORAGE_KEYS.dailyPractice, JSON.stringify(nextState));
  updatePracticeDashboard();
  return nextState;
}

function openAccessModal() {
  const modal = document.getElementById('access-modal');
  if (!modal) return;
  const form = document.getElementById('access-request-form');
  const status = document.getElementById('access-form-status');
  document.getElementById('access-name').value = candidate?.name || candidateNameInput.value.trim();
  document.getElementById('access-email').value = candidate?.email || candidateEmailInput.value.trim();
  status.hidden = true;
  const submitButton = document.getElementById('submit-access-request');
  submitButton.type = 'submit';
  submitButton.onclick = null;
  submitButton.textContent = 'Submit access request';
  if (form) [...form.elements].forEach((element) => { element.disabled = false; });
  modal.hidden = false;
  document.getElementById('access-name').focus({ preventScroll: true });
}

function closeAccessModal() {
  const modal = document.getElementById('access-modal');
  if (modal) modal.hidden = true;
}

function initialiseAccessControls() {
  const modal = document.getElementById('access-modal');
  const closeButton = document.getElementById('close-access');
  const form = document.getElementById('access-request-form');
  const organizationField = document.getElementById('organization-name-field');
  const organizationInput = document.getElementById('organization-name');
  if (closeButton) closeButton.addEventListener('click', closeAccessModal);
  if (modal) modal.addEventListener('click', (event) => { if (event.target === modal) closeAccessModal(); });
  document.querySelectorAll('input[name="account_type"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      const needsOrganization = radio.checked && radio.value !== 'Individual';
      if (!needsOrganization) return;
      organizationField.hidden = false;
      organizationInput.required = true;
    });
  });
  document.querySelector('input[name="account_type"][value="Individual"]').addEventListener('change', () => {
    organizationField.hidden = true;
    organizationInput.required = false;
    organizationInput.value = '';
  });
  if (form) form.addEventListener('submit', submitAccessRequest);
}

async function submitAccessRequest(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const status = document.getElementById('access-form-status');
  const submitButton = document.getElementById('submit-access-request');
  const formElements = [...form.elements];
  submitButton.disabled = true;
  submitButton.textContent = 'Sending request…';
  status.hidden = true;

  try {
    if (!authenticatedUser) throw new Error('Sign in before submitting an access request.');
    const client = await getSupabaseClient();
    const formData = new FormData(form);
    const { error } = await client.from('access_requests').insert({
      plan: formData.get('plan'),
      country: String(formData.get('country') || '').trim(),
      account_type: formData.get('account_type'),
      organization_name: formData.get('account_type') === 'Individual'
        ? null
        : String(formData.get('organization_name') || '').trim(),
      quiz_subject: candidate?.subject || null,
      quiz_department: candidate?.department || null,
    });
    if (error) throw error;
    status.textContent = 'Your request was saved securely for manual review. Send payment proof to adesanya.adegbemi@gmail.com. Access is enabled only after payment is confirmed.';
    formElements.forEach((element) => { element.disabled = true; });
    submitButton.textContent = 'Request sent';
    status.hidden = false;
  } catch (error) {
    console.error('Could not save the Supabase access request.', error);
    status.textContent = `Your request could not be saved: ${error.message}`;
    status.hidden = false;
    submitButton.disabled = false;
    submitButton.textContent = 'Submit access request';
  }
}

function updateTimer() {
  if (!SECONDS_PER_QUESTION) {
    quizTimer.textContent = 'No time limit';
    quizTimer.classList.remove('timer-warning');
    return;
  }
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  quizTimer.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  quizTimer.classList.toggle('timer-warning', timeRemaining <= 60);
  if (timeRemaining === 0) {
    clearInterval(timerInterval);
    timerInterval = null;
    showResults(true);
    return;
  }
  timeRemaining -= 1;
}

function startTimer() {
  clearInterval(timerInterval);
  if (!SECONDS_PER_QUESTION) {
    quizTimer.textContent = 'No time limit';
    return;
  }
  updateTimer();
  timerInterval = setInterval(updateTimer, 1000);
}

async function startQuiz(event) {
  event.preventDefault();
  const participantEmail = candidateEmailInput.value.trim();
  if (!participantEmail) {
    candidateEmailInput.focus();
    candidateEmailInput.reportValidity();
    return;
  }
  if (!setupPanel.reportValidity()) return;
  startButton.disabled = true;
  accountStatus.hidden = false;
  accountStatus.textContent = 'Preparing the question bank…';
  try {
    await curriculumBankReady;
    updateQuestionCountOptions();
    const requestedCount = Number(questionCountSelect.value);
    if (!Number.isInteger(requestedCount) || !QUESTION_COUNT_OPTIONS.includes(requestedCount)) {
      throw new Error('Please select a valid question count.');
    }

    const selectedSubject = subjectSelect.value;
    const subjectPool = getQuestionPoolForDifficulty(selectedSubject, examStandardSelect.value, examTrackSelect.value);
    const availableCount = getUniqueQuestions(subjectPool).length;
    if (!availableCount) throw new Error('No questions are available for this subject. Please select another subject.');
    if (requestedCount > availableCount) {
      throw new Error(`Only ${availableCount} questions are available for ${getSubjectLabel(selectedSubject)}.`);
    }

    const registrationData = {
      learner_name: candidateNameInput.value.trim(),
      learner_age: Number(candidateAgeInput.value),
      learner_class: candidateClassInput.value.trim(),
      guardian_approved: profileDataConsent.checked || Boolean(learnerProfile?.guardianApproved),
      consent_version: PROFILE_CONSENT_VERSION,
      exam_standard: examStandardSelect.value,
      department: departmentSelect.value,
      subject: selectedSubject,
      exam_track: examTrackSelect.value,
      question_count: requestedCount,
    };
    const client = await getSupabaseClient();
    const { data: sessionData, error: sessionError } = await client.auth.getSession();
    if (sessionError) throw sessionError;
    if (!sessionData.session) {
      await sendSignInLink(participantEmail, registrationData);
      accountStatus.textContent = 'Check your email for a secure sign-in link. Open it on this device to finish creating your account and start practice.';
      return;
    }
    if (sessionData.session.user.email?.toLowerCase() !== participantEmail.toLowerCase()) {
      throw new Error('The account email does not match your signed-in Supabase account. Sign out and use the correct email.');
    }

    authenticatedUser = sessionData.session.user;
    await saveLearnerProfile(client, authenticatedUser);
    const { data: attemptData, error: attemptError } = await client.rpc('begin_quiz_attempt', {
      p_requested_questions: requestedCount,
      p_subject: getSubjectLabel(selectedSubject),
      p_department: departmentSelect.options[departmentSelect.selectedIndex].text,
    });
    if (attemptError) throw attemptError;
    const attempt = Array.isArray(attemptData) ? attemptData[0] : attemptData;
    if (!attempt || typeof attempt.attempt_id !== 'string') {
      throw new Error('The account service returned an invalid quiz attempt.');
    }

    quizAttemptId = attempt.attempt_id;
    activeAccess = {
      approved: Boolean(attempt.has_full_access),
      trialStartedAt: attempt.trial_started_at || '',
      trialExpiresAt: attempt.trial_expires_at || '',
      trialExpired: Boolean(attempt.trial_expired),
    };
    const allowedCount = Number(attempt.allowed_questions);
    if (!Number.isInteger(allowedCount) || allowedCount < 1 || allowedCount > requestedCount) {
      throw new Error('The account service returned an invalid question limit.');
    }
    quizDifficultyLevel = examStandardSelect.value;
    trialLimitApplied = allowedCount < requestedCount;
    trialAttemptStart = Number(getStoredRecords().find((record) => record.userId === authenticatedUser.id)?.attempts || 0);
    candidate = {
      name: candidateNameInput.value.trim(),
      email: authenticatedUser.email,
      age: candidateAgeInput.value,
      className: candidateClassInput.value.trim(),
      examStandard: examStandardSelect.value,
      examStandardLabel: EXAM_STANDARD_LABELS[examStandardSelect.value],
      examTrack: examTrackSelect.value,
      examTrackLabel: EXAM_TRACK_LABELS[examTrackSelect.value] || '',
      department: departmentSelect.options[departmentSelect.selectedIndex].text,
      subject: subjectSelect.options[subjectSelect.selectedIndex].text,
      userId: authenticatedUser.id,
    };
    questions = buildQuestionSet(selectedSubject, allowedCount, quizDifficultyLevel, candidate.examTrack);
    if (questions.length !== allowedCount) {
      throw new Error(`Only ${questions.length} unique questions could be prepared; please choose a smaller round.`);
    }
    const requestedTimeLimit = getTimeLimitSeconds(questions.length);
    const requestedTimeLabel = formatTimeLimit(requestedTimeLimit);
    updateRoundTimeDisplay(questions.length);
    questionIndex = 0;
    score = 0;
    answerHistory = [];
    timeRemaining = requestedTimeLimit;

    setupPanel.hidden = true;
    resultPanel.hidden = true;
    quizPanel.hidden = false;
    const practiceLevelSummary = candidate.examTrackLabel ? `${candidate.examTrackLabel} exam track` : `${candidate.examStandardLabel} level`;
    candidateSummary.textContent = `Quiz for ${candidate.name} · ${candidate.department} · ${candidate.subject} · ${practiceLevelSummary} · ${questions.length} questions · ${requestedTimeLabel}`;
    quizDifficulty.textContent = candidate.examTrackLabel
      ? candidate.examTrackLabel.replace('-style', '')
      : `${candidate.examStandardLabel} level`;
    updateParticipantRecord({ attempts: trialAttemptStart, score: 0 });
    updateTrialStatus();
    setActiveProfile(true);
    accountStatus.hidden = true;
    startTimer();
    renderQuestion();
  } catch (error) {
    console.error('Could not start the authenticated quiz.', error);
    accountStatus.hidden = false;
    accountStatus.textContent = `Quiz could not start: ${error.message}`;
  } finally {
    startButton.disabled = false;
  }
}

async function startDailyPractice() {
  dailyPracticeButtons.forEach((button) => { button.disabled = true; });
  setDailyPracticeStatus('');
  try {
    await curriculumBankReady;
    questions = buildDailyPracticeQuestions();
    candidate = {
      name: 'Guest learner',
      email: '',
      age: '',
      className: '',
      examStandard: 'jss1',
      examStandardLabel: 'Starter',
      department: 'Daily practice',
      subject: 'Maths, science and English',
      isGuest: true,
      isDailyChallenge: true,
    };
    guestReturnToSetup = !setupPanel.hidden;
    quizDifficultyLevel = 'jss1';
    trialAttemptStart = 0;
    trialLimitApplied = false;
    quizAttemptId = null;
    questionIndex = 0;
    score = 0;
    answerHistory = [];
    timeRemaining = 0;
    accountStatus.hidden = true;
    resultRecommendation.hidden = true;
    createProfileFromResultButton.hidden = true;
    setupPanel.hidden = true;
    signInPanel.hidden = true;
    resultPanel.hidden = true;
    quizPanel.hidden = false;
    candidateSummary.textContent = 'Three questions · no account needed · review the explanation after each answer.';
    quizDifficulty.textContent = 'DAILY MIX';
    startTimer();
    renderQuestion();
  } catch (error) {
    console.error('Could not start daily practice.', error);
    setDailyPracticeStatus('Today’s challenge could not load. Check your connection and try again.');
  } finally {
    dailyPracticeButtons.forEach((button) => { button.disabled = false; });
  }
}

function renderQuestion() {
  const current = questions[questionIndex];
  if (!current) {
    showResults();
    return;
  }
  selectedAnswer = answerHistory[questionIndex]?.selectedAnswer ?? null;
  answered = Boolean(answerHistory[questionIndex]?.answered);
  previousButton.disabled = questionIndex === 0;
  questionCount.textContent = `QUESTION ${questionIndex + 1} OF ${questions.length}`;
  scoreDisplay.textContent = String(score);
  questionCategory.textContent = current.category;
  questionSource.replaceChildren();
  if (current.sourceTitle) {
    const sourceText = document.createTextNode(`${current.attribution ? `${current.attribution} — ` : ''}Source: `);
    const sourceLink = document.createElement('a');
    sourceLink.href = current.sourceUrl;
    sourceLink.target = '_blank';
    sourceLink.rel = 'noopener noreferrer';
    sourceLink.textContent = current.sourceTitle;
    questionSource.append(sourceText, sourceLink);
    questionSource.hidden = false;
  } else {
    questionSource.hidden = true;
  }
  questionText.textContent = current.question;
  progressTrack.setAttribute('aria-valuemax', String(questions.length));
  progressTrack.setAttribute('aria-valuenow', String(questionIndex));
  progressFill.style.width = `${(questionIndex / Math.max(questions.length, 1)) * 100}%`;
  feedback.textContent = '';
  feedback.classList.remove('is-incorrect');
  nextButton.disabled = true;
  nextButton.innerHTML = 'Check answer <span aria-hidden="true">→</span>';
  answersElement.replaceChildren();

  current.answers.forEach((answer, index) => {
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'answer-option';
    option.setAttribute('aria-pressed', String(answered && index === selectedAnswer));
    option.innerHTML = `<span class="answer-letter" aria-hidden="true">${String.fromCharCode(65 + index)}</span><span>${escapeForText(answer)}</span>`;
    option.addEventListener('click', () => selectAnswer(index));
    answersElement.appendChild(option);
  });

  if (answered) {
    const history = answerHistory[questionIndex];
    [...answersElement.children].forEach((option, index) => {
      option.disabled = true;
      if (index === current.correct) option.classList.add('correct');
      else if (index === history.selectedAnswer) option.classList.add('incorrect');
    });
    feedback.textContent = `${history.correct ? 'That’s right!' : 'Not quite.'} ${current.fact}`;
    feedback.classList.toggle('is-incorrect', !history.correct);
    nextButton.disabled = false;
    nextButton.innerHTML = questionIndex === questions.length - 1 ? 'See my results <span aria-hidden="true">→</span>' : 'Next question <span aria-hidden="true">→</span>';
  }
  questionText.focus({ preventScroll: true });
}

function selectAnswer(index) {
  if (answered) return;
  selectedAnswer = index;
  [...answersElement.children].forEach((option, optionIndex) => {
    option.setAttribute('aria-pressed', String(optionIndex === index));
  });
  nextButton.disabled = false;
  feedback.textContent = '';
  feedback.classList.remove('is-incorrect');
}

function previousQuestion() {
  if (questionIndex <= 0) return;
  questionIndex -= 1;
  renderQuestion();
}

function checkAnswer() {
  if (answered) {
    questionIndex += 1;
    if (questionIndex >= questions.length) showResults();
    else renderQuestion();
    return;
  }
  if (selectedAnswer === null) return;

  const current = questions[questionIndex];
  answered = true;
  const correct = selectedAnswer === current.correct;
  answerHistory[questionIndex] = { selectedAnswer, answered, correct };

  if (correct) {
    score += 1;
  }

  [...answersElement.children].forEach((option, index) => {
    option.disabled = true;
    if (index === current.correct) option.classList.add('correct');
    else if (index === selectedAnswer) option.classList.add('incorrect');
  });

  feedback.textContent = `${correct ? 'That’s right!' : 'Not quite.'} ${current.fact}`;
  feedback.classList.toggle('is-incorrect', !correct);
  scoreDisplay.textContent = String(score);
  progressTrack.setAttribute('aria-valuenow', String(questionIndex + 1));
  progressFill.style.width = `${((questionIndex + 1) / questions.length) * 100}%`;

  const attemptCount = questionIndex + 1;
  if (!candidate.isGuest) {
    const totalAttempts = trialAttemptStart + attemptCount;
    updateParticipantRecord({ attempts: totalAttempts, score });
  }
  if (trialLimitApplied && attemptCount >= questions.length) {
    void saveQuizAttemptResult(attemptCount, score, getRecommendedTopic());
    nextButton.innerHTML = 'Unlock full access <span aria-hidden="true">→</span>';
    openAccessModal();
    return;
  }
  nextButton.innerHTML = questionIndex === questions.length - 1 ? 'See my results <span aria-hidden="true">→</span>' : 'Next question <span aria-hidden="true">→</span>';
}

function showResults(timeExpired = false) {
  clearInterval(timerInterval);
  timerInterval = null;
  quizPanel.hidden = true;
  resultPanel.hidden = false;
  const percent = questions.length ? Math.round((score / questions.length) * 100) : 0;
  const title = percent === 100 ? 'Flawless!' : percent >= 70 ? 'Nicely done!' : percent >= 40 ? 'Good effort!' : 'Curiosity wins!';
  const message = timeExpired
    ? `Time is up. You answered ${score} out of ${questions.length} correctly.`
    : percent === 100
      ? 'A perfect round — your curious mind is shining today.'
      : percent >= 70
        ? 'Strong work. Keep building that confidence.'
        : percent >= 40
          ? 'Nice effort. Practice a bit more and you’ll improve fast.'
          : 'Every great learner starts with a question. Try again and build momentum.';

  resultTitle.textContent = title;
  resultCandidate.textContent = candidate.isGuest
    ? 'Daily challenge · Maths, science and English'
    : `${candidate.name} · ${candidate.className} · ${candidate.subject} · ${candidate.examTrackLabel || candidate.examStandardLabel}`;
  resultPercentage.textContent = `${percent}%`;
  resultScore.textContent = `${score} out of ${questions.length} correct`;
  resultMessage.textContent = message;
  resultBadge.textContent = percent >= 70 ? '✦' : '♡';
  const recommendedTopic = getRecommendedTopic();
  const fallbackTopic = recommendedTopic || candidate.subject;
  resultRecommendation.hidden = false;
  createProfileFromResultButton.hidden = !candidate.isGuest || guestReturnToSetup;

  const completedQuestions = Math.min(questions.length, questionIndex + (answered && questionIndex < questions.length ? 1 : 0));
  const totalAttempts = trialAttemptStart + completedQuestions;
  if (candidate.isGuest) {
    const dailyState = saveDailyPracticeResult(percent, recommendedTopic);
    resultRecommendation.textContent = recommendedTopic
      ? `You’re on a ${dailyState.streak}-day daily streak. Next, review ${recommendedTopic} and try another subject round.`
      : `You’re on a ${dailyState.streak}-day daily streak. Great work—come back tomorrow for a fresh set of questions.`;
    restartButton.textContent = 'Back to practice options';
  } else {
    updateParticipantRecord({
      attempts: totalAttempts,
      score,
      scorePercent: percent,
      recommendedTopic,
    });
    void saveQuizAttemptResult(completedQuestions, score, recommendedTopic);
    resultRecommendation.textContent = percent < 70
      ? `Suggested next step: review ${fallbackTopic}, then practise it again.`
      : `Strong progress. Try another subject next, and use the explanations to reinforce what you know.`;
    updatePracticeDashboard();
    restartButton.innerHTML = 'Play again <span aria-hidden="true">↻</span>';
  }

  restartButton.focus({ preventScroll: true });
}

function restartQuiz() {
  if (candidate?.isGuest) {
    resultPanel.hidden = true;
    quizPanel.hidden = true;
    setupPanel.hidden = !guestReturnToSetup;
    signInPanel.hidden = guestReturnToSetup;
    createProfileFromResultButton.hidden = true;
    candidate = null;
    if (guestReturnToSetup) candidateNameInput.focus({ preventScroll: true });
    else dailyPracticeButtons[0]?.focus({ preventScroll: true });
    return;
  }
  resultPanel.hidden = true;
  setupPanel.hidden = false;
  signInPanel.hidden = true;
  candidateNameInput.focus({ preventScroll: true });
}

createProfileFromResultButton.addEventListener('click', () => {
  resultPanel.hidden = true;
  signInPanel.hidden = true;
  setupPanel.hidden = false;
  candidate = null;
  candidateEmailInput.readOnly = false;
  candidateNameInput.focus({ preventScroll: true });
});

setupPanel.addEventListener('submit', startQuiz);
initialiseProfileControls();
dailyPracticeButtons.forEach((button) => button.addEventListener('click', startDailyPractice));
signOutButton.addEventListener('click', signOut);
departmentSelect.addEventListener('change', updateDepartmentSubjects);
subjectSelect.addEventListener('change', updateQuestionCountOptions);
examStandardSelect.addEventListener('change', () => {
  updateDifficultyHint();
  if (subjectSelect.value) {
    [...subjectSelect.options].forEach((option) => {
      if (option.value) option.textContent = getSubjectLabel(option.value);
    });
    updateQuestionCountOptions();
  }
});
examTrackSelect.addEventListener('change', updateQuestionCountOptions);
candidateAgeInput.addEventListener('input', updateDifficultyHint);
candidateClassInput.addEventListener('input', updateDifficultyHint);
nextButton.addEventListener('click', checkAnswer);
restartButton.addEventListener('click', restartQuiz);
questionCountSelect.addEventListener('change', () => {
  setupQuestionSummary.textContent = `${questionCountSelect.value} questions`;
  updateRoundTimeDisplay();
});
previousButton.addEventListener('click', () => {
  if (questionIndex > 0) {
    questionIndex -= 1;
    renderQuestion();
  }
});

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  pendingInstallPrompt = event;
  installButton.hidden = false;
});
window.addEventListener('appinstalled', () => {
  pendingInstallPrompt = null;
  installButton.hidden = true;
  installStatus.hidden = false;
  installStatus.textContent = 'You Matter is installed and ready to use.';
});
installButton.addEventListener('click', async () => {
  if (!pendingInstallPrompt) {
    installStatus.hidden = false;
    installStatus.textContent = window.isSecureContext
      ? 'Open your browser menu and choose “Install app” or “Add to Home screen”.'
      : 'To install on Windows or Android, open this app from a secure HTTPS website, then choose “Install app.”';
    return;
  }
  pendingInstallPrompt.prompt();
  await pendingInstallPrompt.userChoice;
  pendingInstallPrompt = null;
});

if ('serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {
      installStatus.hidden = false;
      installStatus.textContent = 'Offline support could not start. Check that the app is served over HTTPS.';
    });
  });
}

if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true) {
  installButton.hidden = true;
}

updateRoundTimeDisplay();
updateDifficultyHint();
updateDepartmentSubjects();
curriculumBankReady = loadCurriculumQuestionBank()
  .then(() => {
    updateQuestionCountOptions();
  })
  .catch((error) => {
    curriculumBankLoadError = true;
    console.error('JSS 1 curriculum banks could not be loaded; general practice banks remain available.', error);
    updateQuestionCountOptions();
  });
updateTrialStatus();
updatePracticeDashboard();
initialiseAccessControls();
restoreActiveProfile();
