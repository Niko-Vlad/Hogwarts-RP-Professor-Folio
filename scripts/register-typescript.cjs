// Load pure TypeScript utilities in Node's built-in test runner without another dependency.
const fs = require('node:fs');
const { transformSync } = require('esbuild');

require.extensions['.ts'] = (module, filename) => {
  const source = fs.readFileSync(filename, 'utf8');
  const { code } = transformSync(source, {
    loader: 'ts', format: 'cjs', target: 'node22', sourcefile: filename,
    define: { 'import.meta.env.BASE_URL': "'/'" },
  });
  module._compile(code, filename);
};

