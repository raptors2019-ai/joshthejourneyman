A kid tells you 8 + 5 is 12. They’re one away. Did they miscount, or did they make ten and lose track of what was left over?

A good tutor knows those are two different problems. I wanted to see how much of that I could build into software, so I made a math tutor for kids who are learning to add.

## What does a wrong answer tell you?

My first idea was to show the kid they’d missed one and let AI explain why. But “wrong” doesn’t give a model much to work with.

So before the AI gets involved, the tutor looks for a pattern. Someone who says 3 + 4 is 6 may have doubled the three and forgotten the extra one. Someone who says 7 + 3 is 7 may have only counted the first number.

**Each kind of mistake gets a name, and the AI gets that name along with the question and the answer.** Then it has one small job. Write a short, encouraging tip that points toward a strategy without giving the whole thing away.

## Are they ready to move on?

Every session is ten questions. Get nine right and the next lesson opens. Miss more than one and the tutor looks for the mistake that came up most, suggests a short lesson on it and offers another try.

I kept that rule strict on purpose. The first lesson is about making ten, and the lessons after it lean on that idea. If a kid could skip ahead, the gap would go with them.

## Where the AI stops

I expected to need a clever algorithm to make the lessons feel personal. Most of it came down to plain rules. They decide what kind of mistake it was, which lesson might help and whether it’s time to move on.

The AI does the part rules aren’t good at, which is explaining the mistake to a kid in a way that doesn’t feel like a red X. If the model can’t be reached, the tutor falls back on a tip that’s already written for that mistake. The lesson carries on.

## What I’d want to find out next

I can show you the tutor spotting a mistake and suggesting a lesson for it. I can’t tell you yet whether kids learn any faster. Is nine out of ten the right bar, or just the one I picked? I’d want to try a few and watch where kids get stuck.

I went into this thinking about what AI could explain. I came away thinking more about what it needs to know first.

## How it’s built

- **App:** Next.js, React, TypeScript and Tailwind CSS, with Clerk for sign-in.
- **Data:** Supabase Postgres through Prisma. It stores each session, every answer and the score for each lesson.
- **Lessons:** Making ten, doubles and near-doubles, then choosing a strategy. Each has a bank of 12 to 15 questions and two short follow-up lessons.
- **Mistakes:** A set of rules compares the answer with the question and tags the likely cause, such as `complement_miss` or `near_double_wrong_base`.
- **Tips:** The tag, question and answer go to OpenAI’s GPT-3.5 Turbo. Tips are cached, so the same mistake on the same question doesn’t need a second call.
- **Tests:** Jest covers the mistake rules, the tips and the quiz.
