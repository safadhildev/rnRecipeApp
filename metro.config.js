const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const ICONOIR_DIST = 'iconoir-react-native/dist/';

const config = {
  resolver: {
    resolveRequest: (context, moduleName, platform) => {
      if (moduleName.startsWith(ICONOIR_DIST)) {
        return {
          type: 'sourceFile',
          filePath: path.join(__dirname, 'node_modules', `${moduleName}.js`),
        };
      }
      return context.resolveRequest(context, moduleName, platform);
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
