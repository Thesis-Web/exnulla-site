export const FILMS = {
  overview: {
    name: 'Cortex + Neuron',
    title: 'A live engine, recorded as it ran.',
    description:
      'Cortex and Neuron, recorded from the live research engine and narrated: a define run, the runs under one line, a meaning changed, a receipt played back, and a project held across sessions. Research and engineering by James Huson.',
    duration: 80,
    silent: false,
    size: [1920, 1200],
  },
  cortex: {
    name: 'Cortex',
    title: 'Pick up the thread.',
    description:
      'Cortex is James Huson’s research system for persistent memory in LLM work: a project’s scope, checkpoints, time and reports, held in a live engine so a new session starts from the state of the work.',
    duration: 72,
    silent: false,
    size: [1920, 1200],
    eyebrow: 'Persistent context for AI work',
    summary:
      'A new AI session should not mean starting the project over. Cortex holds a project’s scope, its checkpoints and what each session reported, with time, so the next session starts from the state of the work rather than a transcript.',
    question: 'How do you keep AI work connected across sessions?',
    approach:
      'A project is told to the engine in plain lines: its scope, a checkpoint, what is expected of it, and where it stands. Each session reports what it did as a line, and the engine reads it against what it already holds. A report said twice is not stored twice; it is the same memory with a new time. The film is a screen recording of those lines being typed into the engine.',
    skills: ['Context architecture', 'Evidence and provenance', 'Workflow design', 'Evaluation'],
    engineering:
      'A native kernel holding state, time and memory; project and checkpoint lines; session reports judged against the held state; lean hand-offs that give the next session the current task; and checks that distinguish a reported result from a verified one.',
    status:
      'Working research system under active development. The film shows the engine as it ran on a copy of its memory; it does not establish general reliability or autonomous verification.',
    transcript: [
      [
        '00:00',
        "Cortex, a deterministic cognitive memory process. Cortex learns what you're building from your Arch Spec Stack.",
      ],
      ['00:11', "It maintains the project's scope, its current state and its expected outcomes."],
      [
        '00:18',
        'Every line is a memory event. Every file has a history, a place in time and a source.',
      ],
      [
        '00:27',
        'As state changes within scope, Cortex indexes the specification and records new memories.',
      ],
      [
        '00:34',
        'Judgment and reasoning compare each proposed change against both previous and expected state.',
      ],
      [
        '00:42',
        "Once a concept or process is learned, it's recalled, served and judged against the work at hand.",
      ],
      [
        '00:50',
        'When a checkpoint is satisfied, Cortex advances to the next task, hydrating a new agent with the context it needs to continue.',
      ],
      [
        '00:59',
        'Project state persists across sessions. You can walk away and let it build continuously, or pause for human review and pick up exactly where you left off.',
      ],
    ] as [string, string][],
  },
  neuron: {
    name: 'Neuron',
    title: 'See the connections.',
    description:
      'Neuron is James Huson’s research engine for symbolic computing: words, their meanings and relationships laid into a live graph, with every run recorded and playable.',
    duration: 60,
    silent: false,
    size: [2560, 1440],
    eyebrow: 'Experimental symbolic computing',
    summary:
      'Every point in the graph is a word the engine knows; every line is a connection it made for itself. Ask it to define a word it has never been given and it reads its sources and works the word in, along with every word it met on the way. Ask again, and nothing runs.',
    question: 'What becomes possible when you can inspect the process?',
    approach:
      'One typed line starts a run, and a tree of runs underneath it: the engine asking its own questions and answering them. Learning happens once and takes its time; recall is immediate. A meaning can be told and changed in a single line. Every run leaves a receipt, the path it took through the graph, and any run can be played back hop by hop. The film is a screen recording of the engine doing exactly that.',
    skills: ['Systems architecture', 'Native development', 'Data modeling', 'Visualization'],
    engineering:
      'A native C kernel, source-backed definitions, recorded runs with receipts, and a browser stage for watching the graph as it changes.',
    status:
      'Experimental research under active development. General language understanding and autonomous invention remain research goals. The film shows the engine as it ran on a copy of its memory.',
    transcript: [
      [
        '00:00',
        'Neuron, a cognitive state transition machine. It translates the process of intelligence into computational operations.',
      ],
      [
        '00:07',
        "What you're watching is a brain coming alive in its environment. With the first prompt, a tree of discovery unfolds.",
      ],
      [
        '00:13',
        'Neuron asks itself questions, drawing on its state, time, events, knowledge, and memory.',
      ],
      [
        '00:18',
        'Points represent words, connections represent relationships. As understanding develops, the points grow.',
      ],
      [
        '00:24',
        'The demo graph contains more than 141,000 words. Neuron has learned over 3,000, formed more than 19,000 relationships, and discovered, built, and used two new formulas.',
      ],
      [
        '00:36',
        'Now, ask the same question again. The storm is gone. What it learned, it recalls.',
      ],
      [
        '00:41',
        'What began as a design on paper is now a working demonstration with research continuing in teaching, reasoning, automation, and sensory input for robotics, inference, and machine cognition.',
      ],
    ] as [string, string][],
  },
};

export type FilmId = keyof typeof FILMS;
export const PUBLIC_ORIGIN = 'https://www.exnulla.com';
export const FILM_PUBLISHED = '2026-11-10T18:30:00-06:00';

// Product demo pages that have no film yet: /lab/arch/ and /lab/pulse/.
// The descriptors are the owner's words (2026-12-19). When a film exists,
// the entry moves into FILMS and the page into lab/[film].astro.
export const DEMOS_BEING_BUILT = {
  arch: {
    name: 'Arch',
    product: 'Arch Spec Stack',
    descriptor: 'Specification Engineering',
    example: 'https://arch.exnulla.com/',
    exampleLabel: 'Open the live example, the Hello World stack',
    study: '/projects/arch-spec-stack',
  },
  pulse: {
    name: 'Pulse',
    product: '',
    descriptor: 'Live Market Signal Intelligence',
    example: '',
    exampleLabel: '',
    study: '',
  },
};
export type DemoId = keyof typeof DEMOS_BEING_BUILT;
