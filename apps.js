const apps = [
  {
    "name": "VS Code",
    "id": "vscode",
    "logo": "vscode.png"
  },
  {
    "name": "Vim",
    "id": "vim",
    "logo": "vim.png"
  },
  {
    "name": "Sublime Text",
    "id": "sublime",
    "logo": "sublime.png"
  },
  {
    "name": "Microsoft Visual Studio",
    "id": "visualstudio",
    "logo": "visualstudio.png"
  },
  {
    "name": "Excel",
    "id": "excel",
    "logo": "excel.png"
  },
  {
    "name": "Command Line",
    "id": "cli",
    "logo": "cli.png"
  },
  {
    "name": "Photoshop",
    "id": "photoshop",
    "logo": "photoshop.png"
  },
  {
    "name": "Git",
    "id": "git",
    "logo": "git.png"
  },
  {
    "name": "Eclipse",
    "id": "eclipse",
    "logo": "eclipse.png"
  },
  {
    "name": "Slack",
    "id": "slack",
    "logo": "slack.png"
  },
  {
    "name": "Gmail",
    "id": "gmail",
    "logo": "gmail.png"
  }
];

const shortcuts = [
  {
    "id": "vscode",
    "name": "VS Code",
    "shortcuts": [
      {
        "windows": "Ctrl + P",
        "mac": "Cmd + P",
        "action": "Quick Open"
      },
      {
        "windows": "Ctrl + Shift + P",
        "mac": "Cmd + Shift + P",
        "action": "Command Palette"
      },
      {
        "windows": "Ctrl + S",
        "mac": "Cmd + S",
        "action": "Save"
      },
      {
        "windows": "Ctrl + N",
        "mac": "Cmd + N",
        "action": "New File"
      },
      {
        "windows": "Ctrl + O",
        "mac": "Cmd + O",
        "action": "Open File"
      },
      {
        "windows": "Ctrl + F",
        "mac": "Cmd + F",
        "action": "Find"
      },
      {
        "windows": "Ctrl + H",
        "mac": "Cmd + H",
        "action": "Replace"
      },
      {
        "windows": "Ctrl + B",
        "mac": "Cmd + B",
        "action": "Toggle Sidebar"
      },
      {
        "windows": "Ctrl + `",
        "mac": "Ctrl + `",
        "action": "Toggle Integrated Terminal"
      },
      {
        "windows": "Ctrl + Tab",
        "mac": "Ctrl + Tab",
        "action": "Switch Editor Tabs"
      },
      {
        "windows": "Ctrl + Shift + T",
        "mac": "Cmd + Shift + T",
        "action": "Reopen Closed Editor"
      },
      {
        "windows": "Ctrl + X",
        "mac": "Cmd + X",
        "action": "Cut"
      },
      {
        "windows": "Ctrl + C",
        "mac": "Cmd + C",
        "action": "Copy"
      },
      {
        "windows": "Ctrl + V",
        "mac": "Cmd + V",
        "action": "Paste"
      },
      {
        "windows": "Ctrl + Z",
        "mac": "Cmd + Z",
        "action": "Suspend / EOF"
      },
      {
        "windows": "Ctrl + Y",
        "mac": "Cmd + Shift + Z",
        "action": "Redo"
      }
    ]
  },
  {
    "id": "vim",
    "name": "Vim",
    "shortcuts": [
      {
        "windows": "Ctrl + A",
        "mac": "Cmd + A",
        "action": "Select All"
      },
      {
        "windows": "Ctrl + C",
        "mac": "Cmd + C",
        "action": "Copy"
      },
      {
        "windows": "Ctrl + V",
        "mac": "Cmd + V",
        "action": "Paste"
      },
      {
        "windows": "Ctrl + X",
        "mac": "Cmd + X",
        "action": "Cut"
      },
      {
        "windows": "Ctrl + Z",
        "mac": "Cmd + Z",
        "action": "Suspend / EOF"
      },
      {
        "windows": "Ctrl + Shift + Z",
        "mac": "Cmd + Shift + Z",
        "action": "Step Forward"
      },
      {
        "windows": "Ctrl + S",
        "mac": "Cmd + S",
        "action": "Save"
      },
      {
        "windows": "Ctrl + P",
        "mac": "Cmd + P",
        "action": "Goto Anything"
      },
      {
        "windows": "Ctrl + F",
        "mac": "Cmd + F",
        "action": "Find"
      },
      {
        "windows": "Ctrl + H",
        "mac": "Cmd + H",
        "action": "Replace"
      },
      {
        "windows": "Ctrl + N",
        "mac": "Cmd + N",
        "action": "New File"
      },
      {
        "windows": "Ctrl + O",
        "mac": "Cmd + O",
        "action": "Open File"
      },
      {
        "windows": "Ctrl + B",
        "mac": "Cmd + B",
        "action": "Build"
      },
      {
        "windows": "Ctrl + Shift + N",
        "mac": "Cmd + Shift + N",
        "action": "New Window"
      },
      {
        "windows": "Ctrl + Tab",
        "mac": "Cmd + Tab",
        "action": "Switch Tabs"
      },
      {
        "windows": "Alt + Tab",
        "mac": "Cmd + `",
        "action": "Switch Applications"
      },
      {
        "windows": "Ctrl + Shift + T",
        "mac": "Cmd + Shift + T",
        "action": "Open Type"
      },
      {
        "windows": "Ctrl + Shift + P",
        "mac": "Cmd + Shift + P",
        "action": "Command Palette / Settings"
      }
    ]
  },
  {
    "id": "sublime",
    "name": "Sublime Text",
    "shortcuts": [
      {
        "windows": "Ctrl + A",
        "mac": "Cmd + A",
        "action": "Select All"
      },
      {
        "windows": "Ctrl + C",
        "mac": "Cmd + C",
        "action": "Copy"
      },
      {
        "windows": "Ctrl + V",
        "mac": "Cmd + V",
        "action": "Paste"
      },
      {
        "windows": "Ctrl + X",
        "mac": "Cmd + X",
        "action": "Cut"
      },
      {
        "windows": "Ctrl + Z",
        "mac": "Cmd + Z",
        "action": "Undo"
      },
      {
        "windows": "Ctrl + Y",
        "mac": "Cmd + Shift + Z",
        "action": "Redo"
      },
      {
        "windows": "Ctrl + S",
        "mac": "Cmd + S",
        "action": "Save"
      },
      {
        "windows": "Ctrl + P",
        "mac": "Cmd + P",
        "action": "Print"
      },
      {
        "windows": "Ctrl + F",
        "mac": "Cmd + F",
        "action": "Find"
      },
      {
        "windows": "Ctrl + H",
        "mac": "Cmd + H",
        "action": "Replace"
      },
      {
        "windows": "Ctrl + N",
        "mac": "Cmd + N",
        "action": "New File"
      },
      {
        "windows": "Ctrl + O",
        "mac": "Cmd + O",
        "action": "Open File"
      },
      {
        "windows": "Ctrl + Shift + B",
        "mac": "Cmd + Shift + B",
        "action": "Build Solution"
      },
      {
        "windows": "Ctrl + Shift + N",
        "mac": "Cmd + Shift + N",
        "action": "New Window"
      },
      {
        "windows": "Ctrl + Tab",
        "mac": "Cmd + Tab",
        "action": "Switch Tabs"
      },
      {
        "windows": "Alt + Tab",
        "mac": "Cmd + `",
        "action": "Switch Applications"
      },
      {
        "windows": "Ctrl + Shift + T",
        "mac": "Cmd + Shift + T",
        "action": "Reopen closed tab"
      },
      {
        "windows": "Ctrl + Shift + P",
        "mac": "Cmd + Shift + P",
        "action": "Command Palette / Settings"
      }
    ]
  },
  {
    "id": "visualstudio",
    "name": "Visual Studio",
    "shortcuts": [
      {
        "windows": "Ctrl + A",
        "mac": "Cmd + A",
        "action": "Select All"
      },
      {
        "windows": "Ctrl + C",
        "mac": "Cmd + C",
        "action": "Copy"
      },
      {
        "windows": "Ctrl + V",
        "mac": "Cmd + V",
        "action": "Paste"
      },
      {
        "windows": "Ctrl + X",
        "mac": "Cmd + X",
        "action": "Cut"
      },
      {
        "windows": "Ctrl + Z",
        "mac": "Cmd + Z",
        "action": "Undo"
      },
      {
        "windows": "Ctrl + Y",
        "mac": "Cmd + Shift + Z",
        "action": "Redo"
      },
      {
        "windows": "Ctrl + S",
        "mac": "Cmd + S",
        "action": "Save"
      },
      {
        "windows": "Ctrl + P",
        "mac": "Cmd + P",
        "action": "Print"
      },
      {
        "windows": "Ctrl + F",
        "mac": "Cmd + F",
        "action": "Find"
      },
      {
        "windows": "Ctrl + H",
        "mac": "Cmd + H",
        "action": "Replace"
      },
      {
        "windows": "Ctrl + N",
        "mac": "Cmd + N",
        "action": "New File"
      },
      {
        "windows": "Ctrl + O",
        "mac": "Cmd + O",
        "action": "Open File"
      },
      {
        "windows": "Ctrl + B",
        "mac": "Cmd + B",
        "action": "Bold"
      },
      {
        "windows": "Ctrl + Shift + N",
        "mac": "Cmd + Shift + N",
        "action": "New Window"
      },
      {
        "windows": "Ctrl + Tab",
        "mac": "Cmd + Tab",
        "action": "Switch Tabs"
      },
      {
        "windows": "Alt + Tab",
        "mac": "Cmd + `",
        "action": "Switch Applications"
      },
      {
        "windows": "Ctrl + Shift + T",
        "mac": "Cmd + Shift + T",
        "action": "Reopen closed tab"
      },
      {
        "windows": "Ctrl + 1",
        "mac": "Cmd + 1",
        "action": "Format Cells"
      }
    ]
  },
  {
    "id": "excel",
    "name": "Excel",
    "shortcuts": [
      {
        "windows": "Ctrl + A",
        "mac": "Cmd + A",
        "action": "Select All"
      },
      {
        "windows": "Ctrl + C",
        "mac": "Cmd + C",
        "action": "Copy"
      },
      {
        "windows": "Ctrl + V",
        "mac": "Cmd + V",
        "action": "Paste"
      },
      {
        "windows": "Ctrl + X",
        "mac": "Cmd + X",
        "action": "Cut"
      },
      {
        "windows": "Ctrl + Z",
        "mac": "Cmd + Z",
        "action": "Undo"
      },
      {
        "windows": "Ctrl + Y",
        "mac": "Cmd + Shift + Z",
        "action": "Redo"
      },
      {
        "windows": "Ctrl + S",
        "mac": "Cmd + S",
        "action": "Save"
      },
      {
        "windows": "Ctrl + L",
        "mac": "Ctrl + L",
        "action": "Clear Screen"
      },
      {
        "windows": "Ctrl + F",
        "mac": "Cmd + F",
        "action": "Find"
      },
      {
        "windows": "Ctrl + H",
        "mac": "Cmd + H",
        "action": "Replace"
      },
      {
        "windows": "Ctrl + N",
        "mac": "Cmd + N",
        "action": "New File"
      },
      {
        "windows": "Ctrl + O",
        "mac": "Cmd + O",
        "action": "Open File"
      },
      {
        "windows": "Ctrl + B",
        "mac": "Cmd + B",
        "action": "Color Balance"
      },
      {
        "windows": "Ctrl + Shift + N",
        "mac": "Cmd + Shift + N",
        "action": "New Layer"
      },
      {
        "windows": "Ctrl + Tab",
        "mac": "Cmd + Tab",
        "action": "Switch Tabs"
      },
      {
        "windows": "Alt + Tab",
        "mac": "Cmd + `",
        "action": "Switch Applications"
      },
      {
        "windows": "Ctrl + Shift + T",
        "mac": "Cmd + Shift + T",
        "action": "Reopen closed tab"
      },
      {
        "windows": "Ctrl + Shift + P",
        "mac": "Cmd + Shift + P",
        "action": "Command Palette / Settings"
      }
    ]
  },
  {
    "id": "cli",
    "name": "Command Line",
    "shortcuts": [
      {
        "windows": "Ctrl + A",
        "mac": "Cmd + A",
        "action": "Select All"
      },
      {
        "windows": "Ctrl + C",
        "mac": "Cmd + C",
        "action": "Copy"
      },
      {
        "windows": "Ctrl + V",
        "mac": "Cmd + V",
        "action": "Paste"
      },
      {
        "windows": "Ctrl + X",
        "mac": "Cmd + X",
        "action": "Cut"
      },
      {
        "windows": "Ctrl + Z",
        "mac": "Cmd + Z",
        "action": "Undo"
      },
      {
        "windows": "Ctrl + E",
        "mac": "Ctrl + E",
        "action": "Move to Line End"
      },
      {
        "windows": "Ctrl + S",
        "mac": "Cmd + S",
        "action": "Save"
      },
      {
        "windows": "Ctrl + K",
        "mac": "Cmd + K",
        "action": "Quick Switcher"
      },
      {
        "windows": "Ctrl + F",
        "mac": "Cmd + F",
        "action": "Find"
      },
      {
        "windows": "Ctrl + H",
        "mac": "Cmd + H",
        "action": "Replace"
      },
      {
        "windows": "Ctrl + N",
        "mac": "Cmd + N",
        "action": "New File"
      },
      {
        "windows": "Ctrl + O",
        "mac": "Cmd + O",
        "action": "Open File"
      },
      {
        "windows": "Ctrl + B",
        "mac": "Cmd + B",
        "action": "Build Project"
      },
      {
        "windows": "Ctrl + Shift + N",
        "mac": "Cmd + Shift + N",
        "action": "New Window"
      },
      {
        "windows": "Ctrl + Tab",
        "mac": "Cmd + Tab",
        "action": "Switch Tabs"
      },
      {
        "windows": "Alt + Tab",
        "mac": "Cmd + `",
        "action": "Switch Applications"
      },
      {
        "windows": "Ctrl + Shift + T",
        "mac": "Cmd + Shift + T",
        "action": "Reopen closed tab"
      },
      {
        "windows": "Ctrl + Shift + R",
        "mac": "Cmd + Shift + R",
        "action": "Open Resource"
      }
    ]
  },
  {
    "id": "photoshop",
    "name": "Photoshop",
    "shortcuts": [
      {
        "windows": "Ctrl + A",
        "mac": "Cmd + A",
        "action": "Select All"
      },
      {
        "windows": "Ctrl + C",
        "mac": "Cmd + C",
        "action": "Copy"
      },
      {
        "windows": "Ctrl + V",
        "mac": "Cmd + V",
        "action": "Paste"
      },
      {
        "windows": "Ctrl + X",
        "mac": "Cmd + X",
        "action": "Cut"
      },
      {
        "windows": "Ctrl + Z",
        "mac": "Cmd + Z",
        "action": "Undo"
      },
      {
        "windows": "Ctrl + Y",
        "mac": "Cmd + Shift + Z",
        "action": "Redo"
      },
      {
        "windows": "Ctrl + S",
        "mac": "Cmd + S",
        "action": "Save"
      },
      {
        "windows": "Ctrl + L",
        "mac": "Ctrl + L",
        "action": "Clear Screen"
      },
      {
        "windows": "Ctrl + F",
        "mac": "Cmd + F",
        "action": "Find"
      },
      {
        "windows": "Ctrl + H",
        "mac": "Cmd + H",
        "action": "Replace"
      },
      {
        "windows": "Ctrl + N",
        "mac": "Cmd + N",
        "action": "New File"
      },
      {
        "windows": "Ctrl + O",
        "mac": "Cmd + O",
        "action": "Open File"
      },
      {
        "windows": "Ctrl + B",
        "mac": "Cmd + B",
        "action": "Toggle Sidebar / Bold"
      },
      {
        "windows": "Ctrl + Shift + N",
        "mac": "Cmd + Shift + N",
        "action": "New Window"
      },
      {
        "windows": "Ctrl + Tab",
        "mac": "Cmd + Tab",
        "action": "Switch Tabs"
      },
      {
        "windows": "Alt + Tab",
        "mac": "Cmd + `",
        "action": "Switch Applications"
      },
      {
        "windows": "Ctrl + Shift + T",
        "mac": "Cmd + Shift + T",
        "action": "Reopen closed tab"
      },
      {
        "windows": "Ctrl + /",
        "mac": "Cmd + /",
        "action": "Show Keyboard Shortcuts"
      }
    ]
  },
  {
    "id": "git",
    "name": "Git",
    "shortcuts": [
      {
        "windows": "Ctrl + A",
        "mac": "Cmd + A",
        "action": "Select All"
      },
      {
        "windows": "Ctrl + C",
        "mac": "Cmd + C",
        "action": "Copy"
      },
      {
        "windows": "Ctrl + V",
        "mac": "Cmd + V",
        "action": "Paste"
      },
      {
        "windows": "Ctrl + X",
        "mac": "Cmd + X",
        "action": "Cut"
      },
      {
        "windows": "Ctrl + Z",
        "mac": "Cmd + Z",
        "action": "Undo"
      },
      {
        "windows": "Ctrl + E",
        "mac": "Ctrl + E",
        "action": "Move to Line End"
      },
      {
        "windows": "Ctrl + S",
        "mac": "Cmd + S",
        "action": "Save"
      },
      {
        "windows": "Ctrl + P",
        "mac": "Cmd + P",
        "action": "Print / Command Palette"
      },
      {
        "windows": "Ctrl + F",
        "mac": "Cmd + F",
        "action": "Find"
      },
      {
        "windows": "Ctrl + H",
        "mac": "Cmd + H",
        "action": "Replace"
      },
      {
        "windows": "Ctrl + N",
        "mac": "Cmd + N",
        "action": "New File"
      },
      {
        "windows": "Ctrl + O",
        "mac": "Cmd + O",
        "action": "Open File"
      },
      {
        "windows": "Ctrl + B",
        "mac": "Cmd + B",
        "action": "Toggle Sidebar / Bold"
      },
      {
        "windows": "Ctrl + Shift + N",
        "mac": "Cmd + Shift + N",
        "action": "New Window"
      },
      {
        "windows": "Ctrl + Tab",
        "mac": "Cmd + Tab",
        "action": "Switch Tabs"
      },
      {
        "windows": "Alt + Tab",
        "mac": "Cmd + `",
        "action": "Switch Applications"
      },
      {
        "windows": "Ctrl + Shift + T",
        "mac": "Cmd + Shift + T",
        "action": "Reopen closed tab"
      },
      {
        "windows": "Ctrl + Shift + P",
        "mac": "Cmd + Shift + P",
        "action": "Command Palette / Settings"
      }
    ]
  },
  {
    "id": "eclipse",
    "name": "Eclipse",
    "shortcuts": [
      {
        "windows": "Ctrl + A",
        "mac": "Cmd + A",
        "action": "Select All"
      },
      {
        "windows": "Ctrl + C",
        "mac": "Cmd + C",
        "action": "Copy"
      },
      {
        "windows": "Ctrl + V",
        "mac": "Cmd + V",
        "action": "Paste"
      },
      {
        "windows": "Ctrl + X",
        "mac": "Cmd + X",
        "action": "Cut"
      },
      {
        "windows": "Ctrl + Z",
        "mac": "Cmd + Z",
        "action": "Undo"
      },
      {
        "windows": "Ctrl + Y",
        "mac": "Cmd + Shift + Z",
        "action": "Redo"
      },
      {
        "windows": "Ctrl + S",
        "mac": "Cmd + S",
        "action": "Save"
      },
      {
        "windows": "Ctrl + P",
        "mac": "Cmd + P",
        "action": "Print / Command Palette"
      },
      {
        "windows": "Ctrl + F",
        "mac": "Cmd + F",
        "action": "Find"
      },
      {
        "windows": "Ctrl + H",
        "mac": "Cmd + H",
        "action": "Replace"
      },
      {
        "windows": "Ctrl + N",
        "mac": "Cmd + N",
        "action": "New File"
      },
      {
        "windows": "Ctrl + O",
        "mac": "Cmd + O",
        "action": "Open File"
      },
      {
        "windows": "Ctrl + B",
        "mac": "Cmd + B",
        "action": "Toggle Sidebar / Bold"
      },
      {
        "windows": "Ctrl + Shift + N",
        "mac": "Cmd + Shift + N",
        "action": "New Window"
      },
      {
        "windows": "Ctrl + Tab",
        "mac": "Cmd + Tab",
        "action": "Switch Tabs"
      },
      {
        "windows": "Alt + Tab",
        "mac": "Cmd + `",
        "action": "Switch Applications"
      },
      {
        "windows": "Ctrl + Shift + T",
        "mac": "Cmd + Shift + T",
        "action": "Reopen closed tab"
      },
      {
        "windows": "Ctrl + Shift + P",
        "mac": "Cmd + Shift + P",
        "action": "Command Palette / Settings"
      }
    ]
  },
  {
    "id": "slack",
    "name": "Slack",
    "shortcuts": [
      {
        "windows": "Ctrl + A",
        "mac": "Cmd + A",
        "action": "Select All"
      },
      {
        "windows": "Ctrl + C",
        "mac": "Cmd + C",
        "action": "Copy"
      },
      {
        "windows": "Ctrl + V",
        "mac": "Cmd + V",
        "action": "Paste"
      },
      {
        "windows": "Ctrl + X",
        "mac": "Cmd + X",
        "action": "Cut"
      },
      {
        "windows": "Ctrl + Z",
        "mac": "Cmd + Z",
        "action": "Undo"
      },
      {
        "windows": "Ctrl + Y",
        "mac": "Cmd + Shift + Z",
        "action": "Redo"
      },
      {
        "windows": "Ctrl + S",
        "mac": "Cmd + S",
        "action": "Save"
      },
      {
        "windows": "Ctrl + P",
        "mac": "Cmd + P",
        "action": "Print / Command Palette"
      },
      {
        "windows": "Ctrl + F",
        "mac": "Cmd + F",
        "action": "Find"
      },
      {
        "windows": "Ctrl + H",
        "mac": "Cmd + H",
        "action": "Replace"
      },
      {
        "windows": "Ctrl + N",
        "mac": "Cmd + N",
        "action": "New File"
      },
      {
        "windows": "Ctrl + O",
        "mac": "Cmd + O",
        "action": "Open File"
      },
      {
        "windows": "Ctrl + B",
        "mac": "Cmd + B",
        "action": "Toggle Sidebar / Bold"
      },
      {
        "windows": "Ctrl + Shift + N",
        "mac": "Cmd + Shift + N",
        "action": "New Window"
      },
      {
        "windows": "Ctrl + Tab",
        "mac": "Cmd + Tab",
        "action": "Switch Tabs"
      },
      {
        "windows": "Alt + Tab",
        "mac": "Cmd + `",
        "action": "Switch Applications"
      },
      {
        "windows": "Ctrl + Shift + T",
        "mac": "Cmd + Shift + T",
        "action": "Reopen closed tab"
      },
      {
        "windows": "Ctrl + Shift + P",
        "mac": "Cmd + Shift + P",
        "action": "Command Palette / Settings"
      }
    ]
  },
  {
    "id": "gmail",
    "name": "Gmail",
    "shortcuts": [
      { "windows": "c", "mac": "c", "action": "Compose" },
      { "windows": "/", "mac": "/", "action": "Search Mail" },
      { "windows": "j", "mac": "j", "action": "Next Conversation" },
      { "windows": "k", "mac": "k", "action": "Previous Conversation" },
      { "windows": "o", "mac": "o", "action": "Open Conversation" },
      { "windows": "u", "mac": "u", "action": "Back to Threadlist" },
      { "windows": "e", "mac": "e", "action": "Archive" },
      { "windows": "#", "mac": "#", "action": "Delete" },
      { "windows": "r", "mac": "r", "action": "Reply" },
      { "windows": "a", "mac": "a", "action": "Reply All" },
      { "windows": "f", "mac": "f", "action": "Forward" }
    ]
  }
];
