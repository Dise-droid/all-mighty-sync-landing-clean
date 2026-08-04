// Content for the dedicated industry SEO pages. English only (matches the
// industry-adaptive homepage scope decision). Grounded in facts already
// established elsewhere on the site (disc-panel bodies, features/roles
// sections in index.html) - no fabricated claims, no fake numbers/reviews.
//
// peoplePlural: what this discipline calls its members - used to personalize
// the shared Admins/Parents/Portfolio sections without writing them out fully
// custom per page.
//
// competencies: only set for disciplines with pre-built portfolio assessment
// templates today (matches the homepage disciplines panel + basketball, per
// the content brief). Disciplines without a pre-built template intentionally
// omit this field so the page doesn't claim portfolio content that doesn't
// exist for them - they get the Custom Test Builder framing instead.

module.exports = [
  {
    slug: "football-club-management-software",
    discKey: "football",
    peoplePlural: "players",
    ctaButton: "Book a Football Academy Demo",
    title: "Football Club Management Software for Academies & Clubs | All Mighty Sync",
    metaDescription: "Club management software built for football clubs and academies - attendance, player development tracking, match performance, parent communication and payments in one platform.",
    h1: "Football Club & Academy Management Software",
    introLabel: "FOR FOOTBALL CLUBS & ACADEMIES",
    introBody: "All Mighty Sync is club management software built for football clubs, academies and youth development programs. It replaces the group chats, spreadsheets and paper attendance sheets most clubs run on with one platform covering training attendance, player progression, parent communication and club payments. Coaches log attendance and track sprint times, strength benchmarks, technical skill ratings and match performance so improvement is visible over weeks and months, not just session by session. Administrators manage teams, groups and membership payments from one dashboard, and parents get real-time updates instead of another group chat to follow. It's available as a mobile app for coaches, parents and players, alongside a web dashboard for administrators.",
    competencies: ["20m sprint", "Cooper Test", "Ball control", "Passing accuracy", "Shooting accuracy", "Tactical awareness"],
    features: [
      { title: "Training & match attendance", body: "QR check-in for training sessions and matches, attendance history per player and per team, and reports on who's missing sessions." },
      { title: "Player development tracking", body: "Sprint times, strength benchmarks, technical skill ratings and match performance logged over time, so coaches see real progression, not just a single session snapshot." },
      { title: "Team & group management", body: "Organize players into teams and age groups, assign coaches, and manage schedules and substitutions from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full financial history without a spreadsheet." },
      { title: "Parent communication", body: "Push notifications and in-app updates on schedule changes, results and announcements, so parents aren't left following a group chat." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for football academies?", a: "Coaches log attendance and player evaluations from their phone after each training session or match. Administrators manage teams, membership payments and club-wide announcements from one dashboard. Parents and players see schedules, attendance and progress in the app." },
      { q: "Can I track multiple teams and age groups separately?", a: "Yes. Players are organized into teams and groups, each with their own schedule, attendance records and coaches, while administrators keep a club-wide view across all of them." },
      { q: "Can I track player development over a full season?", a: "Yes. Sprint times, strength benchmarks, technical skill ratings, match performance and physical progression are logged over time, so coaches and parents can see improvement over weeks and months rather than a single session." },
      { q: "How does membership payment tracking work?", a: "Administrators can set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard, no spreadsheet required." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. All Mighty Sync is available as a mobile app for coaches, parents and players, alongside a web dashboard for administrators." }
    ]
  },
  {
    slug: "dance-studio-management-software",
    discKey: "dance",
    peoplePlural: "dancers",
    ctaButton: "Book a Dance Studio Demo",
    title: "Dance Studio Management Software | All Mighty Sync",
    metaDescription: "Club management software built for dance studios and schools - attendance, choreography and rehearsal tracking, recitals, parent communication and payments in one platform.",
    h1: "Dance Studio Management Software",
    introLabel: "FOR DANCE STUDIOS & SCHOOLS",
    introBody: "All Mighty Sync is club management software built for dance studios and dance schools. It replaces the group chats, spreadsheets and paper attendance sheets most studios run on with one platform covering class attendance, choreography and rehearsal progression, recitals, parent communication and studio payments. Instructors evaluate technique across categories - posture, musicality, coordination, artistry, stage presence - track choreography progression, and log performance videos, building a visual artistic portfolio that grows with every student. Administrators manage classes, levels and membership payments from one dashboard. It's available as a mobile app for instructors, parents and students, alongside a web dashboard for administrators.",
    competencies: ["Flexibility", "Turns", "Musicality", "Choreography memory", "Stage presence", "Performance review"],
    features: [
      { title: "Class & rehearsal attendance", body: "QR check-in for classes and rehearsals, attendance history per student and per class, and reports on who's missing sessions before a recital." },
      { title: "Technique & choreography tracking", body: "Evaluate posture, musicality, coordination, artistry and stage presence, and track choreography progression across the season." },
      { title: "Visual student portfolios", body: "Log performance videos and build a visual artistic portfolio that grows with every student, viewable by instructors and parents." },
      { title: "Class & level management", body: "Organize students into classes and levels, assign instructors, and manage rehearsal and recital schedules from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full payment history without a spreadsheet." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for dance studios?", a: "Instructors log attendance and technique evaluations after each class or rehearsal. Administrators manage classes, levels, membership payments and studio-wide announcements from one dashboard. Parents and students see schedules, attendance and progress in the app." },
      { q: "Can I track technique progression over time?", a: "Yes. Technique is evaluated across categories - posture, musicality, coordination, artistry and stage presence - and choreography progression is tracked over the season, building a visual portfolio for every student." },
      { q: "Can parents see recital and rehearsal schedules?", a: "Yes. Parents get push notifications and in-app updates on schedule changes, recital planning and announcements, so they're not relying on a group chat." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. All Mighty Sync is available as a mobile app for instructors, parents and students, alongside a web dashboard for administrators." }
    ]
  },
  {
    slug: "drama-school-management-software",
    discKey: "drama",
    peoplePlural: "students",
    ctaButton: "Book a Drama School Demo",
    title: "Drama School Management Software for Acting Academies | All Mighty Sync",
    metaDescription: "Club management software built for drama schools and acting academies - attendance, rehearsals, auditions, student portfolios and payments in one platform.",
    h1: "Drama School Management Software",
    introLabel: "FOR DRAMA SCHOOLS & ACTING ACADEMIES",
    introBody: "All Mighty Sync is club management software built for drama schools and acting academies. It replaces the group chats, spreadsheets and paper attendance sheets most schools run on with one platform covering rehearsal attendance, auditions, productions, student portfolios and payments. Instructors assess scene work, monologue delivery, improvisation and stage confidence, and record audition results and performance history - building an audition-ready portfolio every student can carry with them. Administrators manage classes, rehearsal schedules and membership payments from one dashboard. It's available as a mobile app for instructors, parents and students, alongside a web dashboard for administrators.",
    competencies: ["Monologue delivery", "Improvisation", "Dialogue", "Voice projection", "Stage confidence", "Audition simulation"],
    features: [
      { title: "Rehearsal attendance", body: "QR check-in for rehearsals and productions, attendance history per student, and reports on who's missing sessions before a performance." },
      { title: "Performance assessment", body: "Assess scene work, monologue delivery, improvisation and stage confidence, tracked per student across the term." },
      { title: "Audition & performance history", body: "Record audition results and performance history, building an audition-ready portfolio every student can carry with them." },
      { title: "Class & production scheduling", body: "Organize students into classes, assign instructors, and manage rehearsal and production schedules from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full payment history without a spreadsheet." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for drama schools?", a: "Instructors log rehearsal attendance and performance assessments after each session. Administrators manage classes, membership payments and school-wide announcements from one dashboard. Parents and students see schedules, attendance and portfolios in the app." },
      { q: "Can I track audition results and performance history?", a: "Yes. Audition results and performance history are recorded per student, building an audition-ready portfolio that grows over time." },
      { q: "Can I assess students on specific performance skills?", a: "Yes. Scene work, monologue delivery, improvisation and stage confidence can each be assessed and tracked per student across the term." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. All Mighty Sync is available as a mobile app for instructors, parents and students, alongside a web dashboard for administrators." }
    ]
  },
  {
    slug: "music-school-management-software",
    discKey: "music",
    peoplePlural: "students",
    ctaButton: "Book a Music School Demo",
    title: "Music School Management Software | All Mighty Sync",
    metaDescription: "Club management software built for music schools - lesson attendance, grade and repertoire progression, parent communication and payments in one platform.",
    h1: "Music School Management Software",
    introLabel: "FOR MUSIC SCHOOLS",
    introBody: "All Mighty Sync is club management software built for music schools, whether teaching individual lessons, ensembles or choirs. It replaces the group chats, spreadsheets and paper attendance sheets most schools run on with one platform covering lesson attendance, grade and repertoire progression, parent communication and payments. Instructors track grade and level progression, repertoire completion, theory knowledge and performance recordings, and link sessions to specific pieces or programs. Administrators manage lessons, ensembles and membership payments from one dashboard. It's available as a mobile app for instructors, parents and students, alongside a web dashboard for administrators.",
    competencies: ["Grade progression", "Repertoire completion", "Theory knowledge", "Performance recording"],
    features: [
      { title: "Lesson attendance", body: "QR check-in for individual lessons, ensembles and choir rehearsals, with attendance history per student." },
      { title: "Grade & repertoire tracking", body: "Track grade and level progression, repertoire completion and theory knowledge, linked to specific pieces or programs." },
      { title: "Performance recordings", body: "Log performance recordings alongside progression data, building a record of each student's development." },
      { title: "Lesson & ensemble scheduling", body: "Organize individual lessons, ensembles and choirs, assign instructors, and manage schedules from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full payment history without a spreadsheet." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for music schools?", a: "Instructors log lesson attendance and progression after each session. Administrators manage lessons, ensembles, membership payments and school-wide announcements from one dashboard. Parents and students see schedules, attendance and progress in the app." },
      { q: "Can I track repertoire and grade progression?", a: "Yes. Grade and level progression, repertoire completion and theory knowledge are tracked per student and can be linked to specific pieces or programs." },
      { q: "Does it work for both individual lessons and ensembles?", a: "Yes. You can schedule and track attendance for individual lessons, ensembles and choirs separately, all from the same platform." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. All Mighty Sync is available as a mobile app for instructors, parents and students, alongside a web dashboard for administrators." }
    ]
  },
  {
    slug: "martial-arts-club-management-software",
    discKey: "martial",
    peoplePlural: "students",
    trackLabel: "Martial Arts",
    ctaButton: "Book a Martial Arts Club Demo",
    title: "Martial Arts Club Management Software | All Mighty Sync",
    metaDescription: "Club management software built for martial arts clubs and academies - attendance, belt progression, competition results, parent communication and payments in one platform.",
    h1: "Martial Arts Club Management Software",
    introLabel: "FOR MARTIAL ARTS CLUBS & ACADEMIES",
    introBody: "All Mighty Sync is club management software built for martial arts clubs, dojos and multi-discipline academies. It replaces the group chats, spreadsheets and paper attendance sheets most clubs run on with one platform covering training attendance, belt and grade progression, competition results and payments. Instructors monitor belt and grade progression, sparring evaluations, technique ratings per category, competition results and physical conditioning benchmarks. Administrators manage classes, groups and membership payments from one dashboard. It's available as a mobile app for instructors, parents and students, alongside a web dashboard for administrators.",
    competencies: ["Belt progression", "Sparring assessment", "Reflex test", "Forms/kata test"],
    features: [
      { title: "Training attendance", body: "QR check-in for classes, attendance history per student, and reports on who's missing sessions before a grading." },
      { title: "Belt & grade progression", body: "Monitor belt and grade progression, sparring evaluations and technique ratings per category, tracked over time." },
      { title: "Competition results", body: "Log competition results and physical conditioning benchmarks alongside grading history." },
      { title: "Class & group management", body: "Organize students into classes and groups, assign instructors, and manage schedules from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full payment history without a spreadsheet." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for martial arts clubs?", a: "Instructors log training attendance and gradings after each class. Administrators manage classes, membership payments and club-wide announcements from one dashboard. Parents and students see schedules, attendance and belt progression in the app." },
      { q: "Can I track belt progression and gradings?", a: "Yes. Belt and grade progression, sparring evaluations and technique ratings per category are tracked over time, alongside competition results and conditioning benchmarks." },
      { q: "Does it work for multi-discipline academies?", a: "Yes. Students and classes can be organized by discipline, group or level, with attendance and grading tracked separately for each." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. All Mighty Sync is available as a mobile app for instructors, parents and students, alongside a web dashboard for administrators." }
    ]
  },
  {
    slug: "language-school-management-software",
    discKey: "language",
    peoplePlural: "students",
    ctaButton: "Book a Language School Demo",
    title: "Language School Management Software | All Mighty Sync",
    metaDescription: "Club management software built for language schools - lesson attendance, level progression, parent communication and payments in one platform.",
    h1: "Language School Management Software",
    introLabel: "FOR LANGUAGE SCHOOLS",
    introBody: "All Mighty Sync is club management software built for language schools and tutoring centers. It replaces the group chats, spreadsheets and paper attendance sheets most schools run on with one platform covering lesson attendance, level progression, parent communication and payments. Instructors monitor speaking, writing, listening and reading levels per student, track textbook and module progress, and log verbal assessments and vocabulary benchmarks. Administrators manage classes, levels and membership payments from one dashboard. It's available as a mobile app for instructors, parents and students, alongside a web dashboard for administrators.",
    competencies: ["Speaking", "Writing", "Listening", "Reading levels", "Module completion", "Verbal assessments"],
    features: [
      { title: "Lesson attendance", body: "QR check-in for classes, attendance history per student, and reports on who's missing sessions." },
      { title: "Level & skill tracking", body: "Monitor speaking, writing, listening and reading levels per student, with progress tracked over the course." },
      { title: "Module & textbook progress", body: "Track textbook and module progress, and log verbal assessments and vocabulary benchmarks." },
      { title: "Class & level management", body: "Organize students into classes and levels, assign instructors, and manage schedules from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full payment history without a spreadsheet." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for language schools?", a: "Instructors log lesson attendance and level assessments after each class. Administrators manage classes, levels, membership payments and school-wide announcements from one dashboard. Parents and students see schedules, attendance and progress in the app." },
      { q: "Can I track student level across speaking, writing, listening and reading?", a: "Yes. Each skill is monitored per student, alongside textbook and module progress and vocabulary benchmarks." },
      { q: "Does it work for tutoring centers as well as language schools?", a: "Yes. Classes, groups and levels can be configured to match how your school or tutoring center actually runs." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. All Mighty Sync is available as a mobile app for instructors, parents and students, alongside a web dashboard for administrators." }
    ]
  },
  {
    slug: "art-school-management-software",
    discKey: "art",
    peoplePlural: "students",
    ctaButton: "Book an Art School Demo",
    title: "Art School Management Software | All Mighty Sync",
    metaDescription: "Club management software built for art schools and creative education programs - attendance, project tracking, exhibitions, parent communication and payments in one platform.",
    h1: "Art School Management Software",
    introLabel: "FOR ART SCHOOLS & CREATIVE PROGRAMS",
    introBody: "All Mighty Sync is club management software built for art schools, studios and creative education programs. It replaces the group chats, spreadsheets and paper attendance sheets most programs run on with one platform covering class attendance, creative project tracking, exhibitions and payments. Instructors log creative works by date and medium, track technique development and project completion, and record exhibition results and teacher critique notes. Administrators manage classes and membership payments from one dashboard. It's available as a mobile app for instructors, parents and students, alongside a web dashboard for administrators.",
    competencies: ["Creative works by medium", "Technique development", "Exhibition results", "Teacher critique"],
    features: [
      { title: "Class attendance", body: "QR check-in for classes, attendance history per student, and reports on who's missing sessions." },
      { title: "Creative project tracking", body: "Log creative works by date and medium, and track technique development and project completion." },
      { title: "Exhibitions & critique notes", body: "Record exhibition results and teacher critique notes alongside each student's body of work." },
      { title: "Class management", body: "Organize students into classes, assign instructors, and manage schedules from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full payment history without a spreadsheet." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for art schools?", a: "Instructors log class attendance and project progress after each session. Administrators manage classes, membership payments and school-wide announcements from one dashboard. Parents and students see schedules, attendance and portfolios in the app." },
      { q: "Can I track a student's creative work over time?", a: "Yes. Creative works are logged by date and medium, with technique development and project completion tracked alongside exhibition results and critique notes." },
      { q: "Can I record exhibition results?", a: "Yes. Exhibition results and teacher critique notes are recorded per student, building a record of their creative development." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. All Mighty Sync is available as a mobile app for instructors, parents and students, alongside a web dashboard for administrators." }
    ]
  },
  {
    slug: "coding-robotics-management-software",
    discKey: "coding",
    peoplePlural: "students",
    trackLabel: "Coding & Robotics",
    ctaButton: "Book a Robotics Program Demo",
    title: "Coding & Robotics Club Management Software | All Mighty Sync",
    metaDescription: "Club management software built for coding and robotics programs - session attendance, project tracking, mentorship notes, parent communication and payments in one platform.",
    h1: "Coding & Robotics Club Management Software",
    introLabel: "FOR CODING & ROBOTICS PROGRAMS",
    introBody: "All Mighty Sync is club management software built for coding schools, robotics clubs and STEM programs. It replaces the group chats, spreadsheets and paper attendance sheets most programs run on with one platform covering session attendance, project tracking, mentorship notes and payments. Instructors track project completions, skill levels per language or technology, challenge results, mentorship notes and portfolio entries. Administrators manage sessions, groups and membership payments from one dashboard. It's available as a mobile app for mentors, parents and students, alongside a web dashboard for administrators.",
    competencies: ["Project completions", "Skill levels by language/technology", "Challenge results"],
    features: [
      { title: "Session attendance", body: "QR check-in for sessions and workshops, attendance history per student, and reports on who's missing sessions." },
      { title: "Project & skill tracking", body: "Track project completions and skill levels per language or technology, with challenge results logged over time." },
      { title: "Mentorship notes & portfolios", body: "Log mentorship notes and build portfolio entries for each student's projects and progress." },
      { title: "Session & group management", body: "Organize students into groups, assign mentors, and manage session schedules from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full payment history without a spreadsheet." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for coding and robotics programs?", a: "Mentors log session attendance and project progress after each session. Administrators manage groups, membership payments and program-wide announcements from one dashboard. Parents and students see schedules, attendance and portfolios in the app." },
      { q: "Can I track project completions and skill levels?", a: "Yes. Project completions and skill levels per language or technology are tracked per student, alongside challenge results and mentorship notes." },
      { q: "Does it work for both coding and robotics programs?", a: "Yes. Sessions, groups and skill tracking can be configured to match coding, robotics or general STEM programs." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. All Mighty Sync is available as a mobile app for mentors, parents and students, alongside a web dashboard for administrators." }
    ]
  },
  {
    slug: "basketball-club-management-software",
    peoplePlural: "players",
    ctaButton: "Book a Basketball Club Demo",
    title: "Basketball Club Management Software | All Mighty Sync",
    metaDescription: "Club management software for basketball clubs and academies - attendance, scheduling, membership payments, parent communication and custom progress tracking in one platform.",
    h1: "Basketball Club Management Software",
    introLabel: "FOR BASKETBALL CLUBS & ACADEMIES",
    introBody: "All Mighty Sync is club management software built for basketball clubs and academies. It replaces the group chats, spreadsheets and paper attendance sheets most clubs run on with one platform covering training and game attendance, scheduling across teams and age groups, membership payments and parent communication. Every organization on All Mighty Sync defines its own evaluation categories, so coaches can track exactly what matters to their program - shooting percentage, defensive stats, conditioning benchmarks or anything else - instead of being forced into a generic template. It's available as a mobile app for coaches, parents and players, alongside a web dashboard for administrators.",
    competencies: ["Free throw %", "Vertical jump", "Lane agility", "Defensive slides"],
    features: [
      { title: "Training & game attendance", body: "QR check-in for practices and games, attendance history per player and per team, and reports on who's missing sessions." },
      { title: "Custom progress tracking", body: "Define your own evaluation categories - shooting, defense, conditioning or anything else your program tracks - and log results per player over the season." },
      { title: "Team & roster management", body: "Organize players into teams and age groups, assign coaches, and manage practice and game schedules from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full financial history without a spreadsheet." },
      { title: "Parent communication", body: "Push notifications and in-app updates on schedule changes, results and announcements, so parents aren't left following a group chat." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for basketball clubs?", a: "Coaches log attendance and track player progress using categories your program defines - not a generic template. Administrators manage teams, membership payments and club-wide announcements from one dashboard. Parents and players see schedules, attendance and progress in the app." },
      { q: "Can I track the specific stats that matter to my program?", a: "Yes. Evaluation categories are fully customizable per organization, so you define what gets tracked - shooting percentage, defensive stats, conditioning benchmarks or anything else - rather than being limited to a fixed template." },
      { q: "Can I manage multiple teams and age groups separately?", a: "Yes. Players are organized into teams and groups, each with their own schedule and attendance records, while administrators keep a club-wide view across all of them." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. Coaches, parents and players use All Mighty Sync as a mobile app on iOS and Android, while administrators can also manage the club from a web dashboard." }
    ]
  },
  {
    slug: "volleyball-club-management-software",
    peoplePlural: "players",
    ctaButton: "Book a Volleyball Club Demo",
    title: "Volleyball Club Management Software | All Mighty Sync",
    metaDescription: "Club management software for volleyball clubs and academies - attendance, scheduling, membership payments, parent communication and custom progress tracking in one platform.",
    h1: "Volleyball Club Management Software",
    introLabel: "FOR VOLLEYBALL CLUBS & ACADEMIES",
    introBody: "All Mighty Sync is club management software built for volleyball clubs and academies. It replaces the group chats, spreadsheets and paper attendance sheets most clubs run on with one platform covering training and match attendance, scheduling across teams and age groups, membership payments and parent communication. Every organization on All Mighty Sync defines its own evaluation categories, so coaches can track exactly what matters to their program - serving accuracy, blocking, rotations or anything else - instead of being forced into a generic template. It's available as a mobile app for coaches, parents and players, alongside a web dashboard for administrators.",
    features: [
      { title: "Training & match attendance", body: "QR check-in for practices and matches, attendance history per player and per team, and reports on who's missing sessions." },
      { title: "Custom progress tracking", body: "Define your own evaluation categories - serving, blocking, rotations or anything else your program tracks - and log results per player over the season." },
      { title: "Team & roster management", body: "Organize players into teams and age groups, assign coaches, and manage practice and match schedules from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full financial history without a spreadsheet." },
      { title: "Parent communication", body: "Push notifications and in-app updates on schedule changes, results and announcements, so parents aren't left following a group chat." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for volleyball clubs?", a: "Coaches log attendance and track player progress using categories your program defines - not a generic template. Administrators manage teams, membership payments and club-wide announcements from one dashboard. Parents and players see schedules, attendance and progress in the app." },
      { q: "Can I track the specific stats that matter to my program?", a: "Yes. Evaluation categories are fully customizable per organization, so you define what gets tracked - serving accuracy, blocking, rotations or anything else - rather than being limited to a fixed template." },
      { q: "Can I manage multiple teams and age groups separately?", a: "Yes. Players are organized into teams and groups, each with their own schedule and attendance records, while administrators keep a club-wide view across all of them." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. Coaches, parents and players use All Mighty Sync as a mobile app on iOS and Android, while administrators can also manage the club from a web dashboard." }
    ]
  },
  {
    slug: "tennis-academy-management-software",
    peoplePlural: "students",
    ctaButton: "Book a Tennis Academy Demo",
    title: "Tennis Academy Management Software | All Mighty Sync",
    metaDescription: "Club management software for tennis academies - attendance, lesson and clinic scheduling, membership payments, parent communication and custom progress tracking in one platform.",
    h1: "Tennis Academy Management Software",
    introLabel: "FOR TENNIS ACADEMIES",
    introBody: "All Mighty Sync is club management software built for tennis academies running both individual lessons and group clinics. It replaces the group chats, spreadsheets and paper attendance sheets most academies run on with one platform covering lesson and clinic attendance, scheduling, membership payments and parent communication. Every organization on All Mighty Sync defines its own evaluation categories, so coaches can track exactly what matters to their program - technique, match results, fitness benchmarks or anything else - instead of being forced into a generic template. It's available as a mobile app for coaches, parents and players, alongside a web dashboard for administrators.",
    features: [
      { title: "Lesson & clinic attendance", body: "QR check-in for individual lessons and group clinics, attendance history per student, and reports on who's missing sessions." },
      { title: "Custom progress tracking", body: "Define your own evaluation categories - technique, match results, fitness or anything else your program tracks - and log results per student over the season." },
      { title: "Lesson & clinic scheduling", body: "Organize individual lessons and group clinics, assign coaches, and manage schedules from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full financial history without a spreadsheet." },
      { title: "Parent communication", body: "Push notifications and in-app updates on schedule changes, results and announcements, so parents aren't left following a group chat." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for tennis academies?", a: "Coaches log attendance and track player progress using categories your program defines - not a generic template. Administrators manage lessons, clinics, membership payments and academy-wide announcements from one dashboard. Parents and players see schedules, attendance and progress in the app." },
      { q: "Does it handle both individual lessons and group clinics?", a: "Yes. You can schedule and track attendance for individual lessons and group clinics separately, all from the same platform." },
      { q: "Can I track the specific stats that matter to my program?", a: "Yes. Evaluation categories are fully customizable per organization, so you define what gets tracked - technique, match results, fitness benchmarks or anything else." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. Coaches, parents and players use All Mighty Sync as a mobile app on iOS and Android, while administrators can also manage the academy from a web dashboard." }
    ]
  },
  {
    slug: "swimming-club-management-software",
    peoplePlural: "swimmers",
    ctaButton: "Book a Swimming Club Demo",
    title: "Swimming Club Management Software | All Mighty Sync",
    metaDescription: "Club management software for swimming clubs and academies - attendance, scheduling, membership payments, parent communication and custom progress tracking in one platform.",
    h1: "Swimming Club Management Software",
    introLabel: "FOR SWIMMING CLUBS & ACADEMIES",
    introBody: "All Mighty Sync is club management software built for swimming clubs and academies. It replaces the group chats, spreadsheets and paper attendance sheets most clubs run on with one platform covering training and meet attendance, scheduling across squads and age groups, membership payments and parent communication. Every organization on All Mighty Sync defines its own evaluation categories, so coaches can track exactly what matters to their program - lap times, stroke technique, meet results or anything else - instead of being forced into a generic template. It's available as a mobile app for coaches, parents and swimmers, alongside a web dashboard for administrators.",
    features: [
      { title: "Training & meet attendance", body: "QR check-in for training sessions and meets, attendance history per swimmer and per squad, and reports on who's missing sessions." },
      { title: "Custom progress tracking", body: "Define your own evaluation categories - lap times, stroke technique, meet results or anything else your program tracks - and log results per swimmer over the season." },
      { title: "Squad & group management", body: "Organize swimmers into squads and age groups, assign coaches, and manage training and meet schedules from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full financial history without a spreadsheet." },
      { title: "Parent communication", body: "Push notifications and in-app updates on schedule changes, results and announcements, so parents aren't left following a group chat." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for swimming clubs?", a: "Coaches log attendance and track swimmer progress using categories your program defines - not a generic template. Administrators manage squads, membership payments and club-wide announcements from one dashboard. Parents and swimmers see schedules, attendance and progress in the app." },
      { q: "Can I track lap times and meet results?", a: "Yes. Evaluation categories are fully customizable per organization, so you define what gets tracked - lap times, stroke technique, meet results or anything else." },
      { q: "Can I manage multiple squads and age groups separately?", a: "Yes. Swimmers are organized into squads and groups, each with their own schedule and attendance records, while administrators keep a club-wide view across all of them." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. Coaches, parents and swimmers use All Mighty Sync as a mobile app on iOS and Android, while administrators can also manage the club from a web dashboard." }
    ]
  },
  {
    slug: "gymnastics-club-management-software",
    peoplePlural: "gymnasts",
    ctaButton: "Book a Gymnastics Club Demo",
    title: "Gymnastics Club Management Software | All Mighty Sync",
    metaDescription: "Club management software for gymnastics clubs and academies - attendance, scheduling, membership payments, parent communication and custom progress tracking in one platform.",
    h1: "Gymnastics Club Management Software",
    introLabel: "FOR GYMNASTICS CLUBS & ACADEMIES",
    introBody: "All Mighty Sync is club management software built for gymnastics clubs and academies. It replaces the group chats, spreadsheets and paper attendance sheets most clubs run on with one platform covering training and meet attendance, scheduling across levels and age groups, membership payments and parent communication. Every organization on All Mighty Sync defines its own evaluation categories, so coaches can track exactly what matters to their program - skill progressions, routine scores, meet results or anything else - instead of being forced into a generic template. It's available as a mobile app for coaches, parents and gymnasts, alongside a web dashboard for administrators.",
    features: [
      { title: "Training & meet attendance", body: "QR check-in for training sessions and meets, attendance history per gymnast and per level, and reports on who's missing sessions." },
      { title: "Custom progress tracking", body: "Define your own evaluation categories - skill progressions, routine scores, meet results or anything else your program tracks - and log results per gymnast over the season." },
      { title: "Level & group management", body: "Organize gymnasts into levels and age groups, assign coaches, and manage training and meet schedules from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full financial history without a spreadsheet." },
      { title: "Parent communication", body: "Push notifications and in-app updates on schedule changes, results and announcements, so parents aren't left following a group chat." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for gymnastics clubs?", a: "Coaches log attendance and track gymnast progress using categories your program defines - not a generic template. Administrators manage levels, membership payments and club-wide announcements from one dashboard. Parents and gymnasts see schedules, attendance and progress in the app." },
      { q: "Can I track skill progressions and routine scores?", a: "Yes. Evaluation categories are fully customizable per organization, so you define what gets tracked - skill progressions, routine scores, meet results or anything else." },
      { q: "Can I manage multiple levels and age groups separately?", a: "Yes. Gymnasts are organized into levels and groups, each with their own schedule and attendance records, while administrators keep a club-wide view across all of them." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. Coaches, parents and gymnasts use All Mighty Sync as a mobile app on iOS and Android, while administrators can also manage the club from a web dashboard." }
    ]
  },
  {
    slug: "tutoring-center-management-software",
    peoplePlural: "students",
    ctaButton: "Book a Tutoring Center Demo",
    title: "Tutoring Center Management Software | All Mighty Sync",
    metaDescription: "Club management software for tutoring centers - attendance, lesson scheduling, membership payments, parent communication and custom progress tracking in one platform.",
    h1: "Tutoring Center Management Software",
    introLabel: "FOR TUTORING CENTERS",
    introBody: "All Mighty Sync is club management software built for tutoring centers running individual and small-group sessions across subjects. It replaces the group chats, spreadsheets and paper attendance sheets most centers run on with one platform covering session attendance, scheduling, membership payments and parent communication. Every organization on All Mighty Sync defines its own evaluation categories, so tutors can track exactly what matters to their program - topic mastery, test scores, homework completion or anything else - instead of being forced into a generic template. It's available as a mobile app for tutors, parents and students, alongside a web dashboard for administrators.",
    features: [
      { title: "Session attendance", body: "QR check-in for individual and group sessions, attendance history per student, and reports on who's missing sessions." },
      { title: "Custom progress tracking", body: "Define your own evaluation categories - topic mastery, test scores, homework completion or anything else your center tracks - and log results per student over time." },
      { title: "Subject & session scheduling", body: "Organize sessions by subject and student group, assign tutors, and manage schedules from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full financial history without a spreadsheet." },
      { title: "Parent communication", body: "Push notifications and in-app updates on schedule changes, progress and announcements, so parents aren't left following a group chat." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for tutoring centers?", a: "Tutors log session attendance and track student progress using categories your center defines - not a generic template. Administrators manage sessions, membership payments and center-wide announcements from one dashboard. Parents and students see schedules, attendance and progress in the app." },
      { q: "Can I track test scores and topic mastery?", a: "Yes. Evaluation categories are fully customizable per organization, so you define what gets tracked - topic mastery, test scores, homework completion or anything else." },
      { q: "Does it work for both individual and group sessions?", a: "Yes. You can schedule and track attendance for individual and small-group sessions separately, all from the same platform." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. Tutors, parents and students use All Mighty Sync as a mobile app on iOS and Android, while administrators can also manage the center from a web dashboard." }
    ]
  },
  {
    slug: "after-school-activity-management-software",
    peoplePlural: "students",
    ctaButton: "Book an After-School Program Demo",
    title: "After-School Activity Management Software | All Mighty Sync",
    metaDescription: "Club management software for after-school activity organizations running multiple programs - attendance, scheduling, membership payments and parent communication in one platform.",
    h1: "After-School Activity Management Software",
    introLabel: "FOR AFTER-SCHOOL ACTIVITY ORGANIZATIONS",
    introBody: "All Mighty Sync is club management software built for organizations running multiple after-school activities - sports, arts and academic programs - under one roof. It replaces the group chats, spreadsheets and paper attendance sheets most organizations run on with one platform covering attendance across every program, scheduling, membership payments and parent communication. Because the platform adapts to how your organization is actually structured rather than forcing a single-activity template, administrators get one dashboard across every program instead of juggling separate systems for each one. It's available as a mobile app for staff, parents and students, alongside a web dashboard for administrators.",
    features: [
      { title: "Attendance across every program", body: "QR check-in for any activity - sports, arts or academic - with attendance history per student and per program, and reports on who's missing sessions." },
      { title: "One dashboard, every program", body: "Manage sports, arts and academic programs from a single admin view instead of separate systems for each one." },
      { title: "Program & group scheduling", body: "Organize students into program groups, assign staff, and manage schedules across every activity from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full financial history without a spreadsheet." },
      { title: "Parent communication", body: "Push notifications and in-app updates on schedule changes and announcements across every program a child is enrolled in, so parents aren't left following a group chat." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for after-school organizations?", a: "Staff log attendance for each program a student attends. Administrators manage every program - sports, arts, academic - from one dashboard instead of separate systems. Parents see schedules, attendance and announcements for all their children's activities in one app." },
      { q: "Can it handle multiple different activity types at once?", a: "Yes. The platform adapts to how your organization is structured, so sports, arts and academic programs can all run through the same system with their own schedules and groups." },
      { q: "Can parents see all their child's activities in one place?", a: "Yes. If a child is enrolled in more than one program, parents see attendance, schedules and updates for all of them in a single app." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. Staff, parents and students use All Mighty Sync as a mobile app on iOS and Android, while administrators can also manage the organization from a web dashboard." }
    ]
  },
  {
    slug: "childrens-activity-center-management-software",
    peoplePlural: "children",
    ctaButton: "Book a Children's Activity Center Demo",
    title: "Children's Activity Center Management Software | All Mighty Sync",
    metaDescription: "Club management software for children's activity centers running multiple programs - attendance, scheduling, membership payments and parent communication in one platform.",
    h1: "Children's Activity Center Management Software",
    introLabel: "FOR CHILDREN'S ACTIVITY CENTERS",
    introBody: "All Mighty Sync is club management software built for activity centers running multiple children's programs under one roof. It replaces the group chats, spreadsheets and paper attendance sheets most centers run on with one platform covering check-in and attendance across every program, scheduling, membership payments and parent communication. QR check-in gives staff and parents a clear, timestamped record of when a child arrived and left each session, and because the platform adapts to how your center is actually structured, administrators get one dashboard across every program instead of juggling separate systems for each one. It's available as a mobile app for staff, parents and students, alongside a web dashboard for administrators.",
    features: [
      { title: "QR check-in across every program", body: "A clear, timestamped record of attendance for any program a child attends, with attendance history per child and reports on who's missing sessions." },
      { title: "One dashboard, every program", body: "Manage every program your center runs from a single admin view instead of separate systems for each one." },
      { title: "Program & group scheduling", body: "Organize children into program groups, assign staff, and manage schedules across every program from one place." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full financial history without a spreadsheet." },
      { title: "Parent communication", body: "Push notifications and in-app updates on schedule changes and announcements across every program a child is enrolled in, so parents aren't left following a group chat." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for children's activity centers?", a: "Staff check children in and out with QR codes for each program. Administrators manage every program from one dashboard instead of separate systems. Parents see schedules, attendance and announcements for all their children's programs in one app." },
      { q: "Can parents see when their child checked in and out?", a: "Yes. QR check-in creates a timestamped attendance record for each session, visible to parents and administrators." },
      { q: "Can it handle multiple different programs at once?", a: "Yes. The platform adapts to how your center is structured, so every program can run through the same system with its own schedule and group." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. Staff, parents and students use All Mighty Sync as a mobile app on iOS and Android, while administrators can also manage the center from a web dashboard." }
    ]
  },
  {
    slug: "multi-sport-academy-management-software",
    peoplePlural: "athletes",
    ctaButton: "Book a Multi-Sport Academy Demo",
    title: "Multi-Sport Academy Management Software | All Mighty Sync",
    metaDescription: "Club management software for multi-sport academies - manage every discipline, team and age group from one dashboard, with attendance, payments and parent communication built in.",
    h1: "Multi-Sport Academy Management Software",
    introLabel: "FOR MULTI-SPORT ACADEMIES",
    introBody: "All Mighty Sync is club management software built for academies running multiple sports under one organization. Every organization on All Mighty Sync defines its own disciplines, groups and evaluation categories - your platform adapts to how your academy is actually structured, instead of forcing every sport into the same generic template. Administrators get one dashboard across every discipline, team and age group, covering attendance, scheduling, membership payments and parent communication, rather than juggling a separate system per sport. It's available as a mobile app for coaches, parents and athletes, alongside a web dashboard for administrators.",
    features: [
      { title: "One dashboard, every discipline", body: "Manage every sport your academy runs - each with its own groups, schedules and evaluation categories - from a single admin view." },
      { title: "Attendance across every sport", body: "QR check-in for training and events in any discipline, with attendance history per athlete, per team and per sport." },
      { title: "Custom progress tracking per discipline", body: "Define separate evaluation categories for each sport, so a football team and a swim squad can each be tracked in the terms that make sense for them." },
      { title: "Membership payments", body: "Monthly membership fees, one-time charges, proof-upload workflow and one-tap approval - a full financial history without a spreadsheet, across every program." },
      { title: "Parent communication", body: "Push notifications and in-app updates across every sport a child is enrolled in, so parents aren't left following a separate group chat per team." }
    ],
    faq: [
      { q: "How does All Mighty Sync work for multi-sport academies?", a: "Coaches log attendance and track progress per discipline, using categories defined for that sport. Administrators manage every team, every sport and membership payments from one dashboard. Parents see schedules, attendance and progress across all their children's sports in one app." },
      { q: "Can each sport have its own tracking categories?", a: "Yes. Evaluation categories are defined per discipline, so a football program and a gymnastics program can each track what's actually relevant to them, in the same platform." },
      { q: "Can parents with children in different sports see everything in one place?", a: "Yes. If a family has children across multiple sports at your academy, parents see attendance, schedules and updates for all of them in a single app." },
      { q: "How does membership payment tracking work?", a: "Administrators set up monthly membership fees or one-time charges, review payment proof uploads, and approve or reject payments with one tap - with a full financial history and dashboard, across every program." },
      { q: "Is All Mighty Sync a mobile app?", a: "Yes. Coaches, parents and athletes use All Mighty Sync as a mobile app on iOS and Android, while administrators can also manage the academy from a web dashboard." }
    ]
  }
];
