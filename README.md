# Linear Extension for Chatons

Manage your Linear projects and issues directly from Chatons conversations.

## Features

- ✅ **Issue Management** - Create, list, search, and update issues
- 🏃 **Workflow Tracking** - Monitor issue status and progress
- 👥 **Team Management** - View and manage team members
- 📋 **Project Organization** - Work with multiple projects
- 🔍 **Advanced Search** - Find issues using Linear's search syntax
- 💬 **Comments** - Add comments to issues for collaboration
- 🏷️ **Labels & Priorities** - Organize with labels and set priorities

## Installation

1. Open Chatons settings
2. Go to Extensions → Add Extension
3. Search for or paste: `@thibautrey/chatons-extension-linear`
4. Click Install

## Configuration

### Initial Setup

1. Navigate to the extension settings
2. Click "Connect Linear Account"
3. Authorize Chatons to access your Linear workspace
4. Select your workspace if you have multiple
5. Configuration is automatic after authorization

### Required Access

- Read/write access to issues
- Read access to teams and projects
- Comment creation permissions

## Usage

### Issue Operations

```
"List all my Linear issues"
"Create a new Linear issue: Implement user authentication"
"Get issue LIN-123"
"Search Linear issues with status In Progress"
```

### Project Management

```
"List all Linear projects"
"Get details of my CRM project"
"Create issue: Add payment processing in project X"
```

### Team Collaboration

```
"List Linear teams"
"Show all issues assigned to me"
"Assign issue LIN-456 to john"
"Add comment to issue LIN-123: Ready for review"
```

## Available Tools

**Issues**
- `linear_list_issues` - List issues (filterable by team, project, assignee, status)
- `linear_get_issue` - Get issue details by identifier or ID
- `linear_create_issue` - Create a new issue
- `linear_update_issue` - Update issue properties
- `linear_search_issues` - Search issues by keyword
- `linear_add_comment` - Add comments to issues

**Teams & Projects**
- `linear_list_teams` - List all teams in workspace
- `linear_list_projects` - List projects (optionally filtered by team)

## Examples

### Create and Prioritize an Issue

```
"Create a Linear issue: Improve search performance with high priority"
"Update that issue with estimate of 8 points"
```

### Search and Filter

```
"List Linear issues assigned to me with status In Progress"
"Search for issues related to authentication"
```

### Team Coordination

```
"Get issue LIN-789"
"Add a comment: This is ready for deployment"
```

## Supported Issue Properties

When creating/updating issues, you can specify:
- Title and description
- Assignee
- Priority (0-4)
- Status
- Project
- Team
- Labels
- Estimate (story points)

## Security

- OAuth authentication with Linear
- Token stored securely in Chatons
- No credentials exposed in conversations
- Direct API calls to Linear
- No data caching on external servers

## Requirements

- Linear workspace account
- Authorization via OAuth
- Network access to Linear API

## Support

For issues or feature requests, please open an issue on [GitHub](https://github.com/thibautrey/chatons-extension-linear).

## License

MIT

---

**Version**: 1.0.4  
**Author**: @thibautrey  
**Repository**: https://github.com/thibautrey/chatons-extension-linear
