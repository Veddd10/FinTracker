const fs = require("fs")
const path = require("path")

// Directories to scan
const directories = ["app", "components", "lib", "hooks"]

// Extensions to check
const jsExtensions = [".js", ".jsx"]
const tsExtensions = [".ts", ".tsx"]

// Function to check if a file contains JSX
function containsJSX(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf8")
    // Simple check for JSX syntax
    return (
      (content.includes("<") && content.includes("/>")) ||
      (content.includes("</") && content.includes(">")) ||
      (content.includes("React.") && content.includes("createElement"))
    )
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error)
    return false
  }
}

// Function to rename file
function renameFile(oldPath, newPath) {
  try {
    if (fs.existsSync(oldPath)) {
      fs.renameSync(oldPath, newPath)
      console.log(`Renamed: ${oldPath} -> ${newPath}`)
    }
  } catch (error) {
    console.error(`Error renaming file ${oldPath}:`, error)
  }
}

// Function to scan directory recursively
function scanDirectory(dir) {
  try {
    const files = fs.readdirSync(dir)

    for (const file of files) {
      const filePath = path.join(dir, file)
      const stat = fs.statSync(filePath)

      if (stat.isDirectory()) {
        scanDirectory(filePath)
      } else {
        const ext = path.extname(file)
        const baseName = path.basename(file, ext)
        const dirName = path.dirname(filePath)

        // Check if JS file contains JSX
        if (jsExtensions.includes(ext) && containsJSX(filePath)) {
          const newExt = ext === ".js" ? ".jsx" : ext
          const newPath = path.join(dirName, `${baseName}${newExt}`)
          renameFile(filePath, newPath)
        }

        // Check if TS file contains JSX
        if (tsExtensions.includes(ext) && containsJSX(filePath)) {
          const newExt = ext === ".ts" ? ".tsx" : ext
          const newPath = path.join(dirName, `${baseName}${newExt}`)
          renameFile(filePath, newPath)
        }
      }
    }
  } catch (error) {
    console.error(`Error scanning directory ${dir}:`, error)
  }
}

// Main execution
console.log("Checking for JSX in files...")
directories.forEach((dir) => {
  if (fs.existsSync(dir)) {
    scanDirectory(dir)
  } else {
    console.log(`Directory not found: ${dir}`)
  }
})
console.log("JSX check completed.")
