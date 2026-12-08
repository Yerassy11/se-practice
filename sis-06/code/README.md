# Run Study Room Planner

From the repository root, I start a local web server in PowerShell using my Python 3.11 installation:

```powershell
& "$env:LOCALAPPDATA\Programs\Python\Python311\python.exe" -m http.server 8765 --bind 127.0.0.1 --directory sis-06/code
```

I open <http://127.0.0.1:8765/> in my browser. On another machine, substitute the path to the installed Python 3 interpreter. The browser runs the JavaScript directly. Press Ctrl+C in the terminal to stop the server.
