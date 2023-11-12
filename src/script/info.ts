import { Container, Graphics, Text, PI_2 } from 'pixi.js';
import { defaultFontStyle } from './fontStyle';
import config from './config';
import { createTweenAnimationSequence } from './createAnimation';

const infoStyle = defaultFontStyle.clone();
infoStyle.wordWrap = true;
infoStyle.wordWrapWidth = config.r;
infoStyle.breakWords = true;

infoStyle.lineHeight = 20 * config.pixelRatio;
infoStyle.fontSize = 14 * config.pixelRatio;

const titleStyle = defaultFontStyle.clone();
titleStyle.fontSize = 18 * config.pixelRatio;
titleStyle.wordWrap = true;
titleStyle.wordWrapWidth = config.r;
titleStyle.breakWords = true;

export const closeTextStyle = defaultFontStyle.clone();
closeTextStyle.fontSize = 30 * config.pixelRatio;

export function createInfo (title: string, info: string) {
    const container = new Container();
    const titleE = new Text(title, titleStyle);
    const infoE = new Text(info, infoStyle);
    infoE.y = titleE.height * 1.75;
    titleE.y = titleE.x = infoE.x = 10 * config.pixelRatio;

    container.x = container.y = 10 * config.pixelRatio;

    // 先隐藏
    container.y = -container.height;
    createTweenAnimationSequence({
        form: container.y,
        to: 20,
        animation (detail: number) {
            container.y = detail;
        },
    });
    const graphics = new Graphics();
    const drawBack = () => {
        graphics.beginFill('#fff', 0.5)
            .lineStyle(2 * config.pixelRatio, '#fff', 0.9)
            .drawRect(
                0, 0,
                Math.max(titleE.width, infoE.width) + (20 * config.pixelRatio),
                (titleE.height * 1.75) + infoE.height + (10 * config.pixelRatio),
            )
            .endFill();
    };
    drawBack();
    graphics.x = graphics.y = 0;

    const text = new Text('X', closeTextStyle);
    text.x = graphics.width + (10 * config.pixelRatio);
    text.interactive = true;//响应交互
    text.cursor = 'pointer';//鼠标变手型
    text.on('pointerdown', () => {
        close();
    });
    const close = (onFinished?: VoidFunction) => createTweenAnimationSequence({
        key: 'infoUpdate',
        sep: 3,
        form: container.y,
        to: -container.height * 2,
        animation (detail: number) {
            container.y = detail;
        },
        onFinished,
    });


    container.addChild(graphics, titleE, infoE, text);

    return {
        container,
        update: (title: string, info: string) => {
            close(() => {
                titleE.text = title;
                infoE.text = info;
                titleE.updateText(true);
                infoE.updateText(true);
                graphics.clear();
                drawBack();
                text.x = graphics.width + (10 * config.pixelRatio);
                createTweenAnimationSequence({
                    key: 'infoUpdate',
                    sep: 6,
                    form: container.y,
                    to: 20,
                    animation (detail: number) {
                        container.y = detail;
                    },
                });
            });
        },
    };
}