import { Assets } from 'pixi.js';

export const logoPath = './res/logo-r.png';
export const wxQRPath = './res/wx-qr.jpg';

export const resourcesLoader = Assets.loader
    .load([logoPath, wxQRPath])

