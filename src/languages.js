// Which comment style a file uses, decided by its extension or name.

const STYLE_BY_EXTENSION = {
  slash: [
    'js', 'jsx', 'mjs', 'cjs', 'ts', 'tsx', 'mts', 'cts', 'java', 'kt', 'kts', 'scala',
    'go', 'rs', 'swift', 'dart', 'c', 'h', 'cc', 'cpp', 'cxx', 'hh', 'hpp', 'hxx', 'cs',
    'php', 'phtml', 'groovy', 'gradle',
  ],
  hash: [
    'py', 'rb', 'rake', 'gemspec', 'ru', 'sh', 'bash', 'zsh', 'yml', 'yaml', 'toml', 'tf', 'tfvars', 'r',
    'pl', 'pm', 'ex', 'exs', 'dockerfile',
  ],
  dash: ['sql', 'lua', 'hs'],
  text: ['md', 'mdx', 'txt'],
};

function baseName(path) {
  return path.split('/').pop();
}

export function getExtension(path) {
  const name = baseName(path);
  const dot = name.lastIndexOf('.');
  return dot === -1 ? '' : name.slice(dot + 1).toLowerCase();
}

const RUBY_EXTENSIONS = new Set(['rb', 'rake', 'gemspec', 'ru']);
const RUBY_NAMES = new Set(['Rakefile', 'Gemfile']);
const PHP_EXTENSIONS = new Set(['php', 'phtml']);

export function isRubyFile(path) {
  return RUBY_NAMES.has(baseName(path)) || RUBY_EXTENSIONS.has(getExtension(path));
}

export function isPhpFile(path) {
  return PHP_EXTENSIONS.has(getExtension(path));
}

export function getLanguage(path) {
  const name = baseName(path);
  if (name === 'Dockerfile' || name.startsWith('Dockerfile.') || RUBY_NAMES.has(name)) {
    return { style: 'hash' };
  }
  const extension = getExtension(path);
  for (const style of Object.keys(STYLE_BY_EXTENSION)) {
    if (STYLE_BY_EXTENSION[style].includes(extension)) {
      return { style };
    }
  }
  return null;
}

export function isTestFile(path) {
  const name = baseName(path);
  if (name.includes('.test.') || name.includes('.spec.')) {
    return true;
  }
  if (/_test\.(?:go|py)$/.test(name) || /^test_.*\.py$/.test(name) || /_spec\.rb$/.test(name)) {
    return true;
  }
  // PHP projects that follow the Symfony layout keep their tests in Tests/.
  const folders = path.toLowerCase().split('/').slice(0, -1);
  return ['__tests__', 'test', 'tests', 'spec'].some((folder) => folders.includes(folder));
}

export function isExampleFile(path) {
  const parts = baseName(path).toLowerCase().split('.');
  return parts.includes('example') || parts.includes('sample');
}
