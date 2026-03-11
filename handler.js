// Linear extension handler - loaded by extensionsCall generic dispatch.
// Exports a function(apiName, payload, ctx) that handles all Linear API calls.

const EXTENSION_ID = '@thibautrey/chatons-extension-linear';
const API_KEY_STORAGE_KEY = 'linear_api_key';
const LINEAR_API_URL = 'https://api.linear.app/graphql';

async function getApiKey(ctx) {
  var result = await ctx.storageKvGet(EXTENSION_ID, API_KEY_STORAGE_KEY);
  if (result && result.ok && typeof result.data === 'string' && result.data.trim()) {
    return result.data.trim();
  }
  return null;
}

function buildRequirementSheetHtml() {
  return '<!DOCTYPE html>\n' +
    '<html>\n' +
    '<head>\n' +
    '<meta charset="utf-8">\n' +
    '<style>\n' +
    '  * { box-sizing: border-box; margin: 0; padding: 0; }\n' +
    '  body {\n' +
    '    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n' +
    '    padding: 24px;\n' +
    '    color: #1a1a2e;\n' +
    '    background: transparent;\n' +
    '  }\n' +
    '  .dark body { color: #e0e0e6; }\n' +
    '  h2 { font-size: 16px; margin-bottom: 8px; }\n' +
    '  p { font-size: 13px; color: #666; margin-bottom: 16px; }\n' +
    '  .dark p { color: #999; }\n' +
    '  label { display: block; font-size: 13px; font-weight: 500; margin-bottom: 6px; }\n' +
    '  input[type="text"] {\n' +
    '    width: 100%;\n' +
    '    padding: 8px 12px;\n' +
    '    border: 1px solid #d0d0d8;\n' +
    '    border-radius: 6px;\n' +
    '    font-size: 14px;\n' +
    '    background: #fff;\n' +
    '    color: #1a1a2e;\n' +
    '    outline: none;\n' +
    '  }\n' +
    '  .dark input[type="text"] {\n' +
    '    background: #2a2a3e;\n' +
    '    border-color: #444;\n' +
    '    color: #e0e0e6;\n' +
    '  }\n' +
    '  input[type="text"]:focus { border-color: #5e6ad2; }\n' +
    '  .actions { display: flex; gap: 8px; margin-top: 16px; }\n' +
    '  button {\n' +
    '    padding: 8px 16px;\n' +
    '    border-radius: 6px;\n' +
    '    font-size: 13px;\n' +
    '    font-weight: 500;\n' +
    '    cursor: pointer;\n' +
    '    border: 1px solid transparent;\n' +
    '  }\n' +
    '  .btn-primary {\n' +
    '    background: #5e6ad2;\n' +
    '    color: #fff;\n' +
    '  }\n' +
    '  .btn-primary:hover { background: #4f5bc0; }\n' +
    '  .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }\n' +
    '  .btn-secondary {\n' +
    '    background: transparent;\n' +
    '    color: #666;\n' +
    '    border-color: #d0d0d8;\n' +
    '  }\n' +
    '  .dark .btn-secondary { color: #999; border-color: #444; }\n' +
    '  .btn-secondary:hover { background: #f0f0f4; }\n' +
    '  .dark .btn-secondary:hover { background: #333; }\n' +
    '  .help { font-size: 12px; color: #888; margin-top: 8px; }\n' +
    '  .help a { color: #5e6ad2; text-decoration: none; }\n' +
    '  .help a:hover { text-decoration: underline; }\n' +
    '  .error { color: #e5534b; font-size: 12px; margin-top: 6px; display: none; }\n' +
    '</style>\n' +
    '</head>\n' +
    '<body>\n' +
    '  <h2>Linear API Key Required</h2>\n' +
    '  <p>Enter your Linear API key to enable issue management from conversations.</p>\n' +
    '  <label for="apiKey">API Key</label>\n' +
    '  <input type="text" id="apiKey" placeholder="lin_api_..." autocomplete="off" spellcheck="false" />\n' +
    '  <div class="error" id="error">Please enter a valid API key.</div>\n' +
    '  <div class="help">\n' +
    '    Create a key at\n' +
    '    <a href="https://linear.app/settings/api" target="_blank" rel="noopener">linear.app/settings/api</a>\n' +
    '  </div>\n' +
    '  <div class="actions">\n' +
    '    <button class="btn-primary" id="saveBtn" disabled>Save &amp; Continue</button>\n' +
    '    <button class="btn-secondary" id="cancelBtn">Cancel</button>\n' +
    '  </div>\n' +
    '  <script>\n' +
    '    (function() {\n' +
    '      var input = document.getElementById("apiKey");\n' +
    '      var saveBtn = document.getElementById("saveBtn");\n' +
    '      var cancelBtn = document.getElementById("cancelBtn");\n' +
    '      var errorEl = document.getElementById("error");\n' +
    '      try {\n' +
    '        if (window.parent && window.parent.document &&\n' +
    '            window.parent.document.documentElement.classList.contains("dark")) {\n' +
    '          document.documentElement.classList.add("dark");\n' +
    '        }\n' +
    '      } catch(_) {}\n' +
    '      input.addEventListener("input", function() {\n' +
    '        saveBtn.disabled = !input.value.trim();\n' +
    '        errorEl.style.display = "none";\n' +
    '      });\n' +
    '      saveBtn.addEventListener("click", async function() {\n' +
    '        var key = input.value.trim();\n' +
    '        if (!key) { errorEl.style.display = "block"; return; }\n' +
    '        saveBtn.disabled = true;\n' +
    '        errorEl.style.display = "none";\n' +
    '        try {\n' +
    '          var c = window.parent.chaton || window.chaton;\n' +
    '          if (!c || typeof c.extensionStorageKvSet !== "function") {\n' +
    '            throw new Error("Extension storage bridge is unavailable");\n' +
    '          }\n' +
    '          await c.extensionStorageKvSet("' + EXTENSION_ID + '", "' + API_KEY_STORAGE_KEY + '", key);\n' +
    '          window.parent.postMessage({ type: "chaton:requirement-sheet:confirm" }, "*");\n' +
    '        } catch(_) {\n' +
    '          saveBtn.disabled = false;\n' +
    '          errorEl.textContent = "Failed to save API key. Please try again.";\n' +
    '          errorEl.style.display = "block";\n' +
    '        }\n' +
    '      });\n' +
    '      cancelBtn.addEventListener("click", function() {\n' +
    '        window.parent.postMessage({ type: "chaton:requirement-sheet:dismiss" }, "*");\n' +
    '      });\n' +
    '      input.focus();\n' +
    '    })();\n' +
    '  </script>\n' +
    '</body>\n' +
    '</html>';
}

function missingApiKeyError() {
  return {
    ok: false,
    error: {
      code: 'missing_api_key',
      message: 'Linear API key is not configured. Please provide your API key to use Linear tools.',
      requirementSheet: {
        html: buildRequirementSheetHtml(),
        title: 'Linear API Key',
      },
      pending: true,
    },
  };
}

// Execute a GraphQL query against the Linear API
async function linearGraphQL(apiKey, query, variables) {
  var body = { query: query };
  if (variables) body.variables = variables;

  var res = await fetch(LINEAR_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': apiKey,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    var text = await res.text().catch(function() { return ''; });
    throw new Error('Linear API returned ' + res.status + ': ' + text);
  }

  var json = await res.json();
  if (json.errors && json.errors.length > 0) {
    throw new Error('Linear API error: ' + json.errors.map(function(e) { return e.message; }).join(', '));
  }
  return json.data;
}

// Resolve a human-readable identifier (e.g. ENG-123) to a UUID
async function resolveIdentifierToId(apiKey, identifier) {
  var query = 'query($filter: IssueFilter!) { issues(filter: $filter, first: 1) { nodes { id } } }';
  var data = await linearGraphQL(apiKey, query, {
    filter: { identifier: { eq: identifier.toUpperCase() } },
  });
  return (data && data.issues && data.issues.nodes && data.issues.nodes[0])
    ? data.issues.nodes[0].id
    : null;
}

// ---- Tool handlers ----

async function listIssues(payload, ctx) {
  var apiKey = await getApiKey(ctx);
  if (!apiKey) return missingApiKeyError();

  var first = typeof payload.first === 'number' ? Math.min(payload.first, 50) : 20;
  var filters = [];
  if (typeof payload.teamId === 'string') filters.push('team: { id: { eq: "' + payload.teamId + '" } }');
  if (typeof payload.projectId === 'string') filters.push('project: { id: { eq: "' + payload.projectId + '" } }');
  if (typeof payload.assigneeId === 'string') filters.push('assignee: { id: { eq: "' + payload.assigneeId + '" } }');
  if (typeof payload.status === 'string') filters.push('state: { name: { eqCaseInsensitive: "' + payload.status + '" } }');

  var filterStr = filters.length > 0 ? ', filter: { ' + filters.join(', ') + ' }' : '';

  var query = 'query { issues(first: ' + first + filterStr + ', orderBy: updatedAt) { nodes { id identifier title priority priorityLabel state { id name } assignee { id name } team { id name key } project { id name } createdAt updatedAt url } } }';

  try {
    var data = await linearGraphQL(apiKey, query);
    return { ok: true, data: data };
  } catch (e) {
    return { ok: false, error: { code: 'api_error', message: e.message || String(e) } };
  }
}

async function searchIssues(payload, ctx) {
  var apiKey = await getApiKey(ctx);
  if (!apiKey) return missingApiKeyError();

  var queryText = typeof payload.query === 'string' ? payload.query : '';
  if (!queryText) return { ok: false, error: { code: 'invalid_args', message: 'query is required' } };

  var first = typeof payload.first === 'number' ? Math.min(payload.first, 50) : 20;
  var query = 'query($term: String!, $first: Int) { searchIssues(term: $term, first: $first) { nodes { id identifier title priority priorityLabel state { id name } assignee { id name } team { id name key } project { id name } createdAt updatedAt url } } }';

  try {
    var data = await linearGraphQL(apiKey, query, { term: queryText, first: first });
    return { ok: true, data: data };
  } catch (e) {
    return { ok: false, error: { code: 'api_error', message: e.message || String(e) } };
  }
}

async function getIssue(payload, ctx) {
  var apiKey = await getApiKey(ctx);
  if (!apiKey) return missingApiKeyError();

  var issueId = typeof payload.issueId === 'string' ? payload.issueId.trim() : '';
  if (!issueId) return { ok: false, error: { code: 'invalid_args', message: 'issueId is required' } };

  var isIdentifier = /^[A-Za-z]+-\d+$/.test(issueId);
  var query, variables;

  if (isIdentifier) {
    query = 'query($filter: IssueFilter!) { issues(filter: $filter, first: 1) { nodes { id identifier title description priority priorityLabel state { id name color } assignee { id name email } team { id name key } project { id name } labels { nodes { id name color } } comments { nodes { id body createdAt user { id name } } } estimate createdAt updatedAt url } } }';
    variables = { filter: { identifier: { eq: issueId.toUpperCase() } } };
  } else {
    query = 'query($id: String!) { issue(id: $id) { id identifier title description priority priorityLabel state { id name color } assignee { id name email } team { id name key } project { id name } labels { nodes { id name color } } comments { nodes { id body createdAt user { id name } } } estimate createdAt updatedAt url } }';
    variables = { id: issueId };
  }

  try {
    var data = await linearGraphQL(apiKey, query, variables);
    return { ok: true, data: data };
  } catch (e) {
    return { ok: false, error: { code: 'api_error', message: e.message || String(e) } };
  }
}

async function createIssue(payload, ctx) {
  var apiKey = await getApiKey(ctx);
  if (!apiKey) return missingApiKeyError();

  var teamId = typeof payload.teamId === 'string' ? payload.teamId : '';
  var title = typeof payload.title === 'string' ? payload.title : '';
  if (!teamId || !title) return { ok: false, error: { code: 'invalid_args', message: 'teamId and title are required' } };

  var input = { teamId: teamId, title: title };
  if (typeof payload.description === 'string') input.description = payload.description;
  if (typeof payload.priority === 'number') input.priority = payload.priority;
  if (typeof payload.assigneeId === 'string') input.assigneeId = payload.assigneeId;
  if (typeof payload.projectId === 'string') input.projectId = payload.projectId;
  if (typeof payload.stateId === 'string') input.stateId = payload.stateId;
  if (Array.isArray(payload.labelIds)) input.labelIds = payload.labelIds;
  if (typeof payload.estimate === 'number') input.estimate = payload.estimate;

  var query = 'mutation($input: IssueCreateInput!) { issueCreate(input: $input) { success issue { id identifier title priority priorityLabel state { id name } assignee { id name } team { id name key } project { id name } url } } }';

  try {
    var data = await linearGraphQL(apiKey, query, { input: input });
    return { ok: true, data: data };
  } catch (e) {
    return { ok: false, error: { code: 'api_error', message: e.message || String(e) } };
  }
}

async function updateIssue(payload, ctx) {
  var apiKey = await getApiKey(ctx);
  if (!apiKey) return missingApiKeyError();

  var issueId = typeof payload.issueId === 'string' ? payload.issueId.trim() : '';
  if (!issueId) return { ok: false, error: { code: 'invalid_args', message: 'issueId is required' } };

  // Resolve identifier to UUID if needed
  var resolvedId = issueId;
  if (/^[A-Za-z]+-\d+$/.test(issueId)) {
    var resolved = await resolveIdentifierToId(apiKey, issueId);
    if (!resolved) return { ok: false, error: { code: 'not_found', message: 'Issue ' + issueId + ' not found' } };
    resolvedId = resolved;
  }

  var input = {};
  if (typeof payload.title === 'string') input.title = payload.title;
  if (typeof payload.description === 'string') input.description = payload.description;
  if (typeof payload.priority === 'number') input.priority = payload.priority;
  if (typeof payload.assigneeId === 'string') input.assigneeId = payload.assigneeId;
  if (typeof payload.stateId === 'string') input.stateId = payload.stateId;
  if (typeof payload.projectId === 'string') input.projectId = payload.projectId;
  if (Array.isArray(payload.labelIds)) input.labelIds = payload.labelIds;
  if (typeof payload.estimate === 'number') input.estimate = payload.estimate;

  if (Object.keys(input).length === 0) {
    return { ok: false, error: { code: 'invalid_args', message: 'At least one field to update is required' } };
  }

  var query = 'mutation($id: String!, $input: IssueUpdateInput!) { issueUpdate(id: $id, input: $input) { success issue { id identifier title priority priorityLabel state { id name } assignee { id name } team { id name key } project { id name } url } } }';

  try {
    var data = await linearGraphQL(apiKey, query, { id: resolvedId, input: input });
    return { ok: true, data: data };
  } catch (e) {
    return { ok: false, error: { code: 'api_error', message: e.message || String(e) } };
  }
}

async function addComment(payload, ctx) {
  var apiKey = await getApiKey(ctx);
  if (!apiKey) return missingApiKeyError();

  var issueId = typeof payload.issueId === 'string' ? payload.issueId.trim() : '';
  var body = typeof payload.body === 'string' ? payload.body : '';
  if (!issueId || !body) return { ok: false, error: { code: 'invalid_args', message: 'issueId and body are required' } };

  var resolvedId = issueId;
  if (/^[A-Za-z]+-\d+$/.test(issueId)) {
    var resolved = await resolveIdentifierToId(apiKey, issueId);
    if (!resolved) return { ok: false, error: { code: 'not_found', message: 'Issue ' + issueId + ' not found' } };
    resolvedId = resolved;
  }

  var query = 'mutation($input: CommentCreateInput!) { commentCreate(input: $input) { success comment { id body createdAt user { id name } } } }';

  try {
    var data = await linearGraphQL(apiKey, query, { input: { issueId: resolvedId, body: body } });
    return { ok: true, data: data };
  } catch (e) {
    return { ok: false, error: { code: 'api_error', message: e.message || String(e) } };
  }
}

async function listTeams(payload, ctx) {
  var apiKey = await getApiKey(ctx);
  if (!apiKey) return missingApiKeyError();

  var query = 'query { teams { nodes { id name key description states { nodes { id name color position } } members { nodes { id name email } } } } }';

  try {
    var data = await linearGraphQL(apiKey, query);
    return { ok: true, data: data };
  } catch (e) {
    return { ok: false, error: { code: 'api_error', message: e.message || String(e) } };
  }
}

async function listProjects(payload, ctx) {
  var apiKey = await getApiKey(ctx);
  if (!apiKey) return missingApiKeyError();

  var first = typeof payload.first === 'number' ? Math.min(payload.first, 50) : 20;
  var teamFilter = typeof payload.teamId === 'string'
    ? ', filter: { accessibleTeams: { id: { eq: "' + payload.teamId + '" } } }'
    : '';

  var query = 'query { projects(first: ' + first + teamFilter + ') { nodes { id name description state teams { nodes { id name key } } lead { id name } startDate targetDate url } } }';

  try {
    var data = await linearGraphQL(apiKey, query);
    return { ok: true, data: data };
  } catch (e) {
    return { ok: false, error: { code: 'api_error', message: e.message || String(e) } };
  }
}

function normalizeApiName(apiName) {
  var raw = typeof apiName === 'string' ? apiName.trim() : '';
  if (!raw) return '';

  // Accept both manifest-style names (linear_list_issues) and legacy dotted names
  // so the extension remains compatible with existing callers.
  if (raw.indexOf('linear.') === 0) {
    return 'linear_' + raw.slice('linear.'.length);
  }

  return raw;
}

// Main handler dispatching API calls to the appropriate function
export default function handler(apiName, payload, ctx) {
  var p = (payload && typeof payload === 'object' && !Array.isArray(payload)) ? payload : {};
  var normalizedApiName = normalizeApiName(apiName);

  switch (normalizedApiName) {
    case 'linear_list_issues': return listIssues(p, ctx);
    case 'linear_search_issues': return searchIssues(p, ctx);
    case 'linear_get_issue': return getIssue(p, ctx);
    case 'linear_create_issue': return createIssue(p, ctx);
    case 'linear_update_issue': return updateIssue(p, ctx);
    case 'linear_add_comment': return addComment(p, ctx);
    case 'linear_list_teams': return listTeams(p, ctx);
    case 'linear_list_projects': return listProjects(p, ctx);
    default:
      return { ok: false, error: { code: 'not_found', message: 'API ' + apiName + ' not found on ' + EXTENSION_ID } };
  }
}
