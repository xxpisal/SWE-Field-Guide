export const STANDARD_GROUPS = [
  {
    id: 'testing', title: 'Testing: choose the right checks',
    description: 'Levels describe the scope under test; types describe what you assess. Techniques describe how you select cases. These overlap—a system test can also be a security or regression test.',
    entries: [
      ['Unit / component · level', 'Check a small piece in isolation. Example: invoice rounding at zero, fractional, and large amounts.'],
      ['Integration · level', 'Check boundaries between components or systems. Example: invoice persistence with a real test database, or payment-provider responses.'],
      ['System · level', 'Check the complete application against its requirements. Example: permissions, invoice creation, export, and error handling.'],
      ['Acceptance / UAT · level', 'Have business representatives assess realistic workflows against agreed acceptance criteria. Example: finance confirms that an exported invoice is usable.'],
      ['Functional · type', 'Check what the product does, including valid actions, rejected actions, and business rules.'],
      ['Non-functional · type', 'Assess qualities such as performance, security, usability, accessibility, and reliability against explicit targets.'],
      ['End-to-end · scope', 'Exercise a critical journey across the integrated stack. Use a few meaningful journeys, such as create invoice → pay → receive confirmation.'],
      ['API / contract · boundary checks', 'Check response behavior, schemas, error cases, and consumer/provider compatibility. A schema check alone does not prove the workflow works.'],
      ['Smoke · selection', 'Run a small set of critical checks after a build or deployment to decide whether deeper testing can proceed.'],
      ['Confirmation / retest · change check', 'Repeat the previously failing scenario to establish whether that specific defect is fixed.'],
      ['Regression · change check', 'Check whether a change broke previously working behavior, especially neighboring workflows. Retesting one bug is not regression coverage.'],
      ['Performance · quality checks', 'Load: expected demand. Stress: beyond capacity. Spike: sudden demand. Soak: sustained demand. Measure latency, errors, and resource use in a controlled environment.'],
      ['Security · quality checks', 'Check authentication, authorization, data exposure, dependencies, and abuse cases. Combine automated checks with review of sensitive paths.'],
      ['Accessibility / compatibility · quality checks', 'Check keyboard use, focus, labels, contrast, and assistive technology; cover supported browsers, devices, viewport sizes, and themes.'],
      ['Exploratory · approach', 'Use a focused charter to learn and investigate unexpected behavior. Record findings so useful discoveries become repeatable checks.'],
      ['Boundary / partition / state · techniques', 'Choose cases at limits, from meaningful input groups, and across allowed or forbidden state transitions. Include failures and recovery, not only the happy path.']
    ]
  },
  {
    id: 'environments', title: 'Environments: know where a change is running',
    description: 'Names vary by team. Define each environment’s purpose, data policy, access, version, and owner. Smaller projects may combine stages; production controls still matter.',
    entries: [
      ['Local development', 'An individual developer’s workspace for fast feedback and debugging. Use synthetic data and isolated services where practical.'],
      ['Preview / review app', 'A temporary deployment for one branch or pull request. Useful for reviewing UI and behavior; isolate data and remove it when no longer needed.'],
      ['Development / integration', 'A shared place to combine ongoing changes. Expect instability and identify which versions are deployed.'],
      ['QA / test', 'A controlled environment for repeatable functional, regression, and integration checks with known test data.'],
      ['UAT', 'A place or scheduled phase for business acceptance. Provide realistic scenarios and appropriate access; it may share staging if coordinated.'],
      ['Staging / pre-production', 'Rehearse a release with production-like configuration and dependencies. Record differences in scale, data, and integrations that limit confidence.'],
      ['Performance / security lab', 'An isolated, authorized environment for high load or disruptive tests. Set limits so tests cannot affect real customers or third parties.'],
      ['Production', 'The live customer environment. Control access and changes, monitor outcomes, and use safe post-deployment checks with an agreed recovery plan.'],
      ['Recovery environment', 'Practice restoration or failover. Demonstrate that backups can be restored within agreed recovery time and data-loss objectives.'],
      ['Environment hygiene', 'Separate secrets and service accounts, mask approved copies of sensitive data, prevent test emails or charges reaching customers, and track configuration drift.']
    ]
  },
  {
    id: 'validation', title: 'Validation: are we solving the right problem?',
    description: 'Product validation asks whether the solution meets real user needs. Input validation is a separate technical activity that checks whether incoming data is acceptable.',
    entries: [
      ['Problem / requirement validation', 'Confirm the affected user, business impact, expected outcome, and assumptions before implementation. Use examples the client recognizes.'],
      ['Prototype / usability validation', 'Let representative users attempt a task with a prototype or working flow. Observe completion, confusion, and workarounds.'],
      ['Business / acceptance validation', 'Agree on acceptance scenarios and ask the responsible stakeholder to assess the delivered workflow. A technical test pass alone is not business acceptance.'],
      ['Syntactic input validation', 'Check type, format, length, and allowed values. Example: an invoice date must be a supported date format.'],
      ['Semantic input validation', 'Check that values make sense together. Example: an invoice due date cannot precede its issue date.'],
      ['Client and server validation', 'Use browser checks for quick feedback; enforce rules on the server because browser checks can be bypassed. Validate imported files and API inputs too.'],
      ['Data integrity', 'Use suitable database constraints and transactional rules for uniqueness, references, and consistency. Example: prevent duplicate invoice identifiers under concurrent requests.'],
      ['Related security controls', 'Authorization, parameterized queries, and context-aware output encoding solve different problems. Input validation does not replace these controls.']
    ]
  },
  {
    id: 'verification', title: 'Verification: does it meet the agreed requirements?',
    description: 'Verification uses evidence to check specified requirements. Validation checks suitability for real use. Both can involve reviews and testing; neither is limited to a single project phase.',
    entries: [
      ['Requirement / design review', 'Check that requirements are clear and testable, and that the design addresses them. Trace important requirements to checks and results.'],
      ['Code review / static analysis', 'Review logic, failure paths, permissions, and maintainability. Use linting, type checks where configured, and security analysis before execution.'],
      ['Build / automated checks', 'Build the intended revision and run checks appropriate to its risk. Record the revision, environment, and result; a successful build only proves it builds.'],
      ['Fix verification', 'Reproduce the original defect, apply the fix, repeat the scenario, and check adjacent behavior. Record expected versus actual results.'],
      ['Release verification', 'Confirm the intended artifact, configuration, migrations, feature flags, and dependencies before rollout. Reuse the tested artifact where practical.'],
      ['Post-deployment verification', 'Confirm the deployed version, critical flows, error rate, and other agreed health signals. Compare with the baseline and watch for delayed failures.'],
      ['Recovery verification', 'Exercise rollback, restore, or a forward repair in a safe environment. Database changes may make a simple application rollback unsafe.'],
      ['Evidence and limits', 'Keep test results, logs, acceptance records, and known gaps. Passing checks reduce uncertainty; they do not prove there are no defects.']
    ]
  },
  {
    id: 'delivery', title: 'Delivery standards: make changes reviewable and recoverable',
    description: 'These are practical team conventions, not a universal compliance checklist. Agree on the checks required for your product and scale them to the consequences of failure.',
    entries: [
      ['Ready to start', 'Know the problem, acceptance criteria, dependencies, owner, and open questions. Investigate uncertainty before committing to an unsupported date.'],
      ['Definition of done', 'Agree on implementation, review, testing, documentation, and acceptance expectations. Track deployment and customer confirmation explicitly if they happen after development is done.'],
      ['Small pull requests', 'Explain the problem, resulting behavior, evidence, and risks. Keep changes focused enough for a reviewer to understand and challenge.'],
      ['CI quality gates', 'Automate the relevant build, lint, tests, and security checks. Investigate flaky checks; do not silently treat a failed check as a pass.'],
      ['Versioning and compatibility', 'Document API or data-contract changes. Coordinate incompatible changes and deprecations with consumers.'],
      ['Migration safety', 'Plan schema and data changes with compatibility, backup, runtime, and recovery in mind. Rehearse against representative data.'],
      ['Deployment strategies', 'Rolling replaces instances in stages. Blue-green switches between environments. Canary exposes a limited population first. Choose based on architecture and recovery needs.'],
      ['Feature flags', 'Separate deployment from exposure where helpful. Give flags an owner, safe defaults, and a removal plan. Test important enabled and disabled paths.'],
      ['Hotfix discipline', 'Use a narrow, reviewed change with targeted checks and a recovery plan. If an incident requires exceptions, document them and complete the missing follow-up work.'],
      ['Release decision', 'Name the person authorized to proceed, define stop or rollback signals, and record unresolved risks. A date alone is not release evidence.']
    ]
  },
  {
    id: 'operations', title: 'Operational standards: own what happens after release',
    description: 'A working feature needs support, visibility, and a way to recover when things go wrong.',
    entries: [
      ['Observability', 'Use logs, metrics, and traces to explain behavior. Connect technical health to customer outcomes; avoid recording secrets or unnecessary personal data.'],
      ['SLI / SLO / SLA', 'An SLI measures service behavior; an SLO sets an internal target; an SLA records an external agreement and its consequences. Do not promise an SLA without the authorized owner.'],
      ['Actionable alerts', 'Alert on symptoms that need a response. Assign an owner and link a runbook with diagnosis, recovery steps, and escalation contacts.'],
      ['Incident severity and priority', 'Severity describes impact; priority determines work order and urgency. Agree on examples, response expectations, and communication ownership.'],
      ['Backup and recovery', 'Define how much data loss and downtime the business can tolerate. Schedule restore exercises; the existence of a backup is not proof of recoverability.'],
      ['Access and secrets', 'Use least privilege, managed secrets, and separate environment credentials. Review access and rotate credentials when needed.'],
      ['Incident learning', 'Record the timeline, contributing conditions, recovery, and preventive actions without using blame as an explanation. Give improvements owners and dates.'],
      ['Documentation and ownership', 'Maintain setup instructions, service owners, API contracts, architecture decisions, and runbooks as behavior changes.']
    ]
  }
];

export const RELEASE_STEPS = [
  ['Understand', 'Client problem, impact, acceptance criteria, and owner are clear.'],
  ['Implement', 'Focused code change, review, and relevant automated checks pass.'],
  ['Exercise', 'Use a suitable test environment; cover the original problem, failures, and nearby regressions.'],
  ['Accept', 'Validate the user workflow with the responsible stakeholder when required.'],
  ['Prepare', 'Check artifact, configuration, migration, monitoring, and recovery readiness.'],
  ['Release & observe', 'Deploy, verify customer-facing behavior, watch health signals, and confirm the outcome.']
];

