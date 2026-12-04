const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const exists = (name) => fs.existsSync(path.join(root, name));
const oauthUrl = 'https://jonpedder.github.io/NASFM/oauth-callback.html';
const pagesUrl = 'https://jonpedder.github.io/NASFM/';
const operationalUrl = 'https://jonpedder.github.io/resource-asset-management/';

const requiredFiles = [
  'README.md', 'index.html', '404.html', '.nojekyll',
  'assets/styles.css', 'assets/app.js', 'oauth-callback.html', 'config/oauth.json',
  'architecture/solution-architecture.md', 'architecture/security-and-governance.md',
  'data-model/README.md', 'data-model/schema.md', 'data-model/domains.md', 'data-model/nasfm-schema.json',
  'neris-fema-crosswalk/README.md', 'neris-fema-crosswalk/crosswalk-template.csv',
  'survey123/resource-registry/README.md', 'survey123/status-update/README.md', 'survey123/resource-request/README.md',
  'hub/README.md', 'dashboards/README.md', 'workflow-manager/README.md',
  'deployment/README.md', 'deployment/oauth.md', 'applications/resource-request-system/README.md',
  'docs/roadmap.md', 'docs/requirements-traceability.md', 'docs/decisions.md',
  'SECURITY.md', 'CONTRIBUTING.md', '.gitignore', 'package.json', '.github/workflows/pages.yml'
];

test('required project structure exists', () => {
  for (const file of requiredFiles) assert.ok(exists(file), `missing ${file}`);
});

test('public URLs and current operational component are linked', () => {
  const readme = read('README.md');
  const index = read('index.html');
  assert.match(readme, new RegExp(pagesUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.ok(readme.includes(oauthUrl));
  assert.ok(readme.includes(operationalUrl));
  assert.ok(index.includes(oauthUrl));
  assert.ok(index.includes(operationalUrl));
});

test('public OAuth configuration records the registered client and exact callback without a secret', () => {
  const config = JSON.parse(read('config/oauth.json'));
  assert.deepEqual(config, {
    portalUrl: 'https://www.arcgis.com',
    clientId: '2eURPxapfMdaZiS7',
    redirectUri: oauthUrl,
    popup: true,
    flowType: 'implicit'
  });
  assert.equal(Object.hasOwn(config, 'clientSecret'), false);
  assert.ok(read('index.html').includes('2eURPxapfMdaZiS7'));
  assert.ok(read('deployment/oauth.md').includes('2eURPxapfMdaZiS7'));
});

test('OAuth callback uses the connected-opener IdentityManager popup contract', () => {
  const callback = read('oauth-callback.html');
  assert.match(callback, /window\.opener/);
  assert.match(callback, /window\.opener\.require\(\['esri\/identity\/IdentityManager'\]/);
  assert.match(callback, /IdentityManager\.setOAuthResponseHash\(location\.hash\)/);
  assert.match(callback, /window\.close\(\)/);
  assert.doesNotMatch(callback, /console\.|localStorage|sessionStorage|document\.cookie/);
  const oauth = read('deployment/oauth.md');
  assert.ok(oauth.includes(oauthUrl));
  assert.match(oauth, /no client secret/i);
  assert.match(oauth, /exact/i);
  assert.match(oauth, /popup/i);
});

test('HTML uses HTTPS links and local runtime dependencies only', () => {
  for (const file of ['index.html', '404.html', 'oauth-callback.html']) {
    const html = read(file);
    assert.doesNotMatch(html, /(?:href|src)=["']http:\/\//i, `${file} has mixed content`);
    const deps = [...html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)=["']([^"']+)["']/gi)].map((match) => match[1]);
    for (const dep of deps) assert.ok(!/^https?:\/\//i.test(dep), `${file} has external runtime dependency ${dep}`);
  }
});

test('machine-readable schema parses and includes all required entities', () => {
  const schema = JSON.parse(read('data-model/nasfm-schema.json'));
  const names = ['Departments', 'Resources', 'FEMA_Typing_Crosswalk', 'Resource_Status_History', 'Eligibility_Credentials', 'Incidents', 'Resource_Requests', 'Assignments', 'Movements'];
  for (const name of names) assert.ok(schema.entities[name], `missing entity ${name}`);
  assert.equal(schema.entities.FEMA_Typing_Crosswalk.cardinality, 'many-to-many');
  assert.ok(schema.separations.status && schema.separations.readiness && schema.separations.eligibility && schema.separations.assignment);
  assert.ok(schema.temporalFields.includes('observed_at'));
  assert.ok(schema.verificationFields.includes('verification_status'));
});

test('crosswalk template has versioning, relationship, review, and provenance columns', () => {
  const columns = read('neris-fema-crosswalk/crosswalk-template.csv').split(/\r?\n/, 1)[0].split(',');
  for (const name of ['mapping_version', 'source_version', 'source_code', 'target_version', 'target_code', 'relationship_type', 'review_status', 'effective_from', 'provenance_reference']) {
    assert.ok(columns.includes(name), `missing crosswalk column ${name}`);
  }
});

test('prominent caveats and scope-outline note are present', () => {
  const combined = [read('README.md'), read('index.html'), read('architecture/security-and-governance.md')].join('\n').toLowerCase();
  assert.match(combined, /not a production registry/);
  assert.match(combined, /not (?:a )?dispatch/);
  assert.match(combined, /availability is not dispatch|not dispatched/);
  const trace = read('docs/requirements-traceability.md');
  assert.match(trace, /scope outline/i);
  assert.match(trace, /not a cost or schedule/i);
});

test('Pages workflow validates then deploys the repository root with current action majors', () => {
  const workflow = read('.github/workflows/pages.yml');
  for (const action of ['actions/checkout@v4', 'actions/setup-node@v4', 'actions/configure-pages@v5', 'actions/upload-pages-artifact@v3', 'actions/deploy-pages@v4']) {
    assert.ok(workflow.includes(action), `missing ${action}`);
  }
  assert.match(workflow, /node-version:\s*22/);
  assert.match(workflow, /run:\s*npm test/);
  assert.match(workflow, /path:\s*\./);
  assert.match(workflow, /pages:\s*write/);
  assert.match(workflow, /id-token:\s*write/);
});
