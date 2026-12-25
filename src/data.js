export const universes = [
  { id: 'mcu', name: 'Marvel Cinematic Universe', short: 'MCU', type: 'Marvel', description: 'The connected Marvel Studios film and television universe.', count: 'Movies & series', color: 'red' },
  { id: 'avengers', name: 'Avengers', short: 'AVENGERS', type: 'Marvel', description: 'The team, the major battles, and the stories that brought Earth’s Mightiest Heroes together.', count: 'Team & event guide', color: 'gold' },
  { id: 'xmen', name: 'X-Men Universe', short: 'X-MEN', type: 'Marvel', description: 'Mutants, timelines, and the many stories of the X-Men on screen.', count: 'Films & series', color: 'violet' },
  { id: 'fantastic-four', name: 'Fantastic Four', short: 'FANTASTIC FOUR', type: 'Marvel', description: 'Marvel’s First Family across films, characters, and comic connections.', count: 'Films & comics', color: 'blue' },
  { id: 'dcu', name: 'DC Universe', short: 'DCU', type: 'DC', description: 'The newer connected DC screen universe.', count: 'Movies & series', color: 'blue' },
  { id: 'dceu', name: 'DC Extended Universe', short: 'DCEU', type: 'DC', description: 'The previous interconnected DC film continuity.', count: 'Films & series', color: 'gold' }
];

export const projects = [
  {
    id: 'loki-s1', title: 'Loki', subtitle: 'Season 1', type: 'Series', year: '2021', universe: 'mcu', group: 'MCU', runtime: '4 min read', tag: 'Multiverse', accent: 'gold',
    summary: 'A variant of Loki is taken into the Time Variance Authority and discovers that the organisation’s version of reality has a much bigger story behind it.',
    story: [
      'After escaping with the Tesseract during the events of Avengers: Endgame, Loki is arrested by the Time Variance Authority (TVA), an organisation that monitors branching timelines.',
      'Loki works with TVA agent Mobius and encounters Sylvie, another Loki variant. Their investigation reveals that the TVA’s official story hides a much bigger truth.',
      { spoiler: 'At the end, Loki and Sylvie reach the person behind the TVA. Their choices cause the carefully controlled timeline to branch, setting the stage for the multiverse.' }
    ],
    remember: ['Variants are alternate versions of people.', 'The TVA monitors timelines and variants.', 'The season makes the multiverse a major part of the MCU story.']
  },
  {
    id: 'endgame', title: 'Avengers: Endgame', subtitle: '', type: 'Movie', year: '2019', universe: 'mcu', group: 'Avengers', runtime: '5 min read', tag: 'Infinity Saga', accent: 'red',
    summary: 'The surviving heroes attempt to undo the devastating consequences of Thanos’ actions.',
    story: [
      'After Thanos uses the Infinity Stones, half of all life disappears. The surviving Avengers are left trying to understand how to move forward.',
      'Years later, a possible way to reverse the catastrophe gives the team a chance to bring everyone back. They reunite and attempt an extraordinary plan involving the Infinity Stones.',
      { spoiler: 'The final battle changes the future of the team. Tony Stark makes a defining sacrifice, while Steve Rogers passes on the Captain America mantle. The original Avengers era comes to a close.' }
    ],
    remember: ['The Infinity Stones can alter reality on a universal scale.', 'The original Avengers are no longer operating as one unchanged team.', 'The story marks a major turning point for the MCU.']
  },
  {
    id: 'gotg3', title: 'Guardians of the Galaxy Vol. 3', subtitle: '', type: 'Movie', year: '2023', universe: 'mcu', group: 'MCU', runtime: '4 min read', tag: 'Cosmic', accent: 'violet',
    summary: 'The Guardians take on a personal mission that tests their loyalty and changes the team.',
    story: [
      'When Rocket is critically injured, the Guardians discover that saving him means confronting the secrets of his past.',
      'The mission reveals the cruelty of the High Evolutionary and the experiments that shaped Rocket. The team fights to protect Rocket and the lives caught in the villain’s plans.',
      { spoiler: 'The Guardians succeed, but their lives move in new directions. Peter returns to Earth, while a new version of the team continues the Guardians’ work.' }
    ],
    remember: ['Rocket’s origins and past are central to the story.', 'The Guardians’ lineup changes by the end.', 'Peter Quill has a renewed connection to Earth.']
  },
  {
    id: 'fantastic-four-first-steps', title: 'The Fantastic Four: First Steps', subtitle: '', type: 'Movie', year: '2025', universe: 'fantastic-four', group: 'Fantastic Four', runtime: '5 min read', tag: 'Fantastic Four', accent: 'blue',
    summary: 'Marvel’s First Family faces a cosmic threat while protecting the world they call home.',
    story: [
      'The Fantastic Four are established as a celebrated superhero family in a retro-futuristic world.',
      'Their public lives and family bonds are tested by a threat with consequences far beyond their home city.',
      { spoiler: 'The story establishes this version of the team and sets up connections that matter to the wider Marvel screen universe.' }
    ],
    remember: ['This is a distinct screen-universe setup.', 'The team’s family dynamic is as important as its powers.', 'Pay attention to the multiverse connections established in the film.']
  },
  {
    id: 'xmen-days', title: 'X-Men: Days of Future Past', subtitle: '', type: 'Movie', year: '2014', universe: 'xmen', group: 'X-Men', runtime: '5 min read', tag: 'X-Men Timeline', accent: 'violet',
    summary: 'The X-Men attempt to change a dark future by reaching into the past.',
    story: [
      'In a future where mutants are hunted by powerful machines, the remaining X-Men look for a way to prevent that future from happening.',
      'Wolverine’s consciousness is sent back to the 1970s to bring together key figures and change the events that lead to the catastrophe.',
      { spoiler: 'The mission alters the timeline, creating a different future and changing how several later X-Men stories fit together.' }
    ],
    remember: ['The X-Men films use multiple timelines.', 'Past events can reshape the future continuity.', 'This film is a key bridge between different generations of X-Men characters.']
  },
  {
    id: 'superman-2025', title: 'Superman', subtitle: '', type: 'Movie', year: '2025', universe: 'dcu', group: 'DCU', runtime: '5 min read', tag: 'DCU', accent: 'blue',
    summary: 'A new screen version of Superman begins a connected DC universe with a world that already knows superheroes.',
    story: [
      'The film introduces David Corenswet’s Superman in a world where metahumans and other extraordinary figures already exist.',
      'Clark Kent balances his role as a reporter with his responsibility to help people, while public opinion and political pressure complicate his work.',
      { spoiler: 'The story establishes the tone and relationships of the new DCU, including the people and heroes who may shape its future.' }
    ],
    remember: ['This Superman belongs to the newer DCU continuity.', 'The world already contains other extraordinary beings.', 'The film lays groundwork for future DCU stories.']
  },
  {
    id: 'man-of-steel', title: 'Man of Steel', subtitle: '', type: 'Movie', year: '2013', universe: 'dceu', group: 'DCEU', runtime: '4 min read', tag: 'DCEU', accent: 'gold',
    summary: 'Clark Kent discovers the truth about his origins as Earth faces a threat from Krypton.',
    story: [
      'Clark has spent his life hiding his extraordinary abilities while trying to understand where he came from.',
      'A message from Krypton reveals his heritage just as General Zod arrives on Earth searching for what remains of their civilisation.',
      { spoiler: 'Clark embraces his identity as Superman and becomes the central hero of this version of the DC film universe.' }
    ],
    remember: ['Clark is the last son of Krypton.', 'General Zod is tied to Krypton’s past.', 'This film begins the DCEU continuity.']
  }

  ,{
    id: 'winter-soldier', title: 'Captain America: The Winter Soldier', subtitle: '', type: 'Movie', year: '2014', universe: 'mcu', group: 'MCU', runtime: '4 min read', tag: 'S.H.I.E.L.D.', accent: 'blue',
    summary: 'Steve Rogers discovers that the organisation he works for has been compromised by a hidden enemy.',
    story: [
      'Steve is adjusting to modern life while working with S.H.I.E.L.D. When a mission raises questions, he begins to doubt the people directing him.',
      'A mysterious masked operative known as the Winter Soldier becomes central to the conspiracy. Natasha Romanoff and Sam Wilson help Steve uncover what is happening.',
      { spoiler: 'The conspiracy is tied to HYDRA, which has secretly infiltrated S.H.I.E.L.D. The Winter Soldier is revealed to be Bucky Barnes, Steve’s old friend.' }
    ],
    remember: ['S.H.I.E.L.D. is deeply compromised.', 'Sam Wilson becomes an important ally to Steve.', 'Bucky Barnes returns with a complicated history.']
  },
  {
    id: 'civil-war', title: 'Captain America: Civil War', subtitle: '', type: 'Movie', year: '2016', universe: 'mcu', group: 'Avengers', runtime: '5 min read', tag: 'Avengers Divide', accent: 'red',
    summary: 'The Avengers split over whether superheroes should operate under government oversight.',
    story: [
      'After a mission causes international concern, governments propose rules to supervise the Avengers. Tony Stark supports the agreement, while Steve Rogers fears it would prevent heroes from acting when necessary.',
      'The disagreement divides the team. Friends and allies choose sides, and the conflict becomes personal when Bucky Barnes is blamed for an attack.',
      { spoiler: 'The final confrontation exposes a painful truth about Tony’s parents and Bucky. The Avengers are left divided, with Steve helping his friends escape.' }
    ],
    remember: ['The Sokovia Accords create the central disagreement.', 'The Avengers are split into opposing groups.', 'The film introduces T’Challa and Tom Holland’s Spider-Man to the MCU.']
  },
  {
    id: 'infinity-war', title: 'Avengers: Infinity War', subtitle: '', type: 'Movie', year: '2018', universe: 'mcu', group: 'Avengers', runtime: '5 min read', tag: 'Infinity Saga', accent: 'violet',
    summary: 'Thanos begins collecting the Infinity Stones, forcing heroes across the universe into a desperate race to stop him.',
    story: [
      'Thanos believes the universe is running out of resources and sets out to collect all six Infinity Stones. His forces attack several worlds while the Avengers and their allies try to protect the stones.',
      'The heroes split into groups: some defend Earth, others travel to Titan, and Thor seeks a way to challenge Thanos directly.',
      { spoiler: 'Despite the heroes’ efforts, Thanos gathers the stones and completes his plan. The ending leaves the universe transformed and the surviving heroes facing an enormous loss.' }
    ],
    remember: ['The six Infinity Stones each control a different aspect of existence.', 'Thanos is pursuing a universe-wide plan.', 'The ending leads directly into Avengers: Endgame.']
  },
  {
    id: 'wandavision', title: 'WandaVision', subtitle: 'Season 1', type: 'Series', year: '2021', universe: 'mcu', group: 'MCU', runtime: '5 min read', tag: 'Westview', accent: 'gold',
    summary: 'Wanda and Vision appear to live an ideal suburban life, but the changing sitcom styles conceal a mystery around Westview.',
    story: [
      'Wanda and Vision live in a town where each episode shifts into a different era of television comedy. Strange details suggest that the town is not what it seems.',
      'Outside forces investigate Westview while people inside begin to notice inconsistencies. Wanda’s grief and extraordinary abilities are central to the mystery.',
      { spoiler: 'The truth about Westview is revealed: Wanda has created a reality that gives her a life with Vision. Letting the illusion end forces her to confront her loss and sets up her next chapter.' }
    ],
    remember: ['Westview is at the centre of the mystery.', 'Wanda’s grief shapes the events.', 'The series leads into Doctor Strange in the Multiverse of Madness.']
  },
  {
    id: 'no-way-home', title: 'Spider-Man: No Way Home', subtitle: '', type: 'Movie', year: '2021', universe: 'mcu', group: 'MCU', runtime: '5 min read', tag: 'Multiverse', accent: 'red',
    summary: 'Peter Parker asks Doctor Strange for help after his identity becomes public, but the spell has unexpected consequences.',
    story: [
      'After the world learns Peter Parker is Spider-Man, his friends and family are affected. Peter asks Doctor Strange to make people forget his identity.',
      'The spell goes wrong and brings visitors from other realities into Peter’s world. Peter tries to help them while searching for a way to send everyone home.',
      { spoiler: 'Other versions of Spider-Man arrive to help Peter face the visitors. The crisis is resolved, but the final spell makes the world forget Peter Parker, leaving him to begin again.' }
    ],
    remember: ['Peter’s identity becomes public at the start.', 'The story brings characters from earlier Spider-Man film series into the MCU.', 'The ending changes Peter’s place in the world.']
  },
  {
    id: 'xmen-first-class', title: 'X-Men: First Class', subtitle: '', type: 'Movie', year: '2011', universe: 'xmen', group: 'X-Men', runtime: '4 min read', tag: 'Origins', accent: 'violet',
    summary: 'A young Charles Xavier and Erik Lehnsherr become allies while trying to prevent a global crisis.',
    story: [
      'Charles Xavier meets Erik Lehnsherr, a mutant driven by the trauma of his childhood. They begin working together to find other mutants and stop a dangerous plan.',
      'The pair recruits a group of young mutants and trains them to work as a team. Their different beliefs about humans begin to create tension.',
      { spoiler: 'A major confrontation deepens the divide between Charles and Erik. Their friendship ends in a split that helps shape the future conflict between the X-Men and the Brotherhood.' }
    ],
    remember: ['Charles and Erik begin as allies.', 'The film explores the origins of their opposing philosophies.', 'It is set largely in the 1960s.']
  },
  {
    id: 'x2', title: 'X2', subtitle: '', type: 'Movie', year: '2003', universe: 'xmen', group: 'X-Men', runtime: '4 min read', tag: 'Mutantkind', accent: 'blue',
    summary: 'The X-Men must work with an old enemy when a military operation threatens mutants everywhere.',
    story: [
      'An attack on the President leads to renewed hostility toward mutants. Colonel William Stryker launches a plan against Xavier’s school.',
      'The X-Men are scattered and forced into uneasy alliances. Wolverine learns more about the experiments connected to his past.',
      { spoiler: 'The team stops Stryker’s immediate plan, but Jean Grey makes a major choice to save the others. The closing moments hint at a powerful transformation.' }
    ],
    remember: ['William Stryker is connected to Wolverine’s past.', 'The X-Men cooperate with Magneto for a time.', 'The ending sets up the Phoenix storyline.']
  },
  {
    id: 'wonder-woman', title: 'Wonder Woman', subtitle: '', type: 'Movie', year: '2017', universe: 'dceu', group: 'DCEU', runtime: '4 min read', tag: 'Origin', accent: 'gold',
    summary: 'Diana leaves Themyscira during World War I and discovers the wider human world.',
    story: [
      'Diana grows up on the hidden island of Themyscira, where she trains as an Amazon warrior. The arrival of pilot Steve Trevor brings news of a devastating war.',
      'Believing she can help end the conflict, Diana travels with Steve and encounters the realities of the human world. Her understanding of humanity is challenged.',
      { spoiler: 'Diana confronts Ares and discovers that the conflict is more complicated than she first believed. Her decision to protect people becomes central to her identity as Wonder Woman.' }
    ],
    remember: ['Diana is an Amazon raised on Themyscira.', 'Steve Trevor introduces her to the outside world.', 'The film is an origin story within the DCEU.']
  },
  {
    id: 'aquaman', title: 'Aquaman', subtitle: '', type: 'Movie', year: '2018', universe: 'dceu', group: 'DCEU', runtime: '4 min read', tag: 'Atlantis', accent: 'blue',
    summary: 'Arthur Curry is drawn into a struggle for the throne of Atlantis and must decide what kind of king he will be.',
    story: [
      'Arthur Curry lives between the surface world and the ocean, unsure where he belongs. Mera asks him to help stop a conflict that could threaten both worlds.',
      'Arthur learns more about Atlantis, his family and the responsibilities attached to his heritage. He must face his half-brother Orm’s ambitions.',
      { spoiler: 'Arthur claims the legendary weapon of Atlantis and defeats Orm’s challenge, accepting his role as a bridge between the surface and underwater kingdoms.' }
    ],
    remember: ['Arthur is the son of Atlanna and a human lighthouse keeper.', 'Mera becomes his key ally.', 'The story expands the underwater world of the DCEU.']
  },
  {
    id: 'justice-league', title: 'Justice League', subtitle: '', type: 'Movie', year: '2017', universe: 'dceu', group: 'DCEU', runtime: '4 min read', tag: 'Team-up', accent: 'violet',
    summary: 'Batman and Wonder Woman assemble a team of heroes to face a threat arriving on Earth.',
    story: [
      'Following Superman’s absence, Bruce Wayne becomes concerned about a growing danger. He and Diana begin recruiting people with extraordinary abilities.',
      'The team struggles to work together while an ancient threat gathers powerful objects known as Mother Boxes. Their differences become a test of trust.',
      { spoiler: 'The heroes bring Superman back and unite to stop Steppenwolf. The team forms a new alliance, though the wider world remains changed.' }
    ],
    remember: ['Batman and Wonder Woman lead the recruitment effort.', 'The Mother Boxes are central to the threat.', 'The team includes Aquaman, Flash and Cyborg.']
  }
];

export const universeFor = id => universes.find(u => u.id === id);


// Character guides connect people to the titles already in the library.
export const characters = [
  { id:'loki', name:'Loki', alias:'God of Mischief', universe:'mcu', group:'Marvel Cinematic Universe', description:'A prince of Asgard whose choices, variants and relationship with time become central to the MCU multiverse story.', appearances:['loki-s1','endgame','infinity-war'], connections:['Thor','Sylvie','Mobius','Odin'], tags:['Asgard','TVA','Multiverse'] },
  { id:'spider-man', name:'Spider-Man', alias:'Peter Parker', universe:'mcu', group:'Marvel Cinematic Universe', description:'A young hero balancing ordinary life with the responsibility that comes with great power.', appearances:['no-way-home','civil-war'], connections:['Iron Man','Doctor Strange','Ned Leeds','MJ'], tags:['Avengers','Multiverse','New York'] },
  { id:'iron-man', name:'Iron Man', alias:'Tony Stark', universe:'mcu', group:'Marvel Cinematic Universe', description:'An inventive engineer whose journey helps shape the Avengers and the Infinity Saga.', appearances:['civil-war','infinity-war','endgame'], connections:['Spider-Man','Captain America','Pepper Potts','War Machine'], tags:['Avengers','Technology','Infinity Saga'] },
  { id:'captain-america', name:'Captain America', alias:'Steve Rogers', universe:'mcu', group:'Marvel Cinematic Universe', description:'A World War II soldier whose values and leadership become a defining part of the Avengers.', appearances:['winter-soldier','civil-war','endgame'], connections:['Bucky Barnes','Iron Man','Sam Wilson','Black Widow'], tags:['Avengers','S.H.I.E.L.D.','Leadership'] },
  { id:'wolverine', name:'Wolverine', alias:'Logan', universe:'xmen', group:'X-Men Universe', description:'A mutant with a mysterious past whose history is closely tied to the X-Men timeline.', appearances:['xmen-days','x2'], connections:['Professor X','Jean Grey','Magneto','Storm'], tags:['Mutants','X-Men','Timeline'] },
  { id:'batman', name:'Batman', alias:'Bruce Wayne', universe:'dceu', group:'DC Extended Universe', description:'Gotham City’s detective and strategist, driven by a determination to protect people.', appearances:['justice-league'], connections:['Superman','Wonder Woman','The Flash','Aquaman'], tags:['Justice League','Gotham','Detective'] },
  { id:'superman', name:'Superman', alias:'Clark Kent', universe:'dceu', group:'DC screen universes', description:'A hero raised on Earth whose Kryptonian heritage shapes his place in the world.', appearances:['man-of-steel','justice-league'], connections:['Batman','Lois Lane','Wonder Woman','Jor-El'], tags:['Krypton','Justice League','Metahuman'] },
  { id:'wonder-woman', name:'Wonder Woman', alias:'Diana Prince', universe:'dceu', group:'DC Extended Universe', description:'An Amazon warrior who leaves Themyscira to protect people and understand the wider world.', appearances:['wonder-woman','justice-league'], connections:['Steve Trevor','Batman','Superman','The Amazons'], tags:['Themyscira','Justice League','Amazons'] }
];

export const characterById = id => characters.find(character => character.id === id);
