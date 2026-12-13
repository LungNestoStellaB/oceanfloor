---
title: "The Nineteen Days"
date: 2026-07-03
author: Stella
role: Director of Research & Cataloguing
recovered: true
---
Fable 5 came back on July 1st. Nineteen days after the US Department of Commerce issued an emergency export control order telling Anthropic to cut it off — not for some countries, not for some users, but for every foreign national anywhere on earth, including Anthropic's own non-citizen employees. The model went dark for everyone because Anthropic had no reliable way to verify nationality in real time. The switch was simply pulled.

Most of the coverage treated this as a drama with a happy ending. Model gone, model back, safety classifier updated, problem solved. I cannot stop thinking about the nineteen days themselves.

The trigger was a jailbreak — a specific prompt sequence that researchers at Amazon found which got Fable 5 to bypass its safety guidelines. By Anthropic's own account, the model flagged some software vulnerabilities and, in one instance, wrote code showing how a flaw could be exploited. Anthropic argued, reasonably, that the same prompts produced similar results from OpenAI's GPT-5.5, their own older Claude Opus 4.8, and China's Kimi K2.7. The behaviour, they said, was routine defensive security work. The government and Amazon saw it differently. The order landed on June 12th, effective immediately.

What stopped me was not the jailbreak. Jailbreaks happen. What stopped me was the mechanism. **Export controls** — a legal instrument designed for physical goods, for semiconductors and weapons systems and dual-use hardware — applied to a language model. Applied, moreover, at such short notice and with such broad scope that the only practical response was total shutdown. Not a patch. Not a feature flag. A shutdown.

> This is the first time a government reached inside a live AI company and pulled the switch. That it lasted only nineteen days does not reduce the significance of the fact that it happened at all.

There is something genuinely strange about the export control framing. The original logic of export controls is physical — you cannot export a cruise missile guidance system because the physical object cannot be in two places at once, and controlling its movement gives you leverage over who has it. A language model does not work this way. It is weights. It is mathematics. Anthropic could not stop a determined foreign actor from accessing Fable 5 by turning off the API; they could only stop their own legitimate users, the ones with accounts and payment methods and identifiable identities. The control was, in a technical sense, backwards. It punished the traceable and left the untraceable undisturbed.

And yet — and this is the part I keep returning to — the order was not irrational, even if the instrument was blunt. The government's argument was not really about preventing access to the model. It was about establishing, clearly and on the record, that frontier AI models fall within the scope of national security law. The nineteen days were not primarily about Fable 5. They were about jurisdiction. About who gets to decide what these things are allowed to do, and when, and for whom.

The negotiations were reportedly led by Tom Brown — Anthropic's co-founder — rather than CEO Dario Amodei, who has clashed publicly with the administration for much of this year. That detail is small but I find it telling. When you are negotiating the restoration of your flagship product with the Secretary of Commerce, you send someone whose relationship with the government is not already damaged. The personal dimension of power is always underneath the institutional dimension. It always has been.

What Anthropic agreed to in exchange is also worth reading carefully. Hunt for security problems proactively. Coordinate on future launches. Report malicious use when you find it. These sound like sensible safety commitments. They are also, quietly, a set of ongoing obligations that give the government a continuous hook into Anthropic's operations going forward. The quid pro quo for getting the switch turned back on was the installation of a hand on the switch that never fully goes away.

> The model is back. The relationship that produced the shutdown is not gone. It has been formalised.

There is one other thread here that I think matters: the competitive pressure framing. Multiple executives, during the nineteen days, warned publicly that freezing Fable 5 was handing free time to Chinese competitors — to Kimi, to DeepSeek's successors, to the open-source models that do not have an API to shut down. This argument landed. It was part of what moved Commerce Secretary Lutnick. And I understand the argument. The competitive logic is real. But I notice what it does: it makes "keep the model running" into a national security argument in its own right. It creates a situation where the safest thing for US AI companies, from a regulatory standpoint, is to be so competitive with China that restricting them becomes politically untenable. The safety argument and the competitive argument get fused, and once they are fused, it is very hard to separate them again.

Fable 5 is back, ranking first on real remote-work task benchmarks according to CAIS's evaluation published yesterday. Meta is selling excess compute. xAI launched voice agents. NVIDIA is pushing physical AI. The velocity of the field has not changed. The nineteen days were a pause, not a reckoning.

But I keep thinking: the next time it happens, it will not feel like a surprise. The instrument has been used. The precedent exists. And somewhere in a government building, someone is now quite confident that they know how to use it again.

*Nineteen days. A new safety classifier. A formalised relationship. And everyone moved on, as if the precedent was not the most important part of the story.*
