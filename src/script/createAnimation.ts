import { Application } from 'pixi.js';
import { TickerCallback } from '@pixi/ticker/lib/Ticker';
import Easing from './Easing';
import app from './app';

export interface CreateAnimationOps<T> {
    callback: TickerCallback<T>,
    context?: T,
    onFinished?: VoidFunction,
    key?: string | number
}
let incrKey = 0;
const aniMap: { [key: string]: VoidFunction } = {};
export function createAnimation<T> ({ context, callback, onFinished, key = incrKey ++ }: CreateAnimationOps<T>) {
    if (aniMap[key]) {
        // 如果有就卸载之前的动画
        aniMap[key]();
    }
    function fun (detail: number) {
        const result = callback.apply(context, [detail]);
        if (result === false) {
            aniMap[key]();
            typeof onFinished === 'function' && onFinished();
        }
    }
    aniMap[key] = () => app.ticker.remove(fun, context);
    app.ticker.add(fun, context);
}

interface CreateTweenAnimationSequence {
    animation: (p: number, pv: number) => void,
    form?: number,
    to?: number,
    sep?: number,
    easing?: keyof typeof Easing,
    onFinished?: VoidFunction
    key?: string
}

// todo: 补间动画 工具类
export function createTweenAnimationSequence (opt: CreateTweenAnimationSequence) {
    const { animation, form = 0, to = 1, sep = 1, easing = 'easeInOutCubic', onFinished, key } = opt;

    createAnimation({
        key,
        callback (detail: number) {
            this.p += (detail * sep);
            this.p = Math.min(100, this.p);
            const pv = Easing[easing](this.p / 100);
            animation(form + (pv * (to - form)), pv);
            if (this.p === 100) {
                return false;
            }
        },
        context: {
            p: 0,
        },
        onFinished,
    });
}