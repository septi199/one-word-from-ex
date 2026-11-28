# Notes

## The entry

> Lesson

6 characters, exactly one word, no trailing newline in `/output/entry.txt`.

## Why this word

"Lesson" is painfully honest — it is what the relationship actually was, not a
romance and not an insult, just something survived and filed away. An ex
calling you a lesson means you were the mistake they learned from, which
stings precisely because it is true and because it reduces a whole shared
history to a single piece of homework. It lands instantly and needs no
explanation: everyone has been somebody's lesson, or had one.

## How it runs

`main.ts` is deterministic and self-contained: it writes the exact entry bytes
to `/output/entry.txt` (creating `/output` if needed) and prints nothing. No
network, no environment reads, no dependencies.
