---
title: 'Can AI Do Math? I Gave It the Same Paint Order Twice'
description: 'Can AI do math you would spend money on? I ran one paint order two ways and got 12 gallons and 13. Here is what the AI left out, and how to catch it.'
seoTitle: 'Can AI Do Math? One Paint Order, Two Answers'
seoDescription: 'Can AI do math you can trust with an order? One paint job came back as 12 gallons, then 13. See what the AI left out, and how a second check caught it.'
pubDate: 2026-12-31
youtubeId: 'SUSpYnDJoiY'
videoUploadDate: 2026-12-08
keyword: 'can ai do math'
draft: false
---

*This is the 15:49 video behind the post: my first EdubaWare experiment. Two desks work out the same paint order in different ways, and a third desk compares them.*

Can AI do math? It can give you a number. The trouble is what it leaves out. In my test, the AI worked out a paint order by itself and said 12 gallons. A script with the crew's rules said 13. **When a number costs you money, write down the rules and let a script do the math.**

[EdubaWare](/edubaware/) is a website where your team and the AI work in the same chat, on the same files. EdubaWare was created by Jake Van Clief, David McDermott and Matthew Creamer.

## The test: one house, two ways

The job was how much paint to buy for a made-up house: four rooms, two coats. Both ways read the same job note.

- **Way 1, just ask.** The AI works out the gallons itself.
- **Way 2, follow the folder.** A spec sheet holds the rules, and a script does the math.

Each way ran on its own workbench. A workbench is like a desk with its own copy of the files.

## The two answers

| Colour | Way 1, just ask | Way 2, follow the folder |
|---|---|---|
| Harbour Grey | Five gallons | Six gallons |
| Ceiling White | Three gallons | Three gallons |
| Sage Mist | Four gallons | Four gallons |
| Total | **12 gallons** | **13 gallons** |

Two colours matched. One was a gallon short.

## Why they didn't match

The spec sheet says to add 10% for waste before rounding up. Way 1 didn't have that rule in its list of assumptions. It also took a door as 20 square feet, where the spec sheet says 21.

The AI called the missing waste the likely cause. It also said it hadn't recalculated the grey by hand.

Way 1 did list what it assumed. That list is where the gap showed up. Whenever AI gives you a number, ask what it assumed.

## Asking again isn't a check

The usual fix is to ask the same chat again and hope it agrees. A second answer from the same chat isn't a check.

So I used a third workbench called Compare. It read both answers, saved a copy of each, and put them side by side. It also made an Excel file, with formulas in the difference column and the total row.

![The Compare workbench in EdubaWare: a table with 12 gallons for Way 1 and 13 for Way 2, and the words Do they match? No](/blog/can-ai-do-math/compare-two-answers.png)

## How to set up the same check

1. Make a workspace, and under Workbenches pick **Each run makes something new**.
2. Turn **Shared workbenches** on. This lets the AI in one workbench read another. It works when everyone in the chat is also in one of the other workbench's chats.
3. Make three workbenches: Way 1, Way 2 and Compare.
4. Run the job once in each of the first two.
5. In Compare, ask the AI to read both answers, line them up, and say why they differ.

Word and Excel files didn't show in the viewer when I recorded this. I had to download them to open them.

## No script? Start with the rules

This paint order was easy math. On a harder job, it matters even more that a script does it.

You can start smaller. Take one number you order by, like paint, lumber or concrete. Write down every rule you use to get there, waste included. Then check the AI's assumptions against your list.

What number in your business would you want checked two ways?

## Go further

Build your own workspaces with me in [AI the vL Way](/edubaware/), my school on EdubaWare. You'll also find me in [Clief Notes](https://www.skool.com/cliefnotes), a free AI community on Skool.

AI can also be sure of itself because it read the wrong file. That's [why AI makes things up](/blog/why-does-ai-make-things-up/). New to workbenches? Start with [workspace, workbench or chat](/blog/ai-workspace-workbench-chat/).

*EdubaWare is in alpha, so your screen may look a little different from mine.*
