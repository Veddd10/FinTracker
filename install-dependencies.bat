@echo off
echo ===================================
echo FinTrack - Dependency Installation
echo ===================================
echo.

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

:: Create .npmrc file
echo legacy-peer-deps=true > .npmrc
echo strict-peer-dependencies=false >> .npmrc
echo.
echo Created .npmrc file to avoid dependency issues.

:: Clean installation
echo Cleaning previous installation...
if exist node_modules (
  rmdir /s /q node_modules
)
if exist .next (
  rmdir /s /q .next
)
if exist package-lock.json (
  del package-lock.json
)

:: Install dependencies one by one to ensure they're all installed
echo Installing core dependencies...
call npm install --no-save react react-dom next
if %ERRORLEVEL% NEQ 0 (
  echo ERROR: Failed to install core dependencies.
  pause
  exit /b 1
)

echo Installing UI dependencies...
call npm install --no-save @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-avatar @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-label @radix-ui/react-progress @radix-ui/react-radio-group @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-slot @radix-ui/react-tabs @radix-ui/react-toast @radix-ui/primitive
if %ERRORLEVEL% NEQ 0 (
  echo WARNING: Some UI dependencies may have failed to install.
)

echo Installing utility dependencies...
call npm install --no-save class-variance-authority clsx lucide-react next-themes recharts tailwind-merge tailwindcss-animate
if %ERRORLEVEL% NEQ 0 (
  echo WARNING: Some utility dependencies may have failed to install.
)

echo Installing dev dependencies...
call npm install --save-dev typescript @types/node @types/react @types/react-dom autoprefixer eslint eslint-config-next postcss tailwindcss
if %ERRORLEVEL% NEQ 0 (
  echo WARNING: Some dev dependencies may have failed to install.
)

:: Run setup script
echo.
echo Running setup script...
call node setup.js
if %ERRORLEVEL% NEQ 0 (
  echo WARNING: Setup script returned an error, but we'll continue.
)

echo.
echo Installation completed!
echo You can now run the application with "npm run dev"
echo.
pause
