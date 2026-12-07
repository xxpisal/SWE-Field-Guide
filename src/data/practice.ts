export const CASE_STEPS = [
  {
    title: 'Listen and capture the business impact',
    action: 'The finance team reports that invoice export fails for a customer name containing an accented character. They need the file for today’s billing run. Ask for the invoice identifier, time, expected format, and an approved reproduction example.',
    evidence: 'Ticket records the affected workflow, scope still being checked, business deadline, and investigation owner.',
    update: '“I understand this is blocking your billing run. We’ll investigate the affected export and update you by 10:30 AM Bangkok time.”'
  },
  {
    title: 'Triage and find a safe workaround',
    action: 'Confirm that the issue affects CSV exports with certain names; invoice creation still works. The team verifies that the existing PDF export preserves the data. Ask whether that format is acceptable while the CSV issue is investigated.',
    evidence: 'Impact assessment distinguishes a blocked export from a full billing outage. The workaround is verified, not guessed.',
    update: '“CSV export is failing for some names. PDF export works for the affected example. Can your billing process use that temporarily?”'
  },
  {
    title: 'Reproduce and investigate',
    action: 'In QA, use a synthetic invoice for “José” with the same export path. Compare it with an ASCII-only name. A trace shows a legacy ASCII conversion in the CSV response path. Inspect the approved file-format requirements before deciding on a fix.',
    evidence: 'A repeatable failing case and trace connect the symptom to the conversion. The agreed format requires UTF-8.',
    update: '“We’ve reproduced the failure and isolated the character conversion. We’re checking the correction against the agreed export format.”'
  },
  {
    title: 'Implement a focused fix and review it',
    action: 'Change the CSV response encoding to UTF-8 without silently replacing names. Preserve the existing CSV quoting behavior. Add regression coverage and have another developer review the response headers, encoded content, and failure paths.',
    evidence: 'A focused pull request links to the ticket and includes a test that fails before the correction and passes after it.',
    update: '“The correction is ready for review. We’ll confirm release timing after the export checks finish.”'
  },
  {
    title: 'Verify behavior and validate the workflow',
    action: 'Check accented and non-Latin names, commas and quotes, empty results, and the usual ASCII case. Exercise the export endpoint with the test database. In staging, open the resulting file in the client’s supported importer and ask finance to confirm the billing workflow.',
    evidence: 'Record the tested revision, environment, expected results, actual results, and acceptance outcome. A passing encoding test alone is not proof the importer works.',
    update: '“The export checks pass in staging. Please confirm this sample imports correctly into your billing tool.”'
  },
  {
    title: 'Prepare and release',
    action: 'The release owner confirms acceptance, the tested artifact, configuration, monitoring, and a recovery plan. This example needs no database migration. If a rollback is required, it would restore the old export limitation, so keep the verified workaround available.',
    evidence: 'Release record includes the artifact, authorized owner, rollout plan, and stop or recovery conditions.',
    update: '“Acceptance is complete. We’re scheduling the release and will confirm once the production checks pass.”'
  },
  {
    title: 'Check production and confirm recovery',
    action: 'Confirm the deployed version. Run an approved export check and observe export errors against the normal baseline. Ask finance to retry the original workflow; do not treat deployment completion as customer confirmation.',
    evidence: 'Production check succeeds and finance confirms the billing file imports correctly.',
    update: '“The fix is live and the production export check passed. Could you confirm your billing run can proceed?”'
  },
  {
    title: 'Close the ticket and prevent recurrence',
    action: 'Summarize the cause, correction, and customer outcome. Keep the Unicode regression cases. Record a follow-up to review other export formats for the same assumption, with an owner and due date.',
    evidence: 'Ticket includes resolution evidence and a tracked prevention task, rather than a vague promise to be more careful.',
    update: '“Thanks for confirming recovery. We corrected the export encoding and added regression coverage. The remaining export review is tracked with our team.”'
  }
];

export const TROUBLESHOOTING_STEPS = [
  ['Define the failure', 'Write expected versus actual behavior, impact, timing, environment, and recent changes. If service is disrupted, use the incident process and consider safe containment in parallel.'],
  ['Reproduce safely', 'Find the smallest repeatable case with approved data. If it is intermittent, record conditions and frequency rather than claiming it is resolved when it disappears.'],
  ['Gather evidence', 'Inspect relevant logs, traces, metrics, configuration, and dependency health. Use request identifiers to connect events; redact sensitive data before sharing.'],
  ['Form a testable hypothesis', 'Write a possible cause and a prediction. Example: “If ASCII conversion is the cause, the same export will fail with an accented name but pass with an ASCII-only name.”'],
  ['Test and narrow the cause', 'Change one relevant variable where practical. Compare outcomes, reject unsupported explanations, and keep a record of attempts. Ask for help with evidence when progress stalls.'],
  ['Fix the cause and check nearby behavior', 'Make the smallest appropriate correction. Re-run the failing scenario, add useful regression coverage, and check failures and adjacent workflows. Review recovery risks.'],
  ['Observe and close the loop', 'Verify the deployed behavior, monitor for recurrence, confirm the user outcome, and document remaining follow-up work. State what was not tested.']
];

export const TEMPLATES = [
  {
    id: 'bug-report', title: 'Bug report', purpose: 'Give another developer enough context to reproduce and prioritize the issue.',
    text: `Title:
Reported by / contact:
Business impact and affected users:
Severity / priority (with rationale):
Environment / application version / browser or device:
First observed (date, time, time zone):
Expected behavior:
Actual behavior:
Reproduction steps:
1.
2.
3.
Frequency / reproducibility:
Approved sample data / redacted evidence / request ID:
Recent changes or relevant context:
Verified workaround (or none known):
Acceptance criteria for the fix:
Investigation owner:
Next update (date, time, time zone):`
  },
  {
    id: 'test-case', title: 'Test case & result', purpose: 'Make the expected result and the evidence of execution explicit.',
    text: `Test ID / title:
Requirement or defect reference:
Risk or behavior covered:
Test level / type:
Environment / build revision:
Preconditions:
Approved test data:
Steps and expected results:
1. Action:
   Expected result:
2. Action:
   Expected result:
Actual result / evidence:
Status: Not run / Passed / Failed / Blocked
Defect link or blocker (if any):
Executed by / date:
Cleanup required:
Coverage limits / related cases:`
  },
  {
    id: 'incident-update', title: 'Incident / client update', purpose: 'Explain verified impact and commit to the next communication, even when recovery time is unknown.',
    text: `Subject: [Service or workflow] — [Investigating / Identified / Monitoring / Resolved]
As of (date, time, time zone):
Customer impact / affected scope:
Confirmed facts:
What remains unknown:
Current action and responsible team:
Verified workaround (or none known):
Recovery estimate: [Confirmed estimate with assumptions / Not yet known]
Decision or information needed from the client:
Next update (date, time, time zone):
Communication owner:
If resolved: verification evidence, customer outcome, and follow-up reference:`
  },
  {
    id: 'release-checklist', title: 'Release checklist', purpose: 'Record readiness and recovery evidence. Mark irrelevant items N/A with a reason.',
    text: `Release / artifact / revision:
Change summary / linked tickets:
Target environment:
Release owner / decision maker:
Planned time and time zone:

[ ] Acceptance criteria and required stakeholder acceptance recorded
[ ] Review complete; relevant build, tests, and analysis pass
[ ] Results and known coverage gaps linked
[ ] Configuration, secrets references, and feature flags checked
[ ] Dependency and consumer compatibility checked
[ ] Migration and data recovery plan rehearsed where applicable
[ ] Tested artifact identified for deployment
[ ] Rollout strategy and stop conditions agreed
[ ] Monitoring, health baseline, and response owner ready
[ ] Rollback or forward-recovery procedure verified
[ ] Customer communication and support handoff prepared

Decision: Proceed / Hold
Unresolved risks / exceptions / accepting owner:

After deployment:
[ ] Deployed artifact and configuration confirmed
[ ] Critical workflow checks pass
[ ] Health signals observed for the agreed period
[ ] Customer outcome confirmed where applicable
[ ] Release record and follow-up tasks updated
Outcome / evidence / follow-up owners:`
  }
];

