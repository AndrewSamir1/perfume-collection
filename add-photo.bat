@echo off
rem Saves a Fragrantica bottle photo without its background into the images folder.
cd /d "%~dp0"

if not exist "tools\.venv\Scripts\python.exe" (
  echo Setting up, this happens only once...
  python -m venv "tools\.venv"
  "tools\.venv\Scripts\python.exe" -m pip install -q --disable-pip-version-check pillow
)

set "links=%*"
if not defined links set /p "links=Paste the Fragrantica link or number: "
"tools\.venv\Scripts\python.exe" "tools\get_photo.py" %links%
pause
