import { Container, Graphics, Sprite, Text } from 'pixi.js';
import { wxQRPath } from './resources';
import app from './app';
import config from './config';
import { closeTextStyle } from './info';
import { defaultFontStyle } from './fontStyle';

export function createWXQR () {
    const container = new Container();

    const background = new Graphics()
        .beginFill('rgba(0,0,0,0.6)')
        .drawRect(0, 0, app.screen.width, app.screen.height)
        .endFill();

    const sprite = Sprite.from(wxQRPath);
    sprite.width = sprite.height = Math.min(430 * config.pixelRatio, app.screen.width - (20 * config.pixelRatio));
    sprite.x = (app.screen.width - sprite.width) / 2;
    sprite.y = (app.screen.height - sprite.height) / 2;

    const text = new Text('点击背景关闭', closeTextStyle);
    text.x = sprite.x + sprite.width / 2 - text.width / 2;
    text.y = sprite.y + sprite.height + 20;

    const dialog = new Container();
    dialog.height = app.screen.height;
    dialog.width = app.screen.width;

    dialog.interactive = true;
    dialog.cursor = 'pointer';
    dialog.on('pointerdown', () => {
        dialog.visible = false;
        button.visible = true;
    });

    const buttonTextStyle = defaultFontStyle.clone();
    buttonTextStyle.fontSize = 20 * config.pixelRatio;
    buttonTextStyle.lineHeight = 30 * config.pixelRatio;
    buttonTextStyle.fill = '#000';
    const buttonText = new Text('微信了解更多', buttonTextStyle);
    buttonText.x = 20 * config.pixelRatio;
    buttonText.y = app.screen.height - buttonText.height - (5 * config.pixelRatio);
    const button = new Graphics()
        .lineStyle(1, '#fff', 0.9)
        .beginFill('rgba(255,255,250,0.71)')
        .drawRect(10 * config.pixelRatio, app.screen.height - buttonText.height - (10 * config.pixelRatio),
            buttonText.width + (20 * config.pixelRatio), buttonText.height + (20 * config.pixelRatio))
        .endFill();
    button.addChild(buttonText);
    
    button.interactive = true;
    button.cursor = 'pointer';
    button.on('pointerdown', () => {
        button.visible = false;
        dialog.visible = true;
    });
    

    dialog.addChild(background, sprite, text);
    container.addChild(dialog, button);
    return { container };
}