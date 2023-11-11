import { Container, Text } from 'pixi.js';
import { defaultFontStyle } from './fontStyle';
import config from './config';
import { createTweenAnimationSequence } from './createAnimation';

const infoStyle = defaultFontStyle.clone();
infoStyle.wordWrap = true;
infoStyle.wordWrapWidth = config.r;
infoStyle.breakWords = true;
infoStyle.lineHeight = 30;

const titleStyle = defaultFontStyle.clone();
titleStyle.fontSize = 24;

export function createInfo (title: string, info: string) {
    const container = new Container();
    const titleE = new Text(title, titleStyle);
    const infoE = new Text(info, infoStyle);
    infoE.y = titleE.height * 1.5;
    container.addChild(titleE, infoE);

    container.x = container.y = 20;

    // 先隐藏
    container.y = -container.height;
    createTweenAnimationSequence({
        form: container.y,
        to: 20,
        animation (detail: number) {
            container.y = detail;
        },
    });
    return {
        container,
        update: (title: string, info: string) => {
            createTweenAnimationSequence({
                key: 'infoUpdate',
                sep: 3,
                form: container.y,
                to: -container.height * 2,
                animation (detail: number) {
                    container.y = detail;
                },
                onFinished () {
                    titleE.text = title;
                    infoE.text = info;
                    titleE.updateText(true);
                    infoE.updateText(true);
                    createTweenAnimationSequence({
                        key: 'infoUpdate',
                        sep: 6,
                        form: container.y,
                        to: 20,
                        animation (detail: number) {
                            container.y = detail;
                        },
                    })
                }
            });
        },
    };
}