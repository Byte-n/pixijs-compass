import { Container, Graphics, Text } from 'pixi.js';
import { defaultFontStyle } from './fontStyle';
import config from './config';
import { createAnimation, createTweenAnimationSequence } from './createAnimation';

interface CreateTimeOps {
    onDrag?: (detail: number) => void;
}
export function createTime ({ onDrag }: CreateTimeOps = {}) {
    let { r } = config;
    const container = new Container();
    container.rotation = Math.PI;
    r = r + (15 * config.pixelRatio);
    const hp = 10;
    const h = create(Array(24 * hp)
        .fill(null)
        .map((_, i) => {
            if (i % hp === 0) {
                i = i / hp;
                return i < 10 ? '0' + (i) : String(i);
            }
            return ' - ';
        }), r + (30 * config.pixelRatio), 'h');
    const m = create(Array(60)
        .fill(null)
        .map((_, i) => i < 10 ? '0' + (i) : String(i)),
        r + (15 * config.pixelRatio), 'm');
    const s = create(Array(60)
            .fill(null)
            .map((_, i) => i < 10 ? '0' + (i) : String(i)),
        r, 's');

    const lineWidth = 50 * config.pixelRatio;
    const line = new Graphics()
        .beginFill('rgba(255,255,255,0.44)')
        .drawRect(0, 0, lineWidth, 20 * config.pixelRatio)
        .endFill();
    line.x = r - (4 * config.pixelRatio);
    line.y = -15 * config.pixelRatio;
    
    const outLine =
        new Graphics()
            .lineStyle(config.pixelRatio, 'rgba(255,255,255,0.44)')
            .beginFill('rgba(255,255,255,0.0001)')
            .arc(0, 0, r + lineWidth, 0, Math.PI * 2)
            .endHole()
    const innerLine = create(Array(240)
        .fill(' -| '), r - (20 * config.pixelRatio), 'scrollController');
    
    // 将 outLine 的区域盖住，不让拖动，只允许外面的日期区域拖动
    const a= new Graphics()
        .lineStyle(config.pixelRatio, 'rgba(255,255,255,0.44)')
        .beginFill('rgba(255,255,255,0.0001)')
        .arc(0, 0, r - (20 * config.pixelRatio), 0, Math.PI * 2)
        .endHole();
    a.interactive = true;
    innerLine.container.addChild(a)
    
    if (onDrag) {
        let startY = null;
        let pre;
        outLine.interactive = true;
        outLine.cursor = 'pointer';
        outLine.on('pointerdown', (event) => {
            startY = event.client.y;
        })
        outLine.on('pointermove', (event) => {
            if (startY === null) {
                return;
            }
            let ofs = event.client.y - startY;
            if (pre) {
                ofs = event.client.y - pre;
            }
            pre = event.client.y;
            onDrag(ofs);
        })
        outLine.on('pointerup', (event) => {
            pre = startY = null;
        })
        outLine.on('pointerleave', (event) => {
            pre = startY = null;
        })
        outLine.on('pointerout', (event) => {
            pre = startY = null;
        })
    }

    
    container.addChild(
        line,
        h.container,
        m.container,
        s.container,
        outLine,
        innerLine.container,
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

const textStyle = defaultFontStyle;
textStyle.fontSize = 10 * config.pixelRatio;
function create (data: Array<string | number>, r: number, key: string) {
    const container = new Container();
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