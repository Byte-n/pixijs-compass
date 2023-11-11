const srouceData = {
    'Balanced': {
        'en': {
            'label': 'Balanced',
            'infos': ['Green Zone', 'A good brew is balanced, creamy, fruity, mouth-filling and tasty. Good job!'],
        },
        'ch': {
            'label': '平衡',
            'infos': ['适宜范围', '萃取状态不错，平衡，奶油般丝滑，水果调性，口感饱满'],
        },
    },
    'Aromatic': {
        'en': { 'label': 'Aromatic', 'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you use a coarser grind / shorter brew time and use more coffee'] },
        'ch': {
            'label': '芳香四溢',
            'infos': ['适宜范围', '萃取状态不错，试着增加研磨度 / 缩短萃取，或增加咖啡粉，可以使得咖啡口感更加平衡'],
        },
    },
    'Pleasing': {
        'en': {
            'label': 'Pleasing',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you use a coarser grind / shorter brew time and use more coffee'],
        },
        'ch': {
            'label': '口感愉悦',
            'infos': ['适宜范围', '萃取状态不错，试着增加研磨度 / 缩短萃取，或增加咖啡粉，可以使得咖啡口感更加平衡'],
        },
    },
    'Sweet': {
        'en': {
            'label': 'Sweet',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you use a coarser grind / shorter brew time and use more coffee'],
        },
        'ch': {
            'label': '甘甜轻盈',
            'infos': ['适宜范围', '萃取状态不错，试着增加研磨度 / 缩短萃取，或增加咖啡粉，可以使得咖啡口感更加平衡'],
        },
    },
    'Rich': {
        'en': {
            'label': 'Rich',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you use a coarser grind / shorter brew time and use more coffee'],
        },
        'ch': {
            'label': '极具丰富',
            'infos': ['适宜范围', '萃取状态不错，试着增加研磨度 / 缩短萃取，或增加咖啡粉，可以使得咖啡口感更加平衡'],
        },
    },
    'Luscious': {
        'en': {
            'label': 'Luscious',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you use a coarser grind / shorter brew time'],
        },
        'ch': {
            'label': '香甜过溢',
            'infos': ['适宜范围', '萃取状态不错，试着增加研磨度 / 减少萃取时间，以便找到更好的平衡口感呈现'],
        },
    },
    'Thick': {
        'en': {
            'label': 'Thick',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you use a coarser grind / shorter brew time'],
        },
        'ch': {
            'label': '醇厚粘稠',
            'infos': ['适宜范围', '萃取状态不错，试着增加研磨度 / 减少萃取时间，以便找到更好的平衡口感呈现'],
        },
    },
    'Robust': {
        'en': {
            'label': 'Robust',
            'infos': ['Green Zone', 'Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you increase the Brew Ratio by using less coffee'],
        }, 'ch': { 'label': '极具醇厚', 'infos': ['适宜范围', '萃取状态不错，试着减少咖啡粉量，拉高粉水比，降低过高的浓度。'] },
    },
    'Hefty': {
        'en': {
            'label': 'Hefty',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you increase the Brew Ratio by using less coffee'],
        }, 'ch': { 'label': '强劲有力', 'infos': ['适宜范围', '萃取状态不错，试着减少咖啡粉量，拉高粉水比，降低过高的浓度。'] },
    },
    'Heavy': {
        'en': {
            'label': 'Heavy',
            'infos': ['Green Zone', 'Your brew is good ,but you might find an even more balanced flavor if you increase the Brew Ratio by using less coffee'],
        }, 'ch': { 'label': '厚重十足', 'infos': ['适宜范围', '萃取状态不错，试着减少咖啡粉量，拉高粉水比，降低过高的浓度。'] },
    },
    'Strong': {
        'en': {
            'label': 'Strong',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you increase the Brew Ratio by using less coffee'],
        }, 'ch': { 'label': '浓厚刺激', 'infos': ['适宜范围', '萃取状态不错，试着减少咖啡粉量，拉高粉水比，降低过高的浓度。'] },
    },
    'Big': {
        'en': {
            'label': 'Big',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you use a fine grind / longer brew time and use less coffee'],
        },
        'ch': {
            'label': '口感复杂',
            'infos': ['适宜范围', '萃取状态不错，试着调细研磨 / 拉长萃取时间，或拉高水分比，口感会更加贴合平衡。'],
        },
    },
    'Sticky': {
        'en': {
            'label': 'Sticky',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you use a fine grind / longer brew time and use less coffee'],
        },
        'ch': {
            'label': '粘稠柔性',
            'infos': ['适宜范围', '萃取状态不错，试着调细研磨 / 拉长萃取时间，或拉高水分比，口感会更加贴合平衡。'],
        },
    },
    'Plump': {
        'en': {
            'label': 'Plump',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you use a fine grind / longer brew time and use less coffee'],
        },
        'ch': {
            'label': '丰满充实',
            'infos': ['适宜范围', '萃取状态不错，试着调细研磨 / 拉长萃取时间，或拉高水分比，口感会更加贴合平衡。'],
        },
    },
    'Substantial': {
        'en': {
            'label': 'Substantial',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you use a fine grind / longer brew time and use less coffee'],
        },
        'ch': {
            'label': '扎实稳固',
            'infos': ['适宜范围', '萃取状态不错，试着调细研磨 / 拉长萃取时间，或拉高水分比，口感会更加贴合平衡。'],
        },
    },
    'Buttery': {
        'en': {
            'label': 'Buttery',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you use a fine grind / longer brew time and use less coffee'],
        },
        'ch': {
            'label': '黄油触感',
            'infos': ['适宜范围', '萃取状态不错，试着调细研磨 / 拉长萃取时间，或拉高水分比，口感会更加贴合平衡。'],
        },
    },
    'Nuanced': {
        'en': {
            'label': 'Nuanced',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you use a fine grind / longer brew time and use less coffee'],
        },
        'ch': {
            'label': '整体微妙',
            'infos': ['适宜范围', '萃取状态不错，试着调细研磨 / 拉长萃取时间，或拉高水分比，口感会更加贴合平衡。'],
        },
    },
    'Soft': {
        'en': {
            'label': 'Soft',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you use a finer grind / longer brew time'],
        }, 'ch': { 'label': '柔顺温和', 'infos': ['适宜范围', '萃取状态不错，试着调细研磨 / 拉长萃取时间，口感会更加贴合平衡。'] },
    },
    'Transparent': {
        'en': {
            'label': 'Transparent',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you use a finer grind / longer brew time'],
        }, 'ch': { 'label': '轻易通透', 'infos': ['适宜范围', '萃取状态不错，试着调细研磨 / 拉长萃取时间，口感会更加贴合平衡。'] },
    },
    'Thin': {
        'en': {
            'label': 'Thin',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you decrease the Brew Ratio by using more coffee'],
        }, 'ch': { 'label': '稀薄空洞', 'infos': ['适宜范围', '萃取状态不错，试着拉低粉水比 / 增加咖啡粉，可以得到更好的平衡口感。'] },
    },
    'Gentle': {
        'en': {
            'label': 'Gentle',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you decrease the Brew Ratio by using more coffee'],
        }, 'ch': { 'label': '轻柔温和', 'infos': ['适宜范围', '萃取状态不错，试着拉低粉水比 / 增加咖啡粉，可以得到更好的平衡口感。'] },
    },
    'Delicate': {
        'en': {
            'label': 'Delicate',
            'infos': ['Green Zone', 'Your brew is good, but you might find an even more balanced flavor if you decrease the Brew Ratio by using more coffee'],
        }, 'ch': { 'label': '清淡温和', 'infos': ['适宜范围', '萃取状态不错，试着拉低粉水比 / 增加咖啡粉，可以得到更好的平衡口感。'] },
    },
    'Astringent': {
        'en': {
            'label': 'Astringent',
            'infos': ['Extract Less, Use More Coffee', 'Use a coarser grind and / shorter brew time to extract less.', 'Decrease the Brew Ratio by fixing the water weight and using more coffee OR by fixing the dose and using less water.'],
        },
        'ch': {
            'label': '生硬干涩',
            'infos': ['减少萃取物质，增加粉量', '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质。', '通过固定水的重量并使用更多的咖啡或通过固定好的粉量并使用更少的水量降低粉水比。'],
        },
    },
    'Dusty': {
        'en': {
            'label': 'Dusty',
            'infos': ['Extract Less, Use More Coffee', 'Use a coarser grind and / shorter brew time to extract less.', 'Decrease the Brew Ratio by fixing the water weight and using more coffee OR by fixing the dose and using less water.'],
        },
        'ch': {
            'label': '口感浑浊',
            'infos': ['减少萃取物质，增加粉量', '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质。', '通过固定水的重量并使用更多的咖啡或通过固定好的粉量并使用更少的水量降低粉水比。'],
        },
    },
    'Empty': {
        'en': {
            'label': 'Empty',
            'infos': ['Extract Less, Use More Coffee', 'Use a coarser grind and / shorter brew time to extract less.', 'Decrease the Brew Ratio by fixing the water weight and using more coffee OR by fixing the dose and using less water.'],
        },
        'ch': {
            'label': '寡淡无味',
            'infos': ['减少萃取物质，增加粉量', '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质。', '通过固定水的重量并使用更多的咖啡或通过固定好的粉量并使用更少的水量降低粉水比。'],
        },
    },
    'Powdery': {
        'en': {
            'label': 'powdery',
            'infos': ['Extract Less, Use More Coffee', 'Use a coarser grind and / shorter brew time to extract less.', 'Decrease the Brew Ratio by fixing the water weight and using more coffee OR by fixing the dose and using less water.'],
        },
        'ch': {
            'label': '粉状有型',
            'infos': ['减少萃取物质，增加粉量', '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质。', '通过固定水的重量并使用更多的咖啡或通过固定好的粉量并使用更少的水量降低粉水比。'],
        },
    },
    'Bitter': {
        'en': {
            'label': 'Bitter',
            'infos': ['Extract Less, Use More Coffee', 'Use a coarser grind and / shorter brew time to extract less.', 'Decrease the Brew Ratio by fixing the water weight and using more coffee OR by fixing the dose and using less water.'],
        },
        'ch': {
            'label': '焦苦难咽',
            'infos': ['减少萃取物质，增加粉量', '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质。', '通过固定水的重量并使用更多的咖啡或通过固定好的粉量并使用更少的水量降低粉水比。'],
        },
    },
    'Dry': {
        'en': {
            'label': 'Dry',
            'infos': ['Extract Less', 'Use a coarser grind and /or shorter brew time to extract less .'],
        }, 'ch': { 'label': '干涩咬舌', 'infos': ['使用较粗的研磨 / 或减少萃取时间以便减少萃取物质。'] },
    },
    'Intense': {
        'en': {
            'label': 'Intense',
            'infos': ['Extract Less', 'Use a coarser grind and /or shorter brew time to extract less .'],
        }, 'ch': { 'label': '尖锐刺激', 'infos': ['使用较粗的研磨 / 或减少萃取时间以便减少萃取物质'] },
    },
    'Severe': {
        'en': {
            'label': 'Severe',
            'infos': ['Extract Less', 'Use a coarser grind and /or shorter brew time to extract less .'],
        }, 'ch': { 'label': '刺激扎嘴', 'infos': ['使用较粗的研磨 / 或减少萃取时间以便减少萃取物质'] },
    },
    'Overwhelming': {
        'en': {
            'label': 'Overwhelming',
            'infos': ['Extract Less', 'Use a coarser grind and /or shorter brew time to extract less .'],
        }, 'ch': { 'label': '杂感凸显', 'infos': ['使用较粗的研磨 / 或减少萃取时间以便减少萃取物质'] },
    },
    'Harsh': {
        'en': {
            'label': 'Harsh',
            'infos': ['Use Less Coffee', 'Increase the Brew Ratio by fixing the water weight and using less coffee OR by fixing the dose and using more water.'],
        }, 'ch': { 'label': '扎舌咬喉', 'infos': ['试着减少粉水比（减少粉量和水量都可以）。'] },
    },
    'Soupy': {
        'en': {
            'label': 'Soupy',
            'infos': ['Use Less Coffee', 'Increase the Brew Ratio by fixing the water weight and using less coffee OR by fixing the dose and using more water.'],
        }, 'ch': { 'label': '粘稠醇厚', 'infos': ['试着减少粉水比（减少粉量和水量都可以）。'] },
    },
    'Bulky': {
        'en': {
            'label': 'Bulky',
            'infos': ['Extract More, Use Less Coffee', 'Use a finer grind and / or longer brew time to extract more.', 'Increase the Brew Ratio by fixing the water weight and using less coffee OR by fixing the dose and using more water.'],
        },
        'ch': {
            'label': '沉重呆板',
            'infos': ['增加萃取率，减少粉量。', '调细研磨/或拉长萃取时间，增加萃取率。', '拉高粉水比（增加水量或减少粉量）。'],
        },
    },
    'Savoury': {
        'en': {
            'label': 'Savoury',
            'infos': ['Extract More, Use Less Coffee', 'Use a finer grind and / or longer brew time to extract more.', 'Increase the Brew Ratio by fixing the water weight and using less coffee OR by fixing the dose and using more water.'],
        },
        'ch': {
            'label': '辛辣凸显',
            'infos': ['增加萃取率，减少粉量。', '调细研磨/或拉长萃取时间，增加萃取率。', '拉高粉水比（增加水量或减少粉量）。'],
        },
    },
    'Dull': {
        'en': {
            'label': 'Dull',
            'infos': ['Extract More, Use Less Coffee', 'Use a finer grind and / or longer brew time to extract more.', 'Increase the Brew Ratio by fixing the water weight and using less coffee OR by fixing the dose and using more water.'],
        },
        'ch': {
            'label': '乏味黯淡',
            'infos': ['增加萃取率，减少粉量。', '调细研磨/或拉长萃取时间，增加萃取率。', '拉高粉水比（增加水量或减少粉量）。'],
        },
    },
    'Quick Finish': {
        'en': {
            'label': 'QuickFinish',
            'infos': ['Extract More, Use Less Coffee', 'Use a finer grind and / or longer brew time to extract more.', 'Increase the Brew Ratio by fixing the water weight and using less coffee OR by fixing the dose and using more water.'],
        },
        'ch': {
            'label': '消散迅速',
            'infos': ['增加萃取率，减少粉量。', '调细研磨/或拉长萃取时间，增加萃取率。', '拉高粉水比（增加水量或减少粉量）。'],
        },
    },
    'Salty': {
        'en': {
            'label': 'Salty',
            'infos': ['Extract More, Use Less Coffee', 'Use a finer grind and / or longer brew time to extract more.', 'Increase the Brew Ratio by fixing the water weight and using less coffee OR by fixing the dose and using more water.'],
        },
        'ch': {
            'label': '咸味凸显',
            'infos': ['增加萃取率，减少粉量。', '调细研磨/或拉长萃取时间，增加萃取率。', '拉高粉水比（增加水量或减少粉量）。'],
        },
    },
    'Sour': {
        'en': {
            'label': 'Sour',
            'infos': ['Extract More, Use Less Coffee', 'Use a finer grind and / or longer brew time to extract more.', 'Increase the Brew Ratio by fixing the water weight and using less coffee OR by fixing the dose and using more water.'],
        },
        'ch': {
            'label': '酸味凸显',
            'infos': ['增加萃取率，减少粉量。', '调细研磨/或拉长萃取时间，增加萃取率。', '拉高粉水比（增加水量或减少粉量）。'],
        },
    },
    'Vegetal': {
        'en': {
            'label': 'Vegetal',
            'infos': ['Extract More, Use Less Coffee', 'Use a finer grind and / or longer brew time to extract more.', 'Increase the Brew Ratio by fixing the water weight and using less coffee OR by fixing the dose and using more water.'],
        },
        'ch': {
            'label': '蔬菜口感',
            'infos': ['增加萃取率，减少粉量。', '调细研磨/或拉长萃取时间，增加萃取率。', '拉高粉水比（增加水量或减少粉量）。'],
        },
    },
    'Nutty': {
        'en': {
            'label': 'Nutty',
            'infos': ['Extract More', 'Use a finer grind /or longer brew time to extract more.'],
        }, 'ch': { 'label': '木质坚果', 'infos': ['增加萃取率', '试着调细研磨，或拉长萃取时间以便萃取更多物质。'] },
    },
    'Bland': {
        'en': {
            'label': 'Bland',
            'infos': ['Extract More', 'Use a finer grind /or longer brew time to extract more.'],
        }, 'ch': { 'label': '寡淡无味', 'infos': ['增加萃取率', '试着调细研磨，或拉长萃取时间以便萃取更多物质。'] },
    },
    'Underwhelming': {
        'en': {
            'label': 'Underwhelming',
            'infos': ['Extract More', 'Use a finer grind /or longer brew time to extract more.'],
        }, 'ch': { 'label': '回味寡淡', 'infos': ['增加萃取率', '试着调细研磨，或拉长萃取时间以便萃取更多物质。'] },
    },
    'Watery': {
        'en': {
            'label': 'Watery',
            'infos': ['Extract More', 'Use a finer grind /or longer brew time to extract more.'],
        }, 'ch': { 'label': '寡淡无味', 'infos': ['增加萃取率', '试着调细研磨，或拉长萃取时间以便萃取更多物质。'] },
    },
    'Insipid': {
        'en': {
            'label': 'Insipid',
            'infos': ['Extract More', 'Use a finer grind /or longer brew time to extract more.'],
        }, 'ch': { 'label': '清淡如水', 'infos': ['增加萃取率', '试着调细研磨，或拉长萃取时间以便萃取更多物质。'] },
    },
    'Flimsy': {
        'en': {
            'label': 'Flimsy',
            'infos': ['Extract More', 'Use a finer grind /or longer brew time to extract more.'],
        }, 'ch': { 'label': '口感浅薄', 'infos': ['增加萃取率', '试着调细研磨，或拉长萃取时间以便萃取更多物质。'] },
    },
    'Tea-Like': {
        'en': {
            'label': 'Tea-Like',
            'infos': ['Extract More', 'Use a finer grind /or longer brew time to extract more.'],
        }, 'ch': { 'label': '清涩如茶', 'infos': ['增加萃取率', '试着调细研磨，或拉长萃取时间以便萃取更多物质。'] },
    },
    'Sparse': {
        'en': {
            'label': 'Sparse',
            'infos': ['Extract More', 'Use a finer grind /or longer brew time to extract more.'],
        }, 'ch': { 'label': '风味稀少', 'infos': ['增加粉量', '试着调细研磨，或拉长萃取时间以便萃取更多物质。'] },
    },
    'Slender': {
        'en': {
            'label': 'Slender',
            'infos': ['Use More Coffee', 'Decrease the Brew Ratio by fixing the water weight and using more coffee OR by fixing the dose and using less water.'],
        }, 'ch': { 'label': '口感稀薄', 'infos': ['增加粉量', '拉高粉水比（增加粉量或减少水量），拉高萃取率。'] },
    },
    'Faint': {
        'en': {
            'label': 'Faint',
            'infos': ['Use More Coffee', 'Decrease the Brew Ratio by fixing the water weight and using more coffee OR by fixing the dose and using less water.'],
        }, 'ch': { 'label': '触感不明', 'infos': ['增加粉量', '拉高粉水比（增加粉量或减少水量），拉高萃取率。'] },
    },
    'Muted': {
        'en': {
            'label': 'Muted',
            'infos': ['Use More Coffee', 'Decrease the Brew Ratio by fixing the water weight and using more coffee OR by fixing the dose and using less water.'],
        }, 'ch': { 'label': '口感沉闷', 'infos': ['增加粉量', '拉高粉水比（增加粉量或减少水量），拉高萃取率。'] },
    },
    'Fragile': {
        'en': {
            'label': 'Fragile',
            'infos': ['Use More Coffee', 'Decrease the Brew Ratio by fixing the water weight and using more coffee OR by fixing the dose and using less water.'],
        }, 'ch': { 'label': '支离破碎', 'infos': ['增加粉量', '拉高粉水比（增加粉量或减少水量），拉高萃取率。'] },
    },
    'Dilute': {
        'en': {
            'label': 'Dilute',
            'infos': ['Use More Coffee', 'Decrease the Brew Ratio by fixing the water weight and using more coffee OR by fixing the dose and using less water.'],
        }, 'ch': { 'label': '整体稀释', 'infos': ['增加粉量', '拉高粉水比（增加粉量或减少水量），拉高萃取率。'] },
    },
    'Limp': {
        'en': {
            'label': 'Limp',
            'infos': ['Use More Coffee', 'Decrease the Brew Ratio by fixing the water weight and using more coffee OR by fixing the dose and using less water.'],
        }, 'ch': { 'label': '柔软无力', 'infos': ['增加粉量', '拉高粉水比（增加粉量或减少水量），拉高萃取率。'] },
    },
    'Scrawny': {
        'en': {
            'label': 'Scrawny',
            'infos': ['Extract Less, Use More Coffee', 'Use a coarser grind and / shorter brew time to extract less.', 'Decrease the Brew Ratio by fixing the water weight and using more coffee OR by fixing the dose and using less water.'],
        },
        'ch': {
            'label': '木质主导',
            'infos': ['减少萃取物质，增加粉量', '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质。', '通过固定水的重量并使用更多的咖啡或通过固定好的粉量并使用更少的水量降低粉水比。'],
        },
    },
};

const labels = {
    'Balanced': {
        'label': '平衡',
        'infos': [
            '适宜范围',
            '萃取状态不错，平衡，奶油般丝滑，水果调性，口感饱满',
        ],
    },
    'Aromatic': {
        'label': '芳香四溢',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着增加研磨度 / 缩短萃取，或增加咖啡粉，可以使得咖啡口感更加平衡',
        ],
    },
    'Pleasing': {
        'label': '口感愉悦',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着增加研磨度 / 缩短萃取，或增加咖啡粉，可以使得咖啡口感更加平衡',
        ],
    },
    'Sweet': {
        'label': '甘甜轻盈',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着增加研磨度 / 缩短萃取，或增加咖啡粉，可以使得咖啡口感更加平衡',
        ],
    },
    'Rich': {
        'label': '极具丰富',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着增加研磨度 / 缩短萃取，或增加咖啡粉，可以使得咖啡口感更加平衡',
        ],
    },
    'Luscious': {
        'label': '香甜过溢',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着增加研磨度 / 减少萃取时间，以便找到更好的平衡口感呈现',
        ],
    },
    'Thick': {
        'label': '醇厚粘稠',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着增加研磨度 / 减少萃取时间，以便找到更好的平衡口感呈现',
        ],
    },
    'Robust': {
        'label': '极具醇厚',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着减少咖啡粉量，拉高粉水比，降低过高的浓度。',
        ],
    },
    'Hefty': {
        'label': '强劲有力',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着减少咖啡粉量，拉高粉水比，降低过高的浓度。',
        ],
    },
    'Heavy': {
        'label': '厚重十足',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着减少咖啡粉量，拉高粉水比，降低过高的浓度。',
        ],
    },
    'Strong': {
        'label': '浓厚刺激',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着减少咖啡粉量，拉高粉水比，降低过高的浓度。',
        ],
    },
    'Big': {
        'label': '口感复杂',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着调细研磨 / 拉长萃取时间，或拉高水分比，口感会更加贴合平衡。',
        ],
    },
    'Sticky': {
        'label': '粘稠柔性',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着调细研磨 / 拉长萃取时间，或拉高水分比，口感会更加贴合平衡。',
        ],
    },
    'Plump': {
        'label': '丰满充实',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着调细研磨 / 拉长萃取时间，或拉高水分比，口感会更加贴合平衡。',
        ],
    },
    'Substantial': {
        'label': '扎实稳固',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着调细研磨 / 拉长萃取时间，或拉高水分比，口感会更加贴合平衡。',
        ],
    },
    'Buttery': {
        'label': '黄油触感',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着调细研磨 / 拉长萃取时间，或拉高水分比，口感会更加贴合平衡。',
        ],
    },
    'Nuanced': {
        'label': '整体微妙',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着调细研磨 / 拉长萃取时间，或拉高水分比，口感会更加贴合平衡。',
        ],
    },
    'Soft': {
        'label': '柔顺温和',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着调细研磨 / 拉长萃取时间，口感会更加贴合平衡。',
        ],
    },
    'Transparent': {
        'label': '轻易通透',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着调细研磨 / 拉长萃取时间，口感会更加贴合平衡。',
        ],
    },
    'Thin': {
        'label': '稀薄空洞',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着拉低粉水比 / 增加咖啡粉，可以得到更好的平衡口感。',
        ],
    },
    'Gentle': {
        'label': '轻柔温和',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着拉低粉水比 / 增加咖啡粉，可以得到更好的平衡口感。',
        ],
    },
    'Delicate': {
        'label': '清淡温和',
        'infos': [
            '适宜范围',
            '萃取状态不错，试着拉低粉水比 / 增加咖啡粉，可以得到更好的平衡口感。',
        ],
    },
    'Astringent': {
        'label': '生硬干涩',
        'infos': [
            '减少萃取物质，增加粉量',
            '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质。',
            '通过固定水的重量并使用更多的咖啡或通过固定好的粉量并使用更少的水量降低粉水比。',
        ],
    },
    'Dusty': {
        'label': '口感浑浊',
        'infos': [
            '减少萃取物质，增加粉量',
            '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质。',
            '通过固定水的重量并使用更多的咖啡或通过固定好的粉量并使用更少的水量降低粉水比。',
        ],
    },
    'Empty': {
        'label': '寡淡无味',
        'infos': [
            '减少萃取物质，增加粉量',
            '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质。',
            '通过固定水的重量并使用更多的咖啡或通过固定好的粉量并使用更少的水量降低粉水比。',
        ],
    },
    'Powdery': {
        'label': '粉状有型',
        'infos': [
            '减少萃取物质，增加粉量',
            '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质。',
            '通过固定水的重量并使用更多的咖啡或通过固定好的粉量并使用更少的水量降低粉水比。',
        ],
    },
    'Bitter': {
        'label': '焦苦难咽',
        'infos': [
            '减少萃取物质，增加粉量',
            '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质。',
            '通过固定水的重量并使用更多的咖啡或通过固定好的粉量并使用更少的水量降低粉水比。',
        ],
    },
    'Dry': {
        'label': '干涩咬舌',
        'infos': [
            '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质。',
        ],
    },
    'Intense': {
        'label': '尖锐刺激',
        'infos': [
            '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质',
        ],
    },
    'Severe': {
        'label': '刺激扎嘴',
        'infos': [
            '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质',
        ],
    },
    'Overwhelming': {
        'label': '杂感凸显',
        'infos': [
            '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质',
        ],
    },
    'Harsh': {
        'label': '扎舌咬喉',
        'infos': [
            '试着减少粉水比（减少粉量和水量都可以）。',
        ],
    },
    'Soupy': {
        'label': '粘稠醇厚',
        'infos': [
            '试着减少粉水比（减少粉量和水量都可以）。',
        ],
    },
    'Bulky': {
        'label': '沉重呆板',
        'infos': [
            '增加萃取率，减少粉量。',
            '调细研磨/或拉长萃取时间，增加萃取率。',
            '拉高粉水比（增加水量或减少粉量）。',
        ],
    },
    'Savoury': {
        'label': '辛辣凸显',
        'infos': [
            '增加萃取率，减少粉量。',
            '调细研磨/或拉长萃取时间，增加萃取率。',
            '拉高粉水比（增加水量或减少粉量）。',
        ],
    },
    'Dull': {
        'label': '乏味黯淡',
        'infos': [
            '增加萃取率，减少粉量。',
            '调细研磨/或拉长萃取时间，增加萃取率。',
            '拉高粉水比（增加水量或减少粉量）。',
        ],
    },
    'Quick Finish': {
        'label': '消散迅速',
        'infos': [
            '增加萃取率，减少粉量。',
            '调细研磨/或拉长萃取时间，增加萃取率。',
            '拉高粉水比（增加水量或减少粉量）。',
        ],
    },
    'Salty': {
        'label': '咸味凸显',
        'infos': [
            '增加萃取率，减少粉量。',
            '调细研磨/或拉长萃取时间，增加萃取率。',
            '拉高粉水比（增加水量或减少粉量）。',
        ],
    },
    'Sour': {
        'label': '酸味凸显',
        'infos': [
            '增加萃取率，减少粉量。',
            '调细研磨/或拉长萃取时间，增加萃取率。',
            '拉高粉水比（增加水量或减少粉量）。',
        ],
    },
    'Vegetal': {
        'label': '蔬菜口感',
        'infos': [
            '增加萃取率，减少粉量。',
            '调细研磨/或拉长萃取时间，增加萃取率。',
            '拉高粉水比（增加水量或减少粉量）。',
        ],
    },
    'Nutty': {
        'label': '木质坚果',
        'infos': [
            '增加萃取率',
            '试着调细研磨，或拉长萃取时间以便萃取更多物质。',
        ],
    },
    'Bland': {
        'label': '寡淡无味',
        'infos': [
            '增加萃取率',
            '试着调细研磨，或拉长萃取时间以便萃取更多物质。',
        ],
    },
    'Underwhelming': {
        'label': '回味寡淡',
        'infos': [
            '增加萃取率',
            '试着调细研磨，或拉长萃取时间以便萃取更多物质。',
        ],
    },
    'Watery': {
        'label': '寡淡无味',
        'infos': [
            '增加萃取率',
            '试着调细研磨，或拉长萃取时间以便萃取更多物质。',
        ],
    },
    'Insipid': {
        'label': '清淡如水',
        'infos': [
            '增加萃取率',
            '试着调细研磨，或拉长萃取时间以便萃取更多物质。',
        ],
    },
    'Flimsy': {
        'label': '口感浅薄',
        'infos': [
            '增加萃取率',
            '试着调细研磨，或拉长萃取时间以便萃取更多物质。',
        ],
    },
    'Tea-Like': {
        'label': '清涩如茶',
        'infos': [
            '增加萃取率',
            '试着调细研磨，或拉长萃取时间以便萃取更多物质。',
        ],
    },
    'Sparse': {
        'label': '风味稀少',
        'infos': [
            '增加粉量',
            '试着调细研磨，或拉长萃取时间以便萃取更多物质。',
        ],
    },
    'Slender': {
        'label': '口感稀薄',
        'infos': [
            '增加粉量',
            '拉高粉水比（增加粉量或减少水量），拉高萃取率。',
        ],
    },
    'Faint': {
        'label': '触感不明',
        'infos': [
            '增加粉量',
            '拉高粉水比（增加粉量或减少水量），拉高萃取率。',
        ],
    },
    'Muted': {
        'label': '口感沉闷',
        'infos': [
            '增加粉量',
            '拉高粉水比（增加粉量或减少水量），拉高萃取率。',
        ],
    },
    'Fragile': {
        'label': '支离破碎',
        'infos': [
            '增加粉量',
            '拉高粉水比（增加粉量或减少水量），拉高萃取率。',
        ],
    },
    'Dilute': {
        'label': '整体稀释',
        'infos': [
            '增加粉量',
            '拉高粉水比（增加粉量或减少水量），拉高萃取率。',
        ],
    },
    'Limp': {
        'label': '柔软无力',
        'infos': [
            '增加粉量',
            '拉高粉水比（增加粉量或减少水量），拉高萃取率。',
        ],
    },
    'Scrawny': {
        'label': '木质主导',
        'infos': [
            '减少萃取物质，增加粉量',
            '使用较粗的研磨 / 或减少萃取时间以便减少萃取物质。',
            '通过固定水的重量并使用更多的咖啡或通过固定好的粉量并使用更少的水量降低粉水比。',
        ],
    },
};
export default {
    labels,
    labelsList: Object.values(labels),
    tip: {
        'en': {
            'label': '',
            'infos': ['Rotate the Compass to Select', 'Rotate the compass wheel to select a flavour you taste in your coffee, or click on the flavour note directly.'],
        },
        'ch': {
            'label': '',
            'infos': ['旋转罗盘旋转', '旋转罗盘轮来选择你想要的咖啡口味，或者直接点击味道说明。'],
        },
    },
};
export type Label = typeof srouceData.Aromatic.ch