---
title: 'How to Load a Skill Into an AI Workspace: 1 Zip, Not a Folder'
description: 'How to load a skill into an AI workspace: send the skill as one zip file, not a folder. A plain upload lost its subfolders. The zip built a slide deck.'
seoTitle: 'Load a Skill Into an AI Workspace: 1 Zip, Not a Folder'
seoDescription: 'How to load a skill into an AI workspace in four steps. A plain folder upload lost the subfolders and the AI would not run it. One zip file fixed it.'
pubDate: 2026-12-09
youtubeId: 'YXtVFx5u8Sg'
videoUploadDate: 2026-12-09
keyword: 'load a skill into an ai workspace'
draft: false
---

*This is the 11:48 video behind the post: EdubaWare Quick Lesson 01, cut from my own screen recordings. You watch the skill fail, then work, then build a slide deck.*

To load a skill into an AI workspace, send the whole skill as one zip file, attach it in the workspace chat, and ask the AI to save it. Don't upload the folder. When I uploaded the folder, the AI got the loose files and lost the subfolders, and it would not run the skill.

Here's what happened, and the four steps that worked.

## What a skill is

A skill is a folder of instructions and tools for one kind of job. The AI reads the instructions, then uses the tools inside the folder to do the job the same way every time.

Anthropic, the company that makes Claude, describes skills the same way: folders of instructions, scripts and resources that the AI loads when the job needs them ([Anthropic, Agent Skills](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview)).

The skill in this video is Jake Van Clief's lecture deck skill. It makes slide decks. Jake made it, and I use it for every deck I build now.

My workspace is in [EdubaWare](/edubaware/), a website for sharing folders with AI. A workspace is one shared folder with its own AI chat. EdubaWare was created by Jake Van Clief, David McDermott and Matthew Creamer.

## Why the folder upload failed

Uploading the folder looks like the fix. It isn't.

My first upload kept the loose files at the top of the skill and dropped the folders inside it. The tools the skill needs live in those folders. So the AI stopped and said so.

![The AI's reply after the folder upload: "I can't run it yet. The deck tools are still missing the deckkit package"](/blog/load-a-skill-into-an-ai-workspace/plain-upload-failed.png)

That's a good AI, by the way. It told me what was missing instead of guessing. ([1:01 in the video](https://www.youtube.com/watch?v=YXtVFx5u8Sg&t=61s))

## How to load a skill into an AI workspace: the four steps

### Step 1: Zip the skill into one file

A zip packs a folder and everything inside it into one file. Every subfolder stays where it belongs. On Windows, Microsoft shows how to make one in its own help ([Microsoft, zip and unzip files](https://support.microsoft.com/en-us/windows/zip-and-unzip-files-f6dde0a7-0fec-8294-e1d3-703ed85e7ebc)).

I made mine before I recorded. It's called lecture-deck-for-workspace.zip. ([Step 1](https://www.youtube.com/watch?v=YXtVFx5u8Sg&t=422s))

### Step 2: Attach the zip in your workspace chat

In the chat, click to add an attachment and pick the zip. It sits in the message, ready to send. ([Step 2](https://www.youtube.com/watch?v=YXtVFx5u8Sg&t=428s))

### Step 3: Ask it to save the skill, then make the deck

My ask was short: save it where appropriate, then prepare a slide deck output. The AI followed the skill, fixed three colour-check failures it found in the deck, and saved it in the outputs folder as summit-coat-deck.html. ([Step 3](https://www.youtube.com/watch?v=YXtVFx5u8Sg&t=445s))

While it works, the workspace's own notes tell it where to look. CLAUDE.md sends it to AGENTS.md, and the start-here folder sits at the top. That's the same idea as [putting the right file first](/blog/why-does-ai-make-things-up/).

### Step 4: Open the deck and download it to send

The deck came back as one file. I opened it right there, then downloaded it to send to whoever I want. ([Step 4](https://www.youtube.com/watch?v=YXtVFx5u8Sg&t=556s))

![The deck the skill built: "Way 1 said 12 gallons and Way 2 said 13, and the whole gap is in Harbour Grey"](/blog/load-a-skill-into-an-ai-workspace/deck-it-built.png)

## What the deck showed

The deck is about my paint experiment from the last video. Summit Coat Painting is a made-up company, and the job is how much paint to buy for one house.

- Way 1 just asked the AI. It said 12 gallons.
- Way 2 followed the folder, with a spec sheet and a script doing the math. It said 13.
- The whole gap is in one colour, Harbour Grey. Way 1 left out the 10% waste allowance.

Every number on those slides came from the compare file. The skill made the slides. It didn't do the math. ([The result, 0:49](https://www.youtube.com/watch?v=YXtVFx5u8Sg&t=49s))

## Bonus: two people in one chat, and who signs off

In the same workspace, another person and I work in one chat. I told the AI that only I can sign off on colour changes.

So when the other person asked for new colours, the AI showed a preview in the chat and waited. I said approved, and it applied the change. Every version stays in the history folder, so nothing is lost. ([2:38 in the video](https://www.youtube.com/watch?v=YXtVFx5u8Sg&t=158s))

We run real jobs the same way. Here's [our construction contracts room](/blog/ai-for-construction-contracts/), with two people and the AI in one copy.

## Your move today

Pick one skill you'd want your AI to use every week. Zip it into one file. Attach it in your workspace chat and ask the AI to save it, then use it once on a real job.

If you're new to folders like this, [start here](/start-here/). The method behind it is ICM, Interpretable Context Methodology, by Jake Van Clief and David McDermott ([arXiv](https://arxiv.org/abs/2603.16021)).

Want help with this? See the [two ways to start](#start) below.

I'm in Your Corner. Now, Go Own It.
