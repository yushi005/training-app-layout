const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

config.resolver.extraNodeModules = new Proxy(
  {},
  {
    get: (_target, name) => {
      if (typeof name !== 'string') return null;
      if (name === '@') return path.join(__dirname, 'src');
      return path.join(__dirname, 'node_modules', name);
    },
  },
);

config.resolver.alias = {
  ...(config.resolver.alias || {}),
  '@': path.resolve(__dirname, 'src'),
};

module.exports = config;
