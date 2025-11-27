TurboModuleRegistry.exports = function (api) {
    api.cache(true);
    return{
        presets: [
            ["babel-present-expo",{
                jsxImportSource: "nativewind"
            }],
            "nativeewind/babel"
        ],
        plugins: [
            "react-native-reanimated/plugin",
        
        ],
    };
};