const { test } = require('node:test');
const assert = require('node:assert/strict');
const { formatJob } = require('../../src/cli/format');

function formatBody(body) {
  return formatJob({ job_type: 'issue', difficulty: 'unknown', title: 'Example', company_name: 'example/repo', issue_number: 1, labels: [], body });
}

test('job summaries retain issue references and remove Markdown heading markers', () => {
  const output = formatBody('# Details\nFix #123 and C# support.');
  assert.match(output, /📝 Details Fix #123 and C# support\./);
});
