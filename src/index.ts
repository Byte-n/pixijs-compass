import './css/index.less'
import { Container } from 'pixi.js';
import app from './script/app';
import config from './script/config';
import { createTime } from './script/time';
import { createCenter } from './script/center';
import { createLabels } from './script/labels';
import data, { Label } from './script/data';
import { createInfo } from './script/info';

let container = new Container();
const center = createCenter({
    onFinished: () => {
        labels.animation();
        labels2.animation();
        labels3.animation();
        // setTimeout(labels2.animation, 1200);
        // setTimeout(labels3.animation, 2400);
    },
});
const base = config.r / 12;
const sep = 120;
const onLabelClick = (label: Label) => {
    info.update(label.label + ' ' + label.infos[0], label.infos.slice(1).join('\n'));
};
const labels = createLabels({
    labels: data.labelsList.slice(0, 14),
    r: base,
    R: base + (sep),
    sep: 11,
    baseIndex: 0,
    onLabelClick,
});
const labels2 = createLabels({
    labels: data.labelsList.slice(14, 32),
    r: base + (sep),
    R: base + (sep * 2),
    sep: 11,
    baseIndex: 14,
    onFinished: () => time.animation(),
    onLabelClick,
});
const labels3 = createLabels({
    labels: data.labelsList.slice(32),
    r: base + (sep * 2),
    R: config.r - (sep / 4),
    sep: 9,
    baseIndex: 29,
    onLabelClick,
});
const time = createTime();
container.addChild(
    labels3.container,
    labels2.container,
    labels.container,
    center.container,
);

center.animation();

container.addChild(time.container);

container.x = app.screen.width * 0.85;
container.y = app.screen.height / 2;


const info = createInfo('点击某个标签', '点击标签查看信息');

app.stage.addChild(info.container, container);



 