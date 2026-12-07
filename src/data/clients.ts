export const CLIENT_SCENARIOS = [
  {
    id: 'listen',
    title: 'Start with the impact, not the solution',
    situation: '“Your system is broken. We cannot finish our work.”',
    actions: 'Acknowledge the disruption. Ask what they were trying to do, what they expected, what happened, and who is blocked. Ask for one concrete example and when it started. Request only the information needed; never ask for passwords.',
    say: '“I understand this is blocking your invoicing. Can you walk me through one affected invoice and when this started? I’ll use that example to investigate.”',
    next: 'Write down the affected workflow, business impact, reproduction steps, and an owner for the investigation.',
    avoid: '“It works on my machine.”'
  },
  {
    id: 'clarify',
    title: 'Turn a vague request into a shared outcome',
    situation: '“Make it faster” or “We need a dashboard.”',
    actions: 'Ask which task takes too long or which decision the dashboard should support. Separate the underlying need from the proposed feature. Agree on an observable acceptance criterion using a real example.',
    say: '“Which decision do you need to make with this report? Let’s agree on the information you need and what a successful result looks like before we build it.”',
    next: 'Send a short written recap of the problem, agreed outcome, scope, and acceptance criteria for confirmation.',
    avoid: 'Building the first suggested solution before understanding the need.'
  },
  {
    id: 'triage',
    title: 'When everything is urgent, make impact visible',
    situation: '“Please fix this immediately. It is our highest priority.”',
    actions: 'Check how many users are affected, whether a critical workflow is blocked, whether data is at risk, and whether a safe workaround exists. Use the team’s incident process. Ask the delivery or product owner to resolve competing priorities.',
    say: '“Is this blocking all payments or a subset? Is there a workaround? That will help us assess the impact and agree on what needs to move first.”',
    next: 'Confirm priority, the responsible owner, any workaround, and the next update time.',
    avoid: 'Promising immediate delivery simply because the request is forceful.'
  },
  {
    id: 'delay',
    title: 'Communicate a delay before the deadline passes',
    situation: 'The agreed date is at risk and the client is waiting.',
    actions: 'Explain what changed, the effect on delivery, and what you are doing next. Separate a delivery estimate from a confirmed commitment. Offer realistic options: reduce scope, deliver in stages, or revise the date. Align commitments with the delivery owner.',
    say: '“The import is working, but validation found duplicate records we need to handle. Friday’s delivery is at risk. We can discuss a smaller first release or a revised date. I’ll send a tested estimate tomorrow by 3 PM Bangkok time.”',
    next: 'Record the agreed tradeoff and send the promised update even if the investigation is still incomplete.',
    avoid: 'Going silent, inventing excuses, or repeatedly saying “almost done.”'
  },
  {
    id: 'scope',
    title: 'Handle “just one small change” with options',
    situation: 'The client asks for another feature during implementation.',
    actions: 'Clarify the value of the change and assess implementation, testing, and release impact. Check whether it changes the agreed scope. Present the tradeoff and route cost or timeline commitments through the authorized owner.',
    say: '“We can assess adding that filter. It changes the agreed reporting scope, so I’ll check the impact. Would you prefer to swap it for another item or plan it for the next release?”',
    next: 'Get the scope decision recorded before treating the addition as a committed deliverable.',
    avoid: 'Agreeing to extra work without discussing what changes in the plan.'
  },
  {
    id: 'incident',
    title: 'During an outage, restore service and keep people informed',
    situation: 'A production issue interrupts the client’s business.',
    actions: 'Engage the incident owner and establish an update cadence. Explain confirmed impact and known workarounds. Evaluate rollback or containment before a hotfix. Keep a hotfix narrow, test the affected workflow, and prepare a recovery path. Verify restoration before announcing resolution.',
    say: '“We’ve confirmed that some invoice exports are failing. Our team is investigating and checking recovery options. We do not yet have a confirmed recovery time. The next update is at 2:30 PM Bangkok time.”',
    next: 'After recovery, share what was affected, what restored service, and the owner of the follow-up investigation.',
    avoid: 'Guessing the root cause or promising a recovery time without evidence.'
  },
  {
    id: 'mistake',
    title: 'Own your mistake with a recovery plan',
    situation: 'A change you shipped caused the client’s problem.',
    actions: 'Acknowledge the confirmed mistake and its impact. Explain the recovery action in plain language. Coordinate with your team, verify the fix, and add a preventive action such as a regression test or release check.',
    say: '“Our latest change caused this export error. I’m sorry for the disruption. We’ve reverted that change and are verifying exports. I’ll confirm the result and share the prevention steps after our review.”',
    next: 'Follow through on recovery and prevention; keep an owner and completion date for each action.',
    avoid: 'Blaming another developer or offering an apology without taking action.'
  },
  {
    id: 'human-factors',
    title: 'Treat a “human error” as a clue, not a conclusion',
    situation: 'Someone entered the wrong value, missed a step, or misunderstood the workflow.',
    actions: 'Reconstruct what the person saw and what information was available. Check labels, defaults, permissions, validation, training, and handoffs. Distinguish a software defect from an unclear process without using that distinction to dismiss the problem.',
    say: '“The form accepted a date format that the import cannot read, and it did not explain the requirement. We’ll improve the validation and confirm the correct workflow with your team.”',
    next: 'Choose a concrete safeguard and agree who owns the interface, process, or training improvement.',
    avoid: '“That is a user problem, not our problem.”'
  },
  {
    id: 'conflict',
    title: 'Stay calm when the conversation gets difficult',
    situation: 'The client is angry, repeats demands, or challenges your competence.',
    actions: 'Acknowledge the impact without arguing. Summarize the concern, state the verified facts, and propose a next step. Move a circular discussion to a focused call with the right owner, then document decisions. If the conversation becomes abusive, set a respectful boundary and involve your lead.',
    say: '“I understand the missed delivery has disrupted your plan. Let’s focus on the recovery options and agree on the next update. I’ll bring our delivery lead so we can make the right commitment.”',
    next: 'Leave the conversation with a named owner, a decision or open question, and a follow-up time.',
    avoid: 'Matching their anger, getting defensive, or making a promise just to end the conversation.'
  },
  {
    id: 'unknown',
    title: 'Say “I don’t know yet” with a useful next step',
    situation: 'The client asks for a cause, estimate, or guarantee you cannot verify.',
    actions: 'Separate confirmed facts from hypotheses. Explain what you will check and who needs to contribute. Timebox the investigation and commit to an update rather than an unsupported answer. Translate technical findings into consequences for their workflow.',
    say: '“We have confirmed the timeout, but not its cause. I’ll review the logs with the service owner and update you by 4 PM Bangkok time with our findings and next steps.”',
    next: 'Return with evidence, remaining uncertainty, and a revised plan if more investigation is needed.',
    avoid: 'Presenting a guess as a fact or guaranteeing that an issue will never recur.'
  },
  {
    id: 'handoff',
    title: 'Escalate without making the client start over',
    situation: 'The problem needs another team, a vendor, or a business decision.',
    actions: 'Send the receiving owner a concise summary of impact, evidence, attempted fixes, and the decision needed. Confirm they have accepted the handoff. Keep one clear communication contact so the client does not have to coordinate your organization.',
    say: '“This needs our billing team’s input. I’ve shared the affected examples and what we’ve checked. I’ll coordinate the handoff and confirm the next update with you.”',
    next: 'Track the handoff until a responsible owner is confirmed and the client knows who will follow up.',
    avoid: '“That is another team’s responsibility” followed by silence.'
  },
  {
    id: 'close',
    title: 'Close the loop on the customer’s actual task',
    situation: 'The code is deployed, but the client has not confirmed recovery.',
    actions: 'Verify the original failing scenario and ask the client to confirm their workflow works again. Explain what changed and any remaining limitation. Update the ticket and document follow-up actions. For recurring issues, review the underlying cause with the team.',
    say: '“The export fix is live and we’ve verified the affected example. Could you confirm your team can send invoices again? We’re also adding a check to catch this before future releases.”',
    next: 'Close the ticket according to the agreed support process, with evidence of resolution and tracked follow-ups.',
    avoid: 'Treating “merged” or “deployed” as proof the customer’s problem is solved.'
  }
];

