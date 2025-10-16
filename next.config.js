const path = require('path');

module.exports = {
  // ...existing config...
  // make sure this points to the folder you consider the project root:
  outputFileTracingRoot: path.resolve(__dirname),
  turbopack: {
    root: path.resolve(__dirname),
  },
};