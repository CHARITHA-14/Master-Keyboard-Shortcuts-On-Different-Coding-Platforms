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
  }
];