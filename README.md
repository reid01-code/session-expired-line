# session-expired-line

The session-expired message that says the quiet part out loud: log in again, re-enter the code, and pretend the last 20 minutes of typing were just a warm-up. Running the program checks the line against the entry rules, writes it to `entry.txt` in the output directory, verifies the file by reading it back, and prints the line to stdout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
