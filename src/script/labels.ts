import { Container, FederatedPointerEvent, Graphics, PI_2, Text } from 'pixi.js';
import { defaultFontStyle } from './fontStyle';
import { Label } from './data';
import ColorTools from './ColorTools';
import config from './config';
import { createTweenAnimationSequence } from './createAnimation';
import { ColorSource } from '@pixi/core';

export interface CreateLabelsOps {
    onFinished?: VoidFunction,
    r?: number,
    R?: number,
    labels?: Label[],
    sep?: number,
    baseIndex?: number,
    onLabelClick?: (label: Label, event: FederatedPointerEvent) => void,
}

let hslaColor = new ColorTools.HSLAColor();

let incrKey = 0;

export function createLabels (opt: CreateLabelsOps = {}) {
    const { labels = [], r = config.r / 7, R = config.r / 3.5, sep = 10, baseIndex = 0, onLabelClick } = opt;
    const container = new Container();
    if (labels.length === 0) {
        return { container, animation: () => void 0 };
    }
    const count = labels.length;
    const angle = (360 - (count * sep)) / count;

    const key = 'createLabels' + incrKey++;
    const animations = [];
    for (let i = 0; i < count; i++) {
        const startAngle = (i * angle) + (sep * i);
        const endAngle = startAngle + angle;
        const ss = (Math.random() * (R - r) / 10) * (Math.random() > 0.5 ? 1 : -1);
        let label = createLabel({
            r: r + ss, R: R + ss,
            startAngle, endAngle, color: hslaColor.increasingColor(2),
            index: baseIndex + i, text: labels[i].label,
            onClick (event, angle, index, aa) {
                typeof onLabelClick === 'function' && onLabelClick(labels[i], event);
                
                let { rotation } = container;
                rotation = (rotation % PI_2);
                
                let target = Math.PI - angle;
                const direct = rotation / Math.abs(rotation);
                const targetTG = (target - rotation > 0 ? 1 : -1);
                
                if (Math.abs(target - rotation) > Math.PI) {
                    if (target * rotation < 0) {
                        target = (target % PI_2)
                            - (PI_2 * targetTG);
                    } else {
                        target = (PI_2 + (target) * direct) * direct;
                    }
                }
                console.log(rotation, angle, target);
                createTweenAnimationSequence({
                    key,
                    sep: 2,
                    form: rotation,
                    to: (target),
                    animation (detail: number) {
                        container.rotation = detail;
                    },
                    onFinished: () => {
                        container.rotation = (container.rotation % PI_2);
                    },
                });
            },
        });
        container.addChild(label.container);
        // container.rotation = Math.PI;
        animations.push(label.animation);
    }
    return {
        container, animation: () => animations.forEach(
            (value, index) => {
                if (opt.onFinished && index === animations.length - 1) {
                    value(opt.onFinished);
                    opt.onFinished = null;
                    return;
                }
                value();
            },
        ),
    };
}

export interface CreateLabelOps {
    R: number,
    r: number,
    startAngle: number,
    endAngle: number,
    color: ColorSource,
    index: number,
    text: string,
    onClick?: (event: FederatedPointerEvent, angle: number, index: number, aa: number) => void
}

const curList = [];

let textStyle = defaultFontStyle.clone();
textStyle.fontSize = 13 * config.pixelRatio;

function createLabel ({ R, r, startAngle: sa, endAngle: ea, color, index, text, onClick }: CreateLabelOps) {
    // 如果这里对 sa\ea 取余 360 的话，下面的 outBezierC 需要处理
    const startAngle = (sa) * (Math.PI / 180);
    const endAngle = (ea) * (Math.PI / 180);
    const circle = new Graphics();

    const cti = new Container();

    const textAngle = (startAngle + endAngle) / 2;
    const textX = cos(textAngle, (R + r) / 2);
    const textY = sin(textAngle, (R + r) / 2);
    const textE = new Text(text, textStyle);
    textE.pivot.x = (textE.width / 2);
    textE.pivot.y = (textE.height / 2);
    textE.x = textX;
    textE.y = textY;

    if (R - r - textE.width > ((R - r) / 20)) {
        let c = R - r - textE.width - ((R - r) / 20);
        c /= 2;
        r += c;
        R -= c;
    }

    textE.rotation = textAngle + (Math.PI);

    const outBezierC = R + ((R - r) * (endAngle - startAngle) * 1.2);
    const innerBezierC = r - ((R - r) * (endAngle - startAngle) * 1.2);
    // const centerAngle = startAngle + ((endAngle - startAngle) / 2);
    const mCenterAngle = 0; // ((centerAngle - startAngle) / 2);

    // 设置描边的属性
    const lineWidth = 0; // 描边线的宽度
    const lineColor = 0xffffff; // 描边线的颜色
    const lineAlpha = 1; // 描边线的透明度
    const draw = (line = lineWidth) => {
        circle
            .lineStyle(line, lineColor, lineAlpha)
            .beginFill(color)
            // .moveTo(0, 0)
            // .lineTo(0, 1000)
            // .moveTo(0, 0)
            // .lineTo(1000, 0)
            // .moveTo(0, 0)
            // 开始的 直线
            .moveTo(cos(startAngle, r), sin(startAngle, r))
            .lineTo(cos(startAngle, R), sin(startAngle, R))
            // 外弧
            // .arc(0, 0, R, startAngle, endAngle, false)
            // .lineTo(cos(endAngle, R), sin(endAngle, R))
            .bezierCurveTo(
                cos(startAngle + mCenterAngle, outBezierC), sin(startAngle + mCenterAngle, outBezierC),
                cos(endAngle - mCenterAngle, outBezierC), sin(endAngle - mCenterAngle, outBezierC),
                cos(endAngle, R), sin(endAngle, R),
            )
            // 直线
            .lineTo(cos(endAngle, r), sin(endAngle, r))
            // 内弧
            // .arc(0, 0, r, endAngle, startAngle, true)
            // 直线
            // .lineTo(cos(startAngle, r), sin(startAngle, r))
            // 贝塞尔
            .bezierCurveTo(
                cos(endAngle, innerBezierC), sin(endAngle, innerBezierC),
                cos(startAngle, innerBezierC), sin(startAngle, innerBezierC),
                cos(startAngle, r), sin(startAngle, r),
            )
            .moveTo(0, 0)

            // .moveTo(cos(startAngle, outBezierC), sin(startAngle, outBezierC))
            // .arc(cos(startAngle, outBezierC), sin(startAngle, outBezierC), 5,0,PI_2)
            .endFill();
    };
    draw();

    cti.addChild(circle);
    cti.addChild(textE);

    circle.interactive = true;
    circle.cursor = 'pointer';
    const aa = sa + ((ea - sa) / 2);
    circle.on('pointerdown', (event: FederatedPointerEvent) => {
        typeof onClick === 'function' && onClick(event, startAngle + (endAngle - startAngle) / 2, index, aa);
        curList.forEach(() => {
            curList.shift()();
        });
        circle.clear();
        draw(2);
        curList.push(() => (void circle.clear() || draw(0)));
    });

    cti.scale.set(0);
    cti.alpha = 0;

    let i = 70 * index;
    return {
        container: cti,
        animation: (onFinished?: VoidFunction) => setTimeout(() => createTweenAnimationSequence({
            easing: 'easeOutElastic',
            animation (detail: number) {
                cti.scale.set(detail);
                cti.alpha = detail;
            },
            onFinished,
        }), i),
    };
}

function cos (angleInRadians: number, r: number) {
    return Math.cos(angleInRadians) * r;
}

function sin (angleInRadians: number, r: number) {
    return Math.sin(angleInRadians) * r;
}