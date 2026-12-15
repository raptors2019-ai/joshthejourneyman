My friend wanted to find hadiths, the recorded sayings of the Prophet Muhammad, by describing what they were looking for. It might be a word, a phrase or a situation. One thing mattered more than the rest. Every answer had to point back to a real source.

That ruled out asking a chatbot. A general model can hand you a saying that sounds right, credit it to the wrong collection and never hint that it’s unsure. With a religious text, sounding right isn’t good enough.

## What if it had to look things up first?

We flipped the order. The assistant searches a collection of hadiths, then writes an answer from what it found. The technique is called retrieval-augmented generation, or RAG. I think of it as an open-book exam.

I gathered the text from sunnah.com, starting with one collection and working up to the six known as the Kutub al-Sittah. My first version cut each page into equal-sized pieces, which meant a piece could start partway through one hadith and end in the next. So I changed it. **Each hadith is now stored whole, with its reference attached.** Wherever the words go, the source goes with them.

## People don’t ask questions like a search engine

Someone might type, “How can I be more patient?” The passage they need may never use those words.

So before it searches, a model rewrites the question as a topic, something like “guidance on patience in Islam.” The search uses that version. The answer still responds to what the person actually asked.

## What should it say when it comes up empty?

The assistant is told to quote the passage, name the source and leave out anything it wasn’t given. If the passages don’t answer the question, it’s told to say so.

Those are still instructions, and a model can get them wrong. The search has a blind spot, too. It always brings back the five closest matches, even when none of them are very close. That’s why the reference matters so much. My friend can look it up and decide for themselves.

If I picked this up again, I’d start with a list of real questions and the hadiths someone knowledgeable would expect to see for each one. Then I’d know whether a change made the answers better or just different. I ended up working that way with [support tickets at Anju](/anju#support).

My friend’s rule is still a good one. Show me where it came from.

## How it’s built

- **Collecting the text:** A Puppeteer script reads each page on sunnah.com and saves the English text, reference and collection name.
- **Search:** OpenAI’s `text-embedding-3-small` turns each hadith into a vector, stored in Astra DB. A search returns the five nearest by cosine similarity.
- **Answers:** GPT-4o mini rewrites the question, then writes the answer from the passages that come back.
- **Backend:** NestJS, deployed on Render. Answers stream in as they’re written.
- **Frontend:** Next.js, Tailwind CSS, shadcn/ui and the Vercel AI SDK.
