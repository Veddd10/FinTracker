@echo off
echo Starting QuantEdge Platform...

:: Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
  echo ERROR: Node.js is not installed or not in your PATH.
  echo Please install Node.js from https://nodejs.org/
  echo.
  pause
  exit /b 1
)

:: Check Node.js version
for /f "tokens=*" %%a in ('node -v') do set NODE_VERSION=%%a
echo Node.js version: %NODE_VERSION%

:: Navigate to the project directory
cd %~dp0

:: Create a .npmrc file to avoid peer dependency issues if it doesn't exist
if not exist .npmrc (
  echo legacy-peer-deps=true > .npmrc
  echo strict-peer-dependencies=false >> .npmrc
  echo.
  echo Created .npmrc file to avoid dependency issues.
)

:: Check if node_modules exists, if not run the install script
if not exist node_modules (
  echo Dependencies not installed. Running installation script...
  call install.bat
  if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to install dependencies.
    pause
    exit /b 1
  )
) else (
  echo Dependencies already installed.
)

:: Run the fix-jsx script to ensure all JSX is in .tsx files
echo.
echo Running fix-jsx script...
node fix-jsx.js

:: Run setup script
echo.
echo Running setup script...
call node setup.js
if %ERRORLEVEL% NEQ 0 (
  echo WARNING: Setup script returned an error, but we'll continue.
)

:: Start the development server
echo.
echo Starting development server...
echo.
echo The application will be available at http://localhost:3000
echo.
echo Press Ctrl+C to stop the server.
echo.
npm run dev

pause
