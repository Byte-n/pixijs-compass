import { Container, FederatedPointerEvent, Graphics, Text } from 'pixi.js';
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
    onLabelClick?: (label:  Label, event: FederatedPointerEvent) => void,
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
            onClick (event, angle, index) {
                typeof onLabelClick === 'function'  && onLabelClick(labels[i], event);
                createTweenAnimationSequence({
                    key,
                    sep: 2,
                    form: container.rotation,
                    to: Math.PI - angle,
                    animation (detail: number) {
                        container.rotation = detail;
                    },
                });
            },
        });
        container.addChild(label.container);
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
    onClick?: (event: FederatedPointerEvent, angle: number, index: number) => void
}

const curList = [];

function createLabel ({ R, r, startAngle: sa, endAngle: ea, color, index, text, onClick }: CreateLabelOps) {
    // 如果这里对 sa\ea 取余 360 的话，下面的 outBezierC 需要处理
    const startAngle = (sa) * (Math.PI / 180);
    const endAngle = (ea) * (Math.PI / 180);
    const circle = new Graphics();

    const cti = new Container();

    const textAngle = (startAngle + endAngle) / 2;
    const textX = cos(textAngle, (R + r) / 2);
    const textY = sin(textAngle, (R + r) / 2);
    let textStyle = defaultFontStyle.clone();
    textStyle.fontSize = 14;
    const textE = new Text(text, textStyle);
    textE.pivot.x = (textE.width / 2);
    textE.pivot.y = (textE.height / 2);
    textE.x = textX;
    textE.y = textY;

    if (R - r - textE.width > ((R - r) / 10)) {
        let c = R - r - textE.width - ((R - r) / 10);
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
            // .arc(cos(startAngle, outBezierC), sin(startAngle, outBezierC), 5,0,Math.PI * 2)
            .endFill();
    };
    draw();

    cti.addChild(circle);
    cti.addChild(textE);

    circle.interactive = true;//响应交互
    circle.cursor = 'pointer';//鼠标变手型
    circle.on('pointerdown', (event: FederatedPointerEvent) => {
        typeof onClick === 'function' && onClick(event, startAngle + (endAngle - startAngle) / 2, index);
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