import { Application } from 'pixi.js';

const app = new Application({
    background: '#1099bb',
    resizeTo: window,
    antialias: true,
    resolution: 1,
});

document.body.appendChild(app.view as unknown as Node);

export default app;