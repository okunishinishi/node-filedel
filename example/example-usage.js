'use strict'

const filedel = require('filedel')

// Delete temporary files, including read-only files.
filedel('/src/*.tmp', {
  force: true
}).catch((err) => {
  console.error(err.message)
  process.exitCode = 1
})
