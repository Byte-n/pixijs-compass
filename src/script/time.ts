import { Container, Graphics, Text } from 'pixi.js';
import { defaultFontStyle } from './fontStyle';
import config from './config';
import { createAnimation, createTweenAnimationSequence } from './createAnimation';


export function createTime (opt = {}) {
    let { r } = config;
    const container = new Container();
    container.rotation = Math.PI;
    r = r + 10;
    const hp = 10;
    const h = create(Array(24 * hp)
        .fill(null)
        .map((_, i) => {
            if (i % hp === 0) {
                i = i / hp;
                return i < 10 ? '0' + (i) : String(i);
            }
            return ' - ';
        }), r + 50, 'h');
    const m = create(Array(60)
        .fill(null)
        .map((_, i) => i < 10 ? '0' + (i) : String(i)), r + 25, 'm');
    const s = create(Array(60)
        .fill(null)
        .map((_, i) => i < 10 ? '0' + (i) : String(i)), r, 's');

    const lineWidth = 76;
    const line = new Graphics()
        .beginFill('rgba(255,255,255,0.44)')
        .drawRect(0, 0, lineWidth, 20)
        .endFill();
    line.x = r - 6;
    line.y = -18;

    container.addChild(
        new Graphics()
            .lineStyle(1, 'rgba(255,255,255,0.44)')
            .arc(0, 0, r + 78, 0, Math.PI * 2)
            .endHole(),
        line,
        h.container,
        m.container,
        s.container,
    );

    line.width = 0;
    container.alpha = 0;
    return {
        container,
        animation: () => createTweenAnimationSequence({
            animation (detail: number) {
                container.alpha = detail;
                line.width = detail * lineWidth;
            },
            onFinished: () => createAnimation({
                callback () {
                    const date = new Date();
                    const hours = date.getHours();
                    const minutes = date.getMinutes();
                    const seconds = date.getSeconds();
                    h.animation(hours * hp);
                    m.animation(minutes);
                    s.animation(seconds);
                },
            }),
        }),
    };
}

function create (data: Array<string | number>, r: number, key: string) {
    const container = new Container();
    const textStyle = defaultFontStyle;
    textStyle.fontSize = 12;
    const count = data.length;
    const sep = (Math.PI * 2) / count;
    for (let i = 0; i < count; i++) {
        const c = new Container();
        const text = new Text(data[i], textStyle);
        text.x = r + text.width;
        text.rotation = Math.PI;
        c.addChild(text);
        c.rotation = sep * i;
        container.addChild(c);
    }
    return {
        container, animation: (target: number) => {
            if (container.rotation === (count - target) * sep) {
                return;
            }
            createTweenAnimationSequence({
                key: key + '' + target,
                form: container.rotation,
                to: (count - target) * sep,
                sep: 30,
                easing: 'easeInOutCirc',
                animation (detail: number) {
                    container.rotation = detail;
                },
            });
        },
    };
}