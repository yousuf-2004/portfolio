import { repos } from './profile'

// Project facts come from each repository's README and source code.
// The code excerpts are trimmed from the real files named in `file`.

export type SceneId = 'eventhive' | 'bookhive' | 'skin'

export type Project = {
  id: string
  name: string
  kind: string
  problem: string
  fix: string[]
  stack: string[]
  source?: string
  live?: string
  note?: string
  scene: SceneId
  code?: { file: string; lang: string; lines: string[] }
  steps?: string[]
}

export const projects: Project[] = [
  {
    id: 'eventhive',
    name: 'EventHive',
    kind: 'Event and ticket booking API',
    problem:
      'When two people book the last seat at the same moment, code that reads the seat count and then writes it back sells a seat that doesn’t exist.',
    fix: [
      'Every booking and cancellation runs in a PostgreSQL transaction with SELECT … FOR UPDATE, so requests for the same event wait their turn.',
      'bcrypt passwords, JWT sessions and attendee or organizer roles. Only an event’s owner can change it.',
      'Business rules live in SQL: no booking past events, no cutting seats below tickets sold.',
    ],
    stack: ['TypeScript', 'Express 5', 'PostgreSQL', 'pg', 'JWT'],
    source: repos.eventhive,
    live: 'https://event-hive-three-xi.vercel.app/',
    scene: 'eventhive',
    code: {
      file: 'src/modules/booking/booking.service.ts',
      lang: 'ts',
      lines: [
        'await client.query("BEGIN");',
        '',
        'const { rows: [event] } = await client.query(',
        '  `SELECT * FROM events WHERE id=$1 FOR UPDATE`,',
        '  [event_id],',
        ');',
        '',
        'if (event.available_seats < tickets_booked) {',
        '  throw new AppError(400, "Insufficient available seats");',
        '}',
        '',
        'await client.query(',
        '  `UPDATE events SET available_seats = available_seats - $1',
        '   WHERE id=$2`,',
        '  [tickets_booked, event_id],',
        ');',
        'await client.query("COMMIT");',
      ],
    },
  },
  {
    id: 'bookhive',
    name: 'BookHive',
    kind: 'Full-stack reading companion',
    problem:
      'Readers lose track of what they’ve finished, what they want next and what they’ve borrowed, while books they no longer need sit unused on a shelf.',
    fix: [
      'Mark any book as Read, Wishlist or Borrowed, synced to your account, with reading stats charted in Recharts.',
      'A community space to lend, sell or donate books, filtered by type, condition and genre.',
      'A React 19 single-page app with protected routes, backed by a Go API using Gin, GORM, SQLite and JWT.',
    ],
    stack: ['React 19', 'React Router 7', 'Tailwind CSS 4', 'Go', 'Gin', 'SQLite'],
    source: repos.bookhive,
    scene: 'bookhive',
    code: {
      file: 'backend/main.go',
      lang: 'go',
      lines: [
        'userID := currentUserID(c)',
        '// Reading a book removes it from the wishlist.',
        'if req.ListType == "read" {',
        '  db.Where("user_id = ? AND book_id = ? AND list_type = ?",',
        '    userID, req.BookID, "wishlist").Delete(&Watchlist{})',
        '}',
        'item := Watchlist{UserID: userID, BookID: req.BookID,',
        '  ListType: req.ListType}',
        'if err := db.Create(&item).Error; err != nil {',
        '  fail(c, http.StatusConflict,',
        '    "This book is already in your "+req.ListType+" list")',
        '  return',
        '}',
      ],
    },
  },
  {
    id: 'skin',
    name: 'AI Skin Analyzer',
    kind: 'Team machine learning project',
    problem:
      'Telling skin conditions apart from a photo takes trained eyes. The project explores whether a neural network can learn to sort skin images into categories on its own.',
    fix: [
      'An image classification pipeline in Python built on convolutional neural networks.',
      'Uses the ResNet and EfficientNet architectures.',
      'My hands-on introduction to deep learning, built as part of a team.',
    ],
    stack: ['Python', 'CNN', 'ResNet', 'EfficientNet'],
    note: 'Team project, no public source',
    scene: 'skin',
    steps: ['Photo in', 'Resize and normalize', 'Convolutional layers', 'Class probabilities out'],
  },
]

export type MoreWork = {
  name: string
  body: string
  href: string
  linkLabel: string
  live?: 'codeforces'
}

export const moreWork: MoreWork[] = [
  {
    name: 'Competitive programming archive',
    body: '829 C++ solutions from Codeforces, CSES, LeetCode, VJudge and others.',
    href: repos.cp,
    linkLabel: 'Source',
    live: 'codeforces',
  },
  {
    name: 'TypeScript Fundamentals',
    body: 'Union types and type guards, generics, tuples, interfaces and class inheritance, with two written explainers.',
    href: repos.typescript,
    linkLabel: 'Source',
  },
  {
    name: 'CCNIT Academy',
    body: 'A public website for an educational academy, deployed on Vercel.',
    href: 'https://ccnit-academy.vercel.app',
    linkLabel: 'Live site',
  },
]
