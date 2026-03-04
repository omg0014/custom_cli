# OmCLI - Custom CLI Tool

A powerful, fully functional Command Line Interface (CLI) tool built with Node.js and TypeScript, following Object-Oriented Programming principles.

## Features
- **OOP Architecture**: Built using classes and inheritance for modularity.
- **11 Custom Commands**: Spanning math, utilities, and API integrations.
- **4 API Integrations**: GitHub, Weather, random quotes, and currency conversion.
- **Colored Output**: Enhanced readability with `chalk`.
- **Validation**: Error handling for invalid inputs and division by zero.
- **Help Documentation**: Automatic help generation for all commands.

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm

### Setup
1. Clone the repository or navigate to the project folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the project:
   ```bash
   npm run build
   ```

## Usage

You can run the CLI using the `start` script or by executing the built file directly.

### Running with npm
```bash
npm start -- <command> [args]
```

### Running directly (after build)
```bash
node dist/index.js <command> [args]
```

### Global Link (Optional)
To use the `omcli` command globally:
```bash
npm link
omcli <command> [args]
```

## Available Commands

| Command | Description | Example |
|---------|-------------|---------|
| `greet <name>` | Greets the user | `omcli greet Antigravity` |
| `add <n1> <n2>` | Adds two numbers | `omcli add 10 5` |
| `subtract <n1> <n2>` | Subtracts n2 from n1 | `omcli subtract 20 8` |
| `multiply <n1> <n2>` | Multiplies two numbers | `omcli multiply 3 7` |
| `divide <n1> <n2>` | Divides n1 by n2 | `omcli divide 20 4` |
| `fileinfo <path>` | Displays file metadata | `omcli fileinfo package.json` |
| `sysinfo` | Displays system specifications | `omcli sysinfo` |
| `github <user>` | Fetches GitHub user profile | `omcli github techcodie` |
| `weather <city>` | Fetches weather info | `omcli weather London` |
| `quote` | Generates a random quote | `omcli quote` |
| `currency <amt> <f> <t>` | Converts currency | `omcli currency 100 USD EUR` |

## Advanced Features
- **API Integration**: Uses `axios` to fetch data from GitHub, DummyJSON, wttr.in, and ExchangeRate-API.
- **Terminal Styling**: Uses `chalk` for vibrant, colored terminal output.
- **System Access**: Uses the Node.js `os` and `fs` modules for local system interaction.

## Dependencies
- `commander`: CLI framework.
- `chalk`: Terminal string styling.
- `axios`: Promise-based HTTP client.
- `typescript`: For static typing and modern JS features.
