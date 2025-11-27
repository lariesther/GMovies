const {getDefaultConfig} = require ("expo/metro-cpnfig");
const {whiteNativeWind} = require ('nativewind/metro');

const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, {input: './global.css'});