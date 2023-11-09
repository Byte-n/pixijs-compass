import { Application, Graphics, TextStyle, Text, Container, Circle } from 'pixi.js';
import Easing from './script/Easing';

const app = new Application({
    background: '#1099bb',
    resizeTo: window,
    antialias: true,
    resolution: window.devicePixelRatio,
});

document.body.appendChild(app.view  as unknown as Node)

let container = new Container();

const count = 20;
const spe = 10;
const angle = (360 - (count * spe)) / count;
const r = 100;
const R = 256;
for (let i = 0; i < count; i++) {
    const startAngle = (i * angle) + (spe * i);
    const endAngle = startAngle + angle;
    const ss = 0 ; // (Math.random() * 50);
    container.addChild(createSX({
        x: app.screen.width / 2, y: app.screen.height / 2,
        r: r + ss, R: R + ss,
        startAngle, endAngle, color: getRandomColor(),
        index: i,
    }));
}

container.addChild(new Graphics()
    .beginFill(0xffffff)
    .lineStyle({ color: 0x111111, alpha: 0.87, width: 1 })
    .drawCircle(0, 0, 80)
    .endFill())


container.x = app.screen.width / 2;
container.y = app.screen.height / 2;

let incrP = 1;
app.ticker.add((delta) => {
    container.rotation += 0.01 * delta;
    // container.scale.x += 0.01 * delta * incrP;
    // container.scale.y += 0.01 * delta * incrP;
    if (
        (incrP > 0 && container.scale.x >= 1)
        || (incrP < 0 && container.scale.x <= 0)
    ) {
        incrP *= -1;
    }
});
app.stage.addChild(container);

function getRandomColor () {
    return '#' + ('00000' + (Math.random() * 0x1000000 << 0).toString(16)).substr(-6);
}

function createSX ({ x, y, R, r, startAngle: sa, endAngle: ea, color, index }: any) {
    const startAngle = (sa % 360) * (Math.PI / 180);
    const endAngle = (ea % 360) * (Math.PI / 180);
    var circle = new Graphics();

    // 设置描边的属性
    const lineWidth = 1; // 描边线的宽度
    const lineColor = 0x0000FF; // 描边线的颜色
    const lineAlpha = 1; // 描边线的透明度

    // circle.lineStyle(lineWidth, lineColor, lineAlpha);

    circle.beginFill(color);


    circle
        .moveTo(0, 0)
        .lineTo(0, 1000)
        .moveTo(0, 0)
        .lineTo(1000, 0)
        .moveTo(0, 0)
        // 开始的 直线
        .moveTo(cos(startAngle, r), sin(startAngle, r))
        .lineTo(cos(startAngle, R), sin(startAngle, R))
        // 外弧
        .arc(0, 0, R, startAngle, endAngle, false)
        // 直线
        .lineTo(cos(endAngle, r), sin(endAngle, r))
        // 内弧
        .arc(0, 0, r, endAngle, startAngle, true)
        .moveTo(0, 0);

    circle.endFill();
    circle.scale.y = circle.scale.x = 0;

    const ctx = { detail: 1 };
    function func (this: any, detail: number) {
        this.detail += detail;
        const p = this.detail/100;
        const val = Easing.easeInOutBounce(p);
        circle.scale.y = circle.scale.x = val;
        if (circle.scale.x >= 1) {
            circle.scale.y = circle.scale.x = 1;
        }
        if (p >= 1) {
            app.ticker.remove(func, ctx)
        }
    }

    setTimeout(() => app.ticker.add(func, ctx), 50 * index);

    return circle;
}

function cos (angleInRadians: number, r: number) {
    return Math.cos(angleInRadians) * r;
}

function sin (angleInRadians: number, r: number) {
    return Math.sin(angleInRadians) * r;
}

const style = new TextStyle({
    breakWords: true,
    dropShadow: true,
    dropShadowAlpha: 0.8,
    dropShadowAngle: 0.6,
    dropShadowBlur: 2,
    dropShadowColor: '#e58b8b',
    dropShadowDistance: 2,
    fill: [
        '#ffffff',
        '#bf4040',
    ],
    fillGradientType: 1,
    fillGradientStops: [
        1,
        0.7,
    ],
    fontSize: 38,
    letterSpacing: 1,
    miterLimit: 0,
    strokeThickness: 1,
    whiteSpace: 'normal',
    wordWrap: true,
    wordWrapWidth: 200,
});
const text = new Text('Text', style);
// text.x = text.y = 100;
container.addChild(text);
 