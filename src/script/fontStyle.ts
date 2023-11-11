import { ITextStyle, TextStyle } from 'pixi.js';
import config from './config';

export function createFontStyle (opt: Partial<ITextStyle> = {}) {
    return new TextStyle({
        dropShadowDistance: 2,
        fill: [
            '#ffffff',
            // '#bf4040',
        ],
        fillGradientType: 1,
        fillGradientStops: [
            1,
            0.7,
        ],
        fontSize: 18 * config.pixelRatio,
        letterSpacing: 1,
        miterLimit: 0,
        // strokeThickness: 1,
        // whiteSpace: 'normal',
        // wordWrap: true,
        // wordWrapWidth: 200,
        align: 'left',
        // textBaseline: '',
        ...opt,
    });
}

export const defaultFontStyle = createFontStyle();