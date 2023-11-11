const pixelRatio = Math.min(2, Math.floor(window.devicePixelRatio));
const c = (150) * pixelRatio;
const config = {
    pixelRatio,
    r: (
        Math.min(window.innerWidth / 2, window.innerHeight / 2)
        - ((c / pixelRatio) / 2)
    ) * pixelRatio,
};
console.log('config:', config);
config.r = Math.min(window.innerWidth - c, config.r);
config.r = Math.min(window.innerHeight - c, config.r);
export default config;
