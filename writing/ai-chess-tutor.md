For months, I wanted to build a chess tutor that could tell me why a move was good. Stockfish will happily show you the best move. It won’t tell you what you were supposed to notice.

So I put the two together. Stockfish picked the top moves in a position and a language model explained them. It worked, in the sense that every move came with an explanation. It just wasn’t a very good teacher. A strong move is often part of a longer plan, and the model was explaining each one as if it stood alone.

## Then I beat a language model at Connect Four

Around the same time, I built a small Connect Four game where you play against a language model. I could beat it easily.

Connect Four is a solved game, so there’s always a best move to find. The model wasn’t searching for it. It was predicting what a good answer would sound like. That made me look at my chess tutor differently. If the model couldn’t work out a plan, why was I asking it to explain one?

## Give it a question with an answer

I switched to puzzles that end in checkmate, from one move to five. Now there was a clear finish line. You try the position, find the mate and then read why it works.

I also stopped asking the model to read the board. Code looks up which piece is moving, where it’s going and whether it’s checkmate. **The model only has to explain a move that’s already been checked.** When a move ends the game, it gets a separate set of instructions to talk about the mate and nothing else.

## What carried over

I set out to build a tutor that understood chess. What I ended up with could describe chess well, as long as something else did the thinking first.

Habits still works that way. The biggest difference is where the puzzles come from. In 2025, I pulled them from a public collection. Now they come from my own mistakes.

## How it’s built

- **Engine:** Stockfish stays running between requests and returns its top three moves at depth 5. chess.js checks each one for checkmate.
- **Explanations:** GPT-4o mini gets the position, the piece and its start and end squares. Explanations are cached for a week.
- **Puzzles:** Mates in one to five from the Lichess puzzle database, stored in Postgres through Prisma.
- **Backend:** Express and TypeScript, deployed on Render.
- **Frontend:** React with Vite, Tailwind CSS and shadcn/ui.
