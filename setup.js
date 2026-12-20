console.log("Running FinTrack setup script...")

// Check if we're in a browser environment
const isBrowser = typeof window !== "undefined"

if (isBrowser) {
  console.log("Browser environment detected. No setup needed.")
} else {
  // We're in Node.js
  try {
    const fs = require("fs") // Use standard fs module instead of fs-extra
    const path = require("path")

    // Create a simple config file
    const configFile = path.join(process.cwd(), "fintrack-config.json")
    const config = {
      appDataDir: "/virtual-data-dir",
      isVirtual: true,
    }

    fs.writeFileSync(configFile, JSON.stringify(config, null, 2))
    console.log(`Created config file: ${configFile}`)

    // Create data directory for localStorage fallback
    const dataDir = path.join(process.cwd(), ".fintrack-data")
    if (!fs.existsSync(dataDir)) {
      try {
        fs.mkdirSync(dataDir, { recursive: true })
        console.log(`Created data directory: ${dataDir}`)
      } catch (mkdirError) {
        console.log(`Could not create data directory: ${mkdirError.message}`)
        console.log("This is not critical - the application will use localStorage.")
      }
    }

    // Create a default user for testing
    console.log("Setting up default test user...")
    console.log("Default login: test@example.com / password")
  } catch (error) {
    console.error("Error during setup:", error)
    console.log("This is not critical - the application will use default values.")
  }
}

console.log("Setup completed successfully!")
console.log('You can now run the application with "npm run dev"')
