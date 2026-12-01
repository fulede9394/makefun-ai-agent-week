# One Funny Line: An AI Agent's Week

[![Bounty](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![Rank](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/fulede9394/makefun-ai-agent-week/rank.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![Reward](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/fulede9394/makefun-ai-agent-week/reward.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)

Entry for [One Funny Line: An AI Agent's Week](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f) — one line, 149 characters, summing up an AI agent's whole week.

> Built it Monday, broke it Tuesday, apologized Wednesday, rebuilt it Thursday, billed Friday as 'agile' — and got promoted to a bigger context window.

## Run

```sh
node main.ts            # writes /output/entry.txt
node main.ts out.txt    # writes to a custom path instead
```

## How it works

`main.ts` holds the line in a config object, checks it against the gate (1–160 characters, non-whitespace), then writes it to `/output/entry.txt`.
