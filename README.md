# OpenClaw skills builder by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/openclaw-skills-builder/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Turn a repeatable task into an OpenClaw skill draft. Change the name and instructions, then copy the Markdown for review.

![OpenClaw skills builder showing the sample skill.md preview](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20openclaw-skills-builder) and mention `openclaw-skills-builder`.

## Try the example

The example skill extracts decisions and missing dates from a brief. Type `weekly-review` in the name field and check the suggested path. A name with spaces blocks copying until the slug is corrected.

The builder quotes the name and description in YAML frontmatter. Its name rules are local conventions. It only creates text and never installs a skill.

This independent example uses fictional data and runs entirely in your browser. It has no affiliation with OpenClaw and never reads a real workspace. See the [OpenClaw documentation](https://docs.openclaw.ai/tools/skills) for the full behavior.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/openclaw-skills-builder/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("notes", "Summarize notes", "Read the draft.").path); // "skills/notes/SKILL.md"
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
