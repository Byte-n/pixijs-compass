import { Container, Graphics, Text } from 'pixi.js';
import { createAnimation } from './createAnimation';
import Easing from './Easing';
import { defaultFontStyle } from './fontStyle';
import config from './config';

export function createCenter ({ onFinished }: { onFinished?: VoidFunction } = {}) {
    const centerR = config.r / 7;
    const minR = centerR * 0.05;
    const centerContainer = new Container();
    const mainCenter = new Graphics()
        .lineStyle(2, '#fff', 0.9)
        .beginFill('#00c0a9', 0.5)
        .arc(0, 0, centerR, 0, Math.PI * 2);

    // 背景
    const background = new Graphics()
        .beginFill('#fff', 0.2)
        .arc(0, 0, config.r, 0, Math.PI * 2);
    centerContainer.addChild(background);

    // 多个圈
    const arr = [
        new Graphics()
            .beginFill('#fff', 0.09)
            .arc(0, 0, centerR * 1.6, 0, Math.PI * 2),
        new Graphics()
            .beginFill('#fff', 0.2)
            .arc(0, 0, centerR, 0, Math.PI * 2),
        new Graphics()
            .beginFill('#fff', 0.3)
            .arc(0, 0, centerR * 0.6, 0, Math.PI * 2),
        new Graphics()
            .beginFill('#fff', 0.5)
            .arc(0, 0, centerR * 0.2, 0, Math.PI * 2),
        new Graphics()
            .beginFill('#fff', 1)
            .arc(0, 0, minR, 0, Math.PI * 2),
    ];
    centerContainer.addChild(...arr);

    // 四个点
    const dots = [
        new Graphics()
            .beginFill('#fff', 0.8)
            .arc(0, 0, minR, 0, Math.PI * 2),
    ];
    for (let i = 0; i < 3; i++) {
        dots.push(dots[0].clone());
    }
    let tmp = centerR * 0.8;
    dots[0].x = tmp;
    dots[1].x = -tmp;
    dots[2].y = tmp;
    dots[3].y = -tmp;
    centerContainer.addChild(...dots, mainCenter);

    // return centerContainer;
    background.scale.set(0);
    mainCenter.alpha = 0;
    mainCenter.scale.set(0);
    arr.forEach(value => value.scale.set(0));

    return {
        container: centerContainer,
        animation: () => createAnimation({
            callback (detail: number) {
                const result = this.status > 0 || this.anis.filter((cur, index) => {
                    if (cur.finished) {
                        return false;
                    }
                    cur.p += (detail * cur.sep);
                    let pV = Easing.easeInQuad(cur.p / 100);
                    if (!cur.next && pV > 0.3) {
                        cur.next = true;
                        const next = arr.shift();
                        if (next) {
                            this.anis.push({
                                el: next, p: 0, finished: false, sep: cur.sep * 2, next: false,
                            });
                            this.lastEl = next;
                        }
                    }
                    if (pV > 1) {
                        pV = 1;
                        cur.finished = true;

                    }
                    cur.el.scale.set(pV);
                    return true;
                }).length === 0;
                if (!result) {
                    // 整体旋转
                    centerContainer.rotation += detail * 0.1;
                    return;
                }
                // 整体旋转
                centerContainer.rotation += detail * 0.1;
                switch (this.status) {
                    case 0: {
                        this.p += (detail * 12);
                        let pV = Easing.easeInQuad(this.p / 100);
                        if (pV > 0.5) {
                            pV = 1;
                            this.status = 1;
                            this.p = 0;
                            break;
                        }
                        this.firstEl.scale.set(1 - pV);
                    }
                        break;
                    case 1: {
                        this.p += (detail * 8);
                        const pV = Math.min(1, Easing.easeInQuad(this.p / 100));

                        this.firstEl.scale.x = this.firstEl.scale.y
                            = Math.max(0, 1 - this.firstEl.scale.x - pV);

                        dots.forEach(dot => {
                            // @ts-ignore
                            dot._tmpX = dot._tmpX || dot.x;
                            // @ts-ignore
                            dot._tmpY = dot._tmpY || dot.y;
                            // @ts-ignore
                            dot.x = (1 - pV) * dot._tmpX;
                            // @ts-ignore
                            dot.y = (1 - pV) * dot._tmpY;
                            dot.alpha = (1 - pV);
                            return pV !== 1;
                        });
                        this.anis.forEach(val => {
                            val.el.alpha = val.el.scale.x = val.el.scale.y = 1 - pV;
                        });
                        if (onFinished) {
                            onFinished();
                            onFinished = null;
                        }
                        if (pV > 0.7 && this.anis.length) {
                            this.anis.forEach(val => centerContainer.removeChild(val.el));
                            centerContainer.removeChild(this.firstEl, this.lastEl);
                            this.anis = [];
                        }
                        mainCenter.alpha = mainCenter.scale.x = mainCenter.scale.y = pV;

                        background.scale.set(pV);
                        if (pV >= 1) {
                            this.status = 2;
                            this.p = 0;
                        }
                    }
                        break;
                    case 2:
                        dots.length && dots.forEach(val => centerContainer.removeChild(dots.shift()));
                        return dots.length !== 0;
                }
            },
            context: {
                anis: [
                    { el: arr[0], p: 0, finished: false, sep: 3, next: false },
                ],
                firstEl: arr[0],
                lastEl: arr.shift(),
                status: 0,
                p: 0,
            },
            onFinished: () => {
                let textStyle = defaultFontStyle.clone();
                textStyle.fontSize = 14 * config.pixelRatio;
                textStyle.align = 'center';
                const text = new Text('咖啡研习社', textStyle);
                text.x = (text.width / 2) * -1;
                text.y = (text.height) * -1.3;
                const textStyle1 = textStyle.clone();
                textStyle1.fontSize = 20 * config.pixelRatio;
                const text2 = new Text('宝师傅', textStyle1);
                text2.x = (text2.width / 2) * -1;
                centerContainer.rotation = 0;
                centerContainer.addChild(text, text2);
                typeof onFinished === 'function' && onFinished();
            },
        }),
    };
}