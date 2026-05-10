# fontawesome-mcp

An MCP server for searching [Font Awesome](https://fontawesome.com) icons. Exposes a `search` tool that queries the Font Awesome API for icons by keyword, returning names, labels, unicode values, and available free/pro styles.

## Installation

Clone the repository and install dependencies:

```bash
git clone <repo-url>
cd fontawesome-mcp
bun install
```

## Configuration

### Claude Desktop

Add the following to your `claude_desktop_config.json`:

**macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`

**Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "fontawesome": {
      "command": "bun",
      "args": ["/absolute/path/to/fontawesome-mcp/index.ts"]
    }
  }
}
```

### Cursor

Add the following to your Cursor MCP settings:

**macOS:** `~/.cursor/mcp.json`

```json
{
  "mcpServers": {
    "fontawesome": {
      "command": "bun",
      "args": ["/absolute/path/to/fontawesome-mcp/index.ts"]
    }
  }
}
```

Or use Cursor's MCP settings UI and add a `stdio` server with:
- **Command:** `bun`
- **Arguments:** `/absolute/path/to/fontawesome-mcp/index.ts`

### Other MCP Clients

Any client that supports stdio-based MCP servers can use this configuration:

```json
{
  "command": "bun",
  "args": ["/absolute/path/to/fontawesome-mcp/index.ts"]
}
```

> **Note:** Replace `/absolute/path/to/fontawesome-mcp/index.ts` with the actual absolute path to the `index.ts` file on your system.

## Available Tools

| Tool | Description |
|------|-------------|
| `search` | Search Font Awesome icons by keyword. Returns matching icon names, labels, unicode values, and available free/pro styles. |

### `search` Parameters

- **`query`** *(string, required)* — Search terms, e.g. `"coffee"` or `"arrow right"`
- **`first`** *(number, optional)* — Max number of results to return (1–100, default 15)

## Development

To run directly:

```bash
bun run index.ts
```

This project was created using `bun init` in bun v1.3.11. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
