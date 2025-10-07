module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      return webpackConfig;
    },
  },
  devServer: (devServerConfig, { env, paths }) => {
    console.log('CRACO: Patching devServer config for webpack-dev-server 5 compatibility');
    
    // Store the old middleware functions
    const onBeforeSetupMiddleware = devServerConfig.onBeforeSetupMiddleware;
    const onAfterSetupMiddleware = devServerConfig.onAfterSetupMiddleware;
    
    // Remove deprecated options
    delete devServerConfig.onBeforeSetupMiddleware;
    delete devServerConfig.onAfterSetupMiddleware;
    delete devServerConfig.https;
    
    // Add the new setupMiddlewares option
    devServerConfig.setupMiddlewares = (middlewares, devServer) => {
      // Call the old onBeforeSetupMiddleware if it existed
      if (onBeforeSetupMiddleware) {
        onBeforeSetupMiddleware(devServer);
      }
      
      // Call the old onAfterSetupMiddleware if it existed
      if (onAfterSetupMiddleware) {
        onAfterSetupMiddleware(devServer);
      }
      
      return middlewares;
    };
    
    console.log('CRACO: devServer config patched successfully');
    return devServerConfig;
  },
};
