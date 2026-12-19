# FloxaAI free creator integrations

Estimate video frame counts, narration word budgets, video sizes, aspect ratios and generation credit budgets. These are planning utilities. They do not generate paid content or access FloxaAI accounts. No API keys are required.

[Try the live embed example](https://ap910143.github.io/FloxaAI-Creator-Integrations/) · [All FloxaAI integrations](https://floxaai.com/integrations/?source=integration) · [Free creator tools](https://floxaai.com/free-tools/?source=integration)

## WordPress and website builders

Download the WordPress plugin ZIP from the [release page](https://github.com/Ap910143/FloxaAI-Creator-Integrations/releases), or package the `wordpress/floxaai-creator-tools` folder as a ZIP. Install via Plugins → Add New → Upload Plugin in a WordPress installation that permits custom plugins. Activate it, then put this shortcode on a page:

```
[floxaai_creator_tool tool="narration-word-budget"]
```

Supported slugs: `narration-word-budget`, `video-frame-calculator`, `video-file-size-calculator`, `aspect-ratio-calculator`, `creator-budget-calculator`.

Optional `ref="YOUR_AFFILIATE_CODE"` adds a valid referral code and disclosure. Only use a code you are authorised to promote.

For Wix, Webflow, Google Sites, Squarespace or another website that allows external HTML embeds, use the hosted URL (some platforms require an eligible plan):

```html
<iframe title="Narration word budget" src="https://floxaai.com/free-tools/narration-word-budget/?embed=1&source=integration" loading="lazy" style="width:100%;height:560px;border:0"></iframe>
```

Or, where custom scripts are supported, use the widget loader:

```html
<div data-floxa-tool="narration-word-budget"></div>
<script defer src="https://floxaai.com/creator-widget.js"></script>
```

Add `data-floxa-ref="YOUR_AFFILIATE_CODE"` for disclosure and attribution. The iframe contains the existing free calculator, and the loader does not access the host page's private information.

## Browser helper

The Chromium-compatible Manifest V3 extension runs five calculations locally. Download its ZIP from Releases, unzip, then use Chrome or Edge's developer-mode Load unpacked option and select the extracted extension folder. It requests no browser permissions or host access, stores no input or identity and opens matching FloxaAI tools only when clicked. This is independent distribution, not a Chrome or Edge store listing.

## Automation

Use the included [n8n workflow](automation/n8n-narration-budget.json) as an importable, inactive workflow. It contains a manual trigger and read-only HTTP Request. Set the desired minutes and words per minute and run on your existing instance. Equivalent server-side requests can be configured in Make, Zapier, Activepieces or Pipedream if their HTTP features are available under your own plan.

```sh
curl 'https://api.floxaai.com/api/integrations/calculate/narration-word-budget?minutes=3&wpm=130'
```

The response returns 390 estimated words and a URL to the associated free tool. The [calculator catalogue](https://api.floxaai.com/api/integrations/catalog) documents inputs for the five operations. Optional `ref` is validated before it is added to the returned link. Requests are bounded and rate-limited; no credentials, customer data or AI generation are involved.

## AI assistant integration

Published in the [official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=floxaai-creator-calculators) as `io.github.Ap910143/floxaai-creator-calculators`, version 1.0.0. The registry returned an active record on 19 December 2026. The [release workflow](https://github.com/Ap910143/FloxaAI-Creator-Integrations/actions/runs/50536788850) verified the endpoint and published the packages and listing.

For an assistant or editor supporting custom Streamable HTTP MCP servers, use this remote endpoint:

```
https://api.floxaai.com/api/integrations/mcp
```

The server exposes five read-only calculations. No account access or generation is offered. The assistant receives a link to the matching free public calculator. Client plans and configuration requirements vary. This is not a native ChatGPT, Claude or other assistant app-store listing.

## Testing and security

Run `node --test tests/calculators.test.mjs` and `php tests/wordpress.php`. The integration contains no private FloxaAI source, private credentials, customer content or paid-generation access. Public browser embedding is limited to individual free tools. See [FloxaAI privacy](https://floxaai.com/privacy) and [terms](https://floxaai.com/terms).
