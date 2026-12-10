const path = require('path');

const resolvePath = p => path.resolve(__dirname, p)

module.exports = {
  // This sample ships without any linting setup, so the ESLint plugin that
  // Create React App wires in by default is removed instead of configured.
  eslint: {
    enable: false
  },
  webpack: {
    alias: {
      '@store': resolvePath('./src/app/shared/store'),
      '@shared': resolvePath('./src/app/shared'),
      '@assets': resolvePath('./src/assets'),
      '@app': resolvePath('./src/app'),
      '@configuration': resolvePath('./src/configuration')
    },
    // It's necessary so that axios v1 can work
    // https://github.com/facebook/create-react-app/issues/11889#issuecomment-1114928008
    configure: (config) => {
      const fileLoaderRule = getFileLoaderRule(config.module.rules);
      if(!fileLoaderRule) {
        throw new Error('File loader not found');
      }
      fileLoaderRule.exclude.push(/\.cjs$/);

      return config;
    }
  }
}

function getFileLoaderRule(rules) {
  for (const rule of rules) {
    if ('oneOf' in rule) {
      const found = getFileLoaderRule(rule.oneOf);
      if (found) {
        return found;
      }
    } else if (rule.test === undefined && rule.type === 'asset/resource') {
      return rule;
    }
  }
}
