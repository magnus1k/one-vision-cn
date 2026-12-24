
const elements = {
    '0': {
        'name': '无',
        'icon': 'img/icons/icon-blank.png',
        'icon-crop': 'img/icons/icon-blank.png',
        'res': ''
    },
    '1': {
        'name': '风',
        'icon': 'img/icons/element-air.png',
        'icon-crop': 'img/icons/element-air-crop.png',
        'res': 'resair'
    },
    '2': {
        'name': '土',
        'icon': 'img/icons/element-earth.png',
        'icon-crop': 'img/icons/element-earth-crop.png',
        'res': 'resea'
    },
    '3': {
        'name': '雷',
        'icon': 'img/icons/element-lightning.png',
        'icon-crop': 'img/icons/element-lightning-crop.png',
        'res': 'reslghtn'
    },
    '4': {
        'name': '水',
        'icon': 'img/icons/element-water.png',
        'icon-crop': 'img/icons/element-water-crop.png',
        'res': 'reswtr'
    },
    '5': {
        'name': '火',
        'icon': 'img/icons/element-fire.png',
        'icon-crop': 'img/icons/element-fire-crop.png',
        'res': 'resfire'
    },
    '6': {
        'name': '冰',
        'icon': 'img/icons/element-ice.png',
        'icon-crop': 'img/icons/element-ice-crop.png',
        'res': 'resice'
    },
    '7': {
        'name': '光',
        'icon': 'img/icons/element-light.png',
        'icon-crop': 'img/icons/element-light-crop.png',
        'res': 'reslght'
    },
    '8': {
        'name': '暗',
        'icon': 'img/icons/element-dark.png',
        'icon-crop': 'img/icons/element-dark-crop.png',
        'res': 'resdark'
    },
    '9': {
        'name': '龙语魔法',
        'icon': 'img/icons/element-dark.png',
        'icon-crop': 'img/icons/element-dark-crop.png',
        'res': ''
    },
    '10': {
        'name': '死灵魔法',
        'icon': 'img/icons/element-dark.png',
        'icon-crop': 'img/icons/element-dark-crop.png',
        'res': ''
    },
    '12': {
        'name': '武技',
        'icon': 'img/icons/element-dark.png',
        'icon-crop': 'img/icons/element-dark-crop.png',
        'res': ''
    },
};

const classTypes = {
    'B': {
        'name': '基础人型职业',
        'class': 'basic'
    },
    'A': {
        'name': '进阶人型职业',
        'class': 'advanced'
    },
    'S': {
        'name': '特殊人型职业',
        'class': 'special'
    },
    'D': {
        'name': '亚人职业',
        'class': 'demi'
    },
    'M': {
        'name': '魔物职业',
        'class': 'monster'
    },
    'U': {
        'name': '固有职业',
        'class': 'special'
    }
};

const races = {
    '0': {
        'name': '无',
        'icon': 'img/icons/icon-blank.png',
        'res': ''
    },
    '2': {
        'name': '人类',
        'icon': 'img/icons/damage-human.png',
        'res': 'reshum'
    },
    '4': {
        'name': '魔兽',
        'icon': 'img/icons/damage-beast.png',
        'res': 'resbst'
    },
    '6': {
        'name': '爬虫',
        'icon': 'img/icons/damage-reptile.png',
        'res': 'resrep'
    },
    '8': {
        'name': '龙族',
        'icon': 'img/icons/damage-dragon.png',
        'res': 'resdrg'
    },
    '10': {
        'name': '圣灵',
        'icon': 'img/icons/damage-divine.png',
        'res': 'resdiv'
    },
    '12': {
        'name': '恶魔',
        'icon': 'img/icons/damage-umbra.png',
        'res': 'resum'
    },
    '14': {
        'name': '精灵',
        'icon': 'img/icons/damage-faerie.png',
        'res': 'resfae'
    },
    '16': {
        'name': '死灵',
        'icon': 'img/icons/damage-phantom.png',
        'res': 'resph'
    },
    '18': {
        'name': '魔像',
        'icon': 'img/icons/damage-golem.png',
        'res': 'resgol'
    },
    '38': {
        'name': '未知',
        'icon': 'img/icons/icon-unknown.png',
        'res': ''
    }
};

const alignments = {
    '0': '未知',
    '1': '秩序 (L)',
    '2': '中立 (N)',
    '3': '混沌 (C)'
};

const clans = {
    '0': {
        'name': '未知'
    },
    '1': {
        'name': '沃利斯塔'
    },
    '2': {
        'name': '加尔加斯坦'
    },
    '3': {
        'name': '巴克拉姆'
    },
    '4': {
        'name': '泽诺比亚'
    },
    '5': {
        'name': '罗迪斯'
    },
    '6': {
        'name': '博尔莫卡'
    },
    '7': {
        'name': '巴尔博埃德'
    }
};

const statBonusGeneric = {
    'human1': {
        'hp': 8,
        'mp': -8,
        'str': 4,
        'vit': 4,
        'dex': 0,
        'agi': 0,
        'avd': 0,
        'int': -4,
        'mnd': -4,
        'res': -2
    },
    'human2': {
        'hp': 0,
        'mp': -8,
        'str': 0,
        'vit': 0,
        'dex': 6,
        'agi': 6,
        'avd': 6,
        'int': -4,
        'mnd': -4,
        'res': -2
    },
    'human3': {
        'hp': -8,
        'mp': 8,
        'str': -2,
        'vit': -2,
        'dex': -2,
        'agi': -4,
        'avd': 0,
        'int': 4,
        'mnd': 4,
        'res': 2
    },
    'monster1': {
        'hp': 0,
        'mp': 0,
        'str': 6,
        'vit': -2,
        'dex': 2,
        'agi': 0,
        'avd': -8,
        'int': 0,
        'mnd': 0,
        'res': -2
    },
    'monster2': {
        'hp': 8,
        'mp': 0,
        'str': 0,
        'vit': 6,
        'dex': -4,
        'agi': -8,
        'avd': -8,
        'int': 0,
        'mnd': 0,
        'res': 2
    },
    'monster3': {
        'hp': -8,
        'mp': 0,
        'str': -2,
        'vit': -2,
        'dex': 6,
        'agi': 4,
        'avd': 4,
        'int': 0,
        'mnd': 0,
        'res': -2
    }
};

const damageTypes = {
    '0': {
        'name': '无',
        'icon': 'img/icons/icon-blank.png',
        'res': ''
    },
    '1': {
        'name': '打击',
        'icon': 'img/icons/damage-crush.png',
        'res': 'rescr'
    },
    '2': {
        'name': '斩击',
        'icon': 'img/icons/damage-slash.png',
        'res': 'ressl'
    },
    '3': {
        'name': '贯通',
        'icon': 'img/icons/damage-pierce.png',
        'res': 'resprc'
    },
    '4': {
        'name': '百分比',
        'icon': 'img/icons/damage-percentage.png',
        'res': ''
    },
    '5': {
        'name': '直接',
        'icon': 'img/icons/damage-raw.png',
        'res': ''
    },
    '6': {
        'name': '无属性',
        'icon': 'img/icons/damage-void.png',
        'res': ''
    }
};

const itemTypes = {
    '32': {
        'name': '消耗品',
        'icon': 'img/icons/item-consumable.png'
    },
    '33': {
        'name': '财宝',
        'icon': 'img/icons/item-treasure.png'
    },
    '34': {
        'name': '魔法书/卷轴',
        'icon': 'img/icons/item-arcana.png'
    },
    '35': {
        'name': '转职证',
        'icon': 'img/icons/item-classmark.png'
    },
    '36': {
        'name': '合成材料',
        'icon': 'img/icons/item-material.png'
    },
    '37': {
        'name': '合成书',
        'icon': 'img/icons/item-recipe.png'
    },
    '161': {
        'name': '格斗',
        'icon1': 'img/icons/equip-claw.png',
        'icon2': 'img/icons/equip-claw.png'
    },
    '162': {
        'name': '短剑',
        'icon1': 'img/icons/equip-dagger.png',
        'icon2': 'img/icons/equip-dagger.png'
    },
    '163': {
        'name': '单手剑',
        'icon1': 'img/icons/equip-sword1h.png',
        'icon2': 'img/icons/equip-sword1hb.png'
    },
    '164': {
        'name': '双手剑',
        'icon1': 'img/icons/equip-sword2h.png',
        'icon2': 'img/icons/equip-sword2h.png'
    },
    '165': {
        'name': '斧',
        'icon1': 'img/icons/equip-axe1h.png',
        'icon2': 'img/icons/equip-axe2h.png'
    },
    '167': {
        'name': '枪',
        'icon1': 'img/icons/equip-spear1h.png',
        'icon2': 'img/icons/equip-spear2h.png'
    },
    '168': {
        'name': '锤',
        'icon1': 'img/icons/equip-hammer1h.png',
        'icon2': 'img/icons/equip-hammer2h.png'
    },
    '170': {
        'name': '单手刀',
        'icon1': 'img/icons/equip-katana1h.png',
        'icon2': 'img/icons/equip-katana1h.png'
    },
    '171': {
        'name': '双手刀',
        'icon1': 'img/icons/equip-katana2h.png',
        'icon2': 'img/icons/equip-katana2h.png'
    },
    '172': {
        'name': '法杖',
        'icon1': 'img/icons/equip-cudgel1h.png',
        'icon2': 'img/icons/equip-cudgel2h.png'
    },
    '174': {
        'name': '鞭',
        'icon1': 'img/icons/equip-whip.png',
        'icon2': 'img/icons/equip-whip.png'
    },
    '175': {
        'name': '魔法书',
        'icon1': 'img/icons/equip-spellbook.png',
        'icon2': 'img/icons/equip-spellbook.png'
    },
    '176': {
        'name': '乐器',
        'icon1': 'img/icons/equip-instrument.png',
        'icon2': 'img/icons/equip-instrument.png'
    },
    '177': {
        'name': '投掷/随身武器',
        'icon1': 'img/icons/equip-sidearm.png',
        'icon2': 'img/icons/equip-throwing.png'
    },
    '178': {
        'name': '弓',
        'icon1': 'img/icons/equip-bow1h.png',
        'icon2': 'img/icons/equip-bow2h.png'
    },
    '179': {
        'name': '弩',
        'icon1': 'img/icons/equip-crossbow2h.png',
        'icon2': 'img/icons/equip-crossbow1h.png'
    },
    '180': {
        'name': '火枪',
        'icon1': 'img/icons/equip-fusil1h.png',
        'icon2': 'img/icons/equip-fusil2h.png'
    },
    '245': {
        'name': '投掷器',
        'icon1': 'img/icons/equip-lobber.png',
        'icon2': 'img/icons/equip-lobber.png'
    },
    '261': {
        'name': '固有近战',
        'icon1': 'img/icons/equip-unarmed.png',
        'icon2': 'img/icons/equip-unarmed.png'
    },
    '277': {
        'name': '固有远程',
        'icon1': 'img/icons/equip-throw.png',
        'icon2': 'img/icons/equip-throw.png'
    },
    '290': {
        'name': '固有近战',
        'icon1': 'img/icons/equip-unarmed.png',
        'icon2': 'img/icons/equip-unarmed.png'
    },
    '291': {
        'name': '固有远程',
        'icon1': 'img/icons/equip-throw.png',
        'icon2': 'img/icons/equip-throw.png'
    },
    '345': {
        'name': '固有投掷器',
        'icon1': 'img/icons/equip-lobber.png',
        'icon2': 'img/icons/equip-lobber.png'
    },
    '182': {
        'name': '盾',
        'iconc': 'img/icons/equip-shieldcloth.png',
        'iconl': 'img/icons/equip-shieldlight.png',
        'iconh': 'img/icons/equip-shieldheavy.png'
    },
    '23': {
        'name': '头盔',
        'iconc': 'img/icons/equip-helmcloth.png',
        'iconl': 'img/icons/equip-helmlight.png',
        'iconh': 'img/icons/equip-helmheavy.png',
        'iconm': 'img/icons/equip-helmmage.png',
        'icona': 'img/icons/equip-helmsniper.png'
    },
    '24': {
        'name': '身体防具',
        'iconc': 'img/icons/equip-armorcloth.png',
        'iconl': 'img/icons/equip-armorlight.png',
        'iconh': 'img/icons/equip-armorheavy.png',
        'iconm': 'img/icons/equip-armormage.png',
        'icona': 'img/icons/equip-armorlight.png'
    },
    '25': {
        'name': '护手',
        'iconc': 'img/icons/equip-armcloth.png',
        'iconl': 'img/icons/equip-armlight.png',
        'iconh': 'img/icons/equip-armheavy.png',
        'iconm': 'img/icons/equip-armmage.png',
        'icona': 'img/icons/equip-armsniper.png',
        'icond': 'img/icons/equip-armhealer.png'
    },
    '27': {
        'name': '护腿',
        'iconc': 'img/icons/equip-legcloth.png',
        'iconl': 'img/icons/equip-leglight.png',
        'iconh': 'img/icons/equip-legheavy.png',
        'iconm': 'img/icons/equip-legmage.png',
        'icona': 'img/icons/equip-legsniper.png',
        'icond': 'img/icons/equip-leghealer.png'
    },
    '29': {
        'name': '饰品',
        'icon': 'img/icons/equip-jewelry.png',
        'icona': 'img/icons/equip-jewelry.png'
    }
};

const armorTypes = {
    'c': {
        'name': '布甲'
    },
    'l': {
        'name': '轻甲'
    },
    'h': {
        'name': '重甲'
    },
    'm': {
        'name': '法师'
    },
    'a': {
        'name': '狙击'
    },
    'd': {
        'name': '治疗'
    }
};

const attackType = {
    '1': {
        'name': '直接'
    },
    '2': {
        'name': '直线'
    },
    '11': {
        'name': '直射'
    },
    '12': {
        'name': '抛物线'
    },
    '15': {
        'name': '直线首发'
    },
    '24': {
        'name': '投掷道具'
    },
    '25': {
        'name': '直线射击'
    }
};

const itemSets = [
    {
        'id': 1,
        'name': '军团',
        'short': 'LG',
        'active': 0,
        'passive': 190,
        'description': '<b>套装效果：</b><br/><small><i>（需装备至少3件套装）</i></small><br/><p>装备者不会被敌人直接攻击，除非其是场上最后一名存活单位</p>',
        'color': 'yellow'
    },
    {
        'id': 2,
        'name': '食人魔',
        'short': 'OG',
        'active': 0,
        'passive': 195,
        'description': '<b>套装效果：</b><br/><small><i>（需装备至少3件套装）</i></small><br/><p>装备者获得<b>物理攻击</b>与<b>魔法攻击</b> 1.2倍加成，以及<b>物理防御</b>与<b>魔法防御</b> 1.5倍加成</p>',
        'color': 'black'
    },
    {
        'id': 3,
        'name': '暗影大师',
        'short': 'SM',
        'active': 277,
        'passive': 0,
        'description': '<b>套装效果：</b><br/><small><i>（需装备至少3件套装）</i></small><br/><p>装备者可使用主动技能<b>恶行 (Evil Deeds)</b></p>',
        'color': 'purple'
    },
    {
        'id': 4,
        'name': '狙击手',
        'short': 'SP',
        'active': 0,
        'passive': 200,
        'description': '<b>套装效果：</b><br/><small><i>（需装备至少3件套装）</i></small><br/><p>装备者获得<b>远程物理攻击</b> 1.3倍加成</p>',
        'color': 'green'
    },
    {
        'id': 5,
        'name': '屠龙者',
        'short': 'DS',
        'active': 312,
        'passive': 0,
        'description': '<b>套装效果：</b><br/><small><i>（需装备至少3件套装）</i></small><br/><p>装备者可使用主动技能<b>屠龙 (Dragonslayer)</b></p>',
        'color': 'red'
    }
];

const abilityRangeType = {
    '0': {
        'name': '—'
    },
    '1': {
        'name': '直接'
    },
    '2': {
        'name': '直线'
    },
    '3': {
        'name': '间接'
    },
    '4': {
        'name': '间接'
    },
    '5': {
        'name': '间接'
    },
    '6': {
        'name': '自身'
    },
    '7': {
        'name': '特殊'
    },
    '10': {
        'name': '自身周围'
    },
    '11': {
        'name': '扇形'
    },
    '12': {
        'name': '间接'
    },
    '14': {
        'name': '全体敌人'
    },
    '16': {
        'name': '地面'
    }
};

const abilityTargeting = {
    '0': '—',
    '1': '自身、敌人',
    '2': '自身、友军',
    '3': '存活单位',
    '4': '—',
    '5': '友军、敌人',
    '6': '敌人',
    '7': '友军',
    '8': '除自身外的存活单位',
    '9': '浮空单位',
    '10': '不死族',
    '11': '假死不死族',
    '12': '正面相对、视线无遮挡且未装备盾牌的敌人',
    '13': '人类',
    '14': '魔兽',
    '15': '爬虫',
    '16': '龙族',
    '17': '圣灵',
    '18': '恶魔',
    '19': '精灵',
    '20': '死灵',
    '21': '魔像',
    '22': '战斗不能',
    '23': '仅限男性',
    '24': '战斗不能、假死',
    '25': '无障碍物',
    '26': '全部',
    '27': '僵尸',
    '28': '骷髅、幽灵'
};

const statusEffects = {
    '1': {
        'name': 'HP伤害'
    },
    '2': {
        'name': '恢复HP'
    },
    '3': {
        'name': '战斗不能'
    },
    '4': {
        'name': 'MP伤害'
    },
    '5': {
        'name': '恢复MP'
    },
    '6': {
        'name': 'MP归零'
    },
    '7': {
        'name': '—'
    },
    '8': {
        'name': 'TP伤害'
    },
    '9': {
        'name': '恢复TP'
    },
    '10': {
        'name': 'TP归零'
    },
    '11': {
        'name': '—'
    },
    '12': {
        'name': '延迟RT'
    },
    '13': {
        'name': 'RT归零（立即行动）'
    },
    '14': {
        'name': '重置RT倒计时至起点'
    },
    '15': {
        'name': '—'
    },
    '16': {
        'name': '改变朝向'
    },
    '17': {
        'name': '除灵'
    },
    '18': {
        'name': '附加',
        '0': {
            'name': '战斗不能',
            'effect': '战斗不能的单位在倒计时归零时会失去1颗心'
        },
        '1': {
            'name': '阵亡',
            'effect': '阵亡的单位已失去全部3颗心，无法再出战'
        },
        '2': {
            'name': '假死',
            'effect': '假死的不死族单位在倒计时归零后会自动复活'
        },
        '3': {
            'name': '濒死',
            'effect': '单位HP处于极低状态'
        },
        '4': {
            'name': '睡眠',
            'effect': '睡眠中的单位轮到回合时无法移动或行动<p><small><i>受到伤害会解除睡眠</i></small></p>'
        },
        '5': {
            'name': '魅惑',
            'effect': '单位会像敌方阵营一样行动<p><small><i>受到伤害会解除魅惑</i></small></p>'
        },
        '6': {
            'name': '蛊惑',
            'effect': '单位会像敌方阵营一样行动，且每回合降低少量忠诚度<p><small><i>与魅惑不同，受到伤害不会解除蛊惑</i></small></p>'
        },
        '7': {
            'name': '挥霍',
            'effect': '玩家无法控制该单位，且每回合损失一定数量的Goth'
        },
        '8': {
            'name': '猜疑',
            'effect': '玩家无法控制该单位，会远离友军并拒绝支援<br>攻击与投射魔法回避提升 ' + Math.abs(accuracyScaling[1].defender.prnoia) + '%<br>魔法回避降低 ' + Math.abs(accuracyScaling[21].defender.prnoia) + '%'
        },
        '9': {
            'name': '麻痹',
            'effect': '除主动技能外的任何行动有50%几率失败<br>攻击与投射魔法回避降低 ' + Math.abs(accuracyScaling[1].defender.stn) + '%<p><small><i>禁用反击、心眼与先制攻击</i></small></p>'
        },
        '10': {
            'name': '沉默',
            'effect': '沉默的单位无法施放魔法<p><small><i>魔法、死灵魔法与武技指令集中的能力均视为魔法</i></small></p><p><small><i>装备附带的魔法仍可使用</i></small></p>'
        },
        '11': {
            'name': '石化',
            'effect': '石化的单位轮到回合时无法移动或行动<br>攻击与魔法抗性提升 ' + Math.abs(damageScaling[1].defender.ptrfy) + '%',
            'sharedEffect': '攻击与魔法抗性提升 ' + Math.abs(damageScaling[1].defender.ptrfy) + '%',
            'bonus': 'ptrfy'
        },
        '12': {
            'name': '束缚',
            'effect': '无法移动</br><p><small><i>被束缚的单位仍可被击退或通过其他手段位移</i></small></p>'
        },
        '13': {
            'name': '禁锢',
            'effect': '无法执行行动（主动技能除外）<p><small><i>会覆盖束缚状态</i></small></p>'
        },
        '14': {
            'name': '时停',
            'effect': '单位的RT倒计时停止，无法轮到其回合<p><small><i>会覆盖束缚与禁锢状态</i></small></p><p><small><i>单位仍可触发反击、心眼与先制攻击</i></small></p>'
        },
        '15': {
            'name': '中毒',
            'effect': '每50 RT受到固定数值的伤害</br><p><small><i>中毒单位免疫睡眠，且中毒伤害会解除魅惑</i></small></p>'
        },
        '16': {
            'name': '中毒',
            'effect': '每50 RT受到固定数值的伤害</br><p><small><i>中毒单位免疫睡眠，且中毒伤害会解除魅惑</i></small></p>'
        },
        '17': {
            'name': '移动降低',
            'effect': '移动力降低1'
        },
        '18': {
            'name': '沉重',
            'effect': '上下跳跃力降至1且禁用飞行</br>攻击与投射魔法回避降低 ' + Math.abs(accuracyScaling[1].defender.ldn) + '%'
        },
        '19': {
            'name': 'HP上限降低',
            'effect': '最大HP降低20%'
        },
        '20': {
            'name': 'MP上限降低',
            'effect': '最大MP降低20%'
        },
        '21': {
            'name': '诅咒',
            'effect': '最大HP/MP降低20%，并暂时将幸运(LUK)降至最低值<p><small><i>禁用反击、心眼与先制攻击</i></small></p>'
        },
        '22': {
            'name': '恐惧',
            'effect': '物理攻击、物理防御、魔法攻击、魔法防御、ATK与DEF降低15%'
        },
        '23': {
            'name': '加速',
            'effect': '单位的RT倒计时加快50%'
        },
        '24': {
            'name': '减速',
            'effect': '单位的RT倒计时减慢50%'
        },
        '25': {
            'name': '—'
        },
        '26': {
            'name': '轻盈',
            'effect': '单位移动时无视高度差'
        },
        '27': {
            'name': '水上行走',
            'effect': '单位可在水面行走与停留且无惩罚'
        },
        '28': {
            'name': '—'
        },
        '29': {
            'name': '熔岩行走',
            'effect': '单位可在熔岩行走与停留且无惩罚'
        },
        '30': {
            'name': '瞬移',
            'effect': '单位移动时无视高度差与物理障碍<p><small><i>仍会被壁垒光环阻挡</i></small></p>'
        },
        '31': {
            'name': '浮空',
            'effect': '单位无视陷阱，可无惩罚走过水面，基础跳跃设为 2&#8593;/4&#8595;，且视为处于 +1 高度'
        },
        '32': {
            'name': '飞行',
            'effect': '单位移动时无视高度差与所有障碍'
        },
        '33': {
            'name': '再生',
            'effect': '每50 RT恢复固定数值的HP'
        },
        '34': {
            'name': '反伤光环',
            'effect': '伤害抗性降低 ' + Math.abs(damageScaling[1].defender.pnra) + '%，并将部分受到的伤害反弹给攻击者',
            'sharedEffect': '伤害抗性降低 ' + Math.abs(damageScaling[1].defender.pnra) + '%',
            'bonus': 'pnra'
        },
        '35': {
            'name': '物理无效',
            'effect': '单位无视一次非魔法效果（无论有益或有害）<p><small><i>魔法、死灵魔法与武技指令集中的能力均视为魔法</i></small></p>'
        },
        '36': {
            'name': '魔法无效',
            'effect': '单位无视一次魔法效果（无论有益或有害）<p><small><i>魔法、死灵魔法与武技指令集中的能力均视为魔法</i></small></p>'
        },
        '37': {
            'name': '圣域',
            'effect': '不死族单位无法停留在自身相邻格'
        },
        '38': {
            'name': '破阵',
            'effect': '单位移动时无视壁垒光环'
        },
        '39': {
            'name': '强击',
            'effect': '物理攻击伤害加成提升 ' + Math.abs(damageScaling[1].attacker.strngthn) + '%',
            'group': 'damage',
            'bonus': 'strngthn'
        },
        '40': {
            'name': '虚弱',
            'effect': '物理攻击伤害加成降低 ' + Math.abs(damageScaling[1].attacker.wkn) + '%',
            'group': 'damage',
            'bonus': 'wkn'
        },
        '41': {
            'name': '魔力强化',
            'effect': '魔法伤害加成提升 ' + Math.abs(damageScaling[37].attacker.spllcrft) + '%',
            'group': 'damage',
            'bonus': 'spllcrft'
        },
        '42': {
            'name': '魔力衰弱',
            'effect': '魔法伤害加成降低 ' + Math.abs(damageScaling[37].attacker.fblmnd) + '%',
            'group': 'damage',
            'bonus': 'fblmnd'
        },
        '43': {
            'name': '治疗强化',
            'effect': '魔法治疗量提升 ' + Math.abs(healingScaling[1].attacker.healcr) + '%<p><small><i>仅对非百分比、非固定数值的治疗生效</i></small></p>'
        },
        '44': {
            'name': '治疗衰弱',
            'effect': '魔法治疗量降低 ' + Math.abs(healingScaling[1].attacker.spoilh) + '%<p><small><i>仅对非百分比、非固定数值的治疗生效</i></small></p>'
        },
        '45': {
            'name': '坚固',
            'effect': '物理抗性提升 ' + Math.abs(damageScaling[1].defender.frtfy) + '%',
            'group': 'defense',
            'bonus': 'frtfy'
        },
        '46': {
            'name': '破甲',
            'effect': '物理抗性降低 ' + Math.abs(damageScaling[1].defender.brch) + '%',
            'group': 'defense',
            'bonus': 'brch'
        },
        '47': {
            'name': '魔防强化',
            'effect': '魔法抗性提升 ' + Math.abs(damageScaling[37].defender.rslnt) + '%',
            'group': 'defense',
            'bonus': 'rslnt'
        },
        '48': {
            'name': '魔防破坏',
            'effect': '魔法抗性降低 ' + Math.abs(damageScaling[37].defender.rptr) + '%',
            'group': 'defense',
            'bonus': 'rptr'
        },
        '49': {
            'name': '精准',
            'effect': '命中率提升 ' + Math.abs(accuracyScaling[1].attacker.prcsn) + '%'
        },
        '50': {
            'name': '致盲',
            'effect': '命中率降低 ' + Math.abs(accuracyScaling[1].attacker.blnd) + '%'
        },
        '51': {
            'name': '已移除',
            'effect': '远程命中率提升50%'
        },
        '52': {
            'name': '已移除',
            'effect': '远程命中率降低50%'
        },
        '53': {
            'name': '魔法命中提升',
            'effect': '魔法命中率提升 ' + Math.abs(accuracyScaling[21].attacker.spllstrk) + '%'
        },
        '54': {
            'name': '魔法命中降低',
            'effect': '魔法命中率降低 ' + Math.abs(accuracyScaling[21].attacker.spllslp) + '%'
        },
        '55': {
            'name': '回避提升',
            'effect': '回避率提升 ' + Math.abs(accuracyScaling[1].defender.ddg) + '%'
        },
        '56': {
            'name': '回避降低',
            'effect': '回避率降低 ' + Math.abs(accuracyScaling[1].defender.stggr) + '%'
        },
        '57': {
            'name': '魔法回避提升',
            'effect': '魔法回避率提升 ' + Math.abs(accuracyScaling[21].defender.wrd) + '%'
        },
        '58': {
            'name': '魔法回避降低',
            'effect': '魔法回避率降低 ' + Math.abs(accuracyScaling[21].defender.dzd) + '%'
        },
        '59': {
            'name': '附风',
            'effect': '物理攻击附加25%额外风属性伤害<p><small><i>该伤害可提升属性强化等级，但不受其他加成影响</i></small></p>'
        },
        '60': {
            'name': '附土',
            'effect': '物理攻击附加25%额外土属性伤害<p><small><i>该伤害可提升属性强化等级，但不受其他加成影响</i></small></p>'
        },
        '61': {
            'name': '附雷',
            'effect': '物理攻击附加25%额外雷属性伤害<p><small><i>该伤害可提升属性强化等级，但不受其他加成影响</i></small></p>'
        },
        '62': {
            'name': '附水',
            'effect': '物理攻击附加25%额外水属性伤害<p><small><i>该伤害可提升属性强化等级，但不受其他加成影响</i></small></p>'
        },
        '63': {
            'name': '附火',
            'effect': '物理攻击附加25%额外火属性伤害<p><small><i>该伤害可提升属性强化等级，但不受其他加成影响</i></small></p>'
        },
        '64': {
            'name': '附冰',
            'effect': '物理攻击附加25%额外冰属性伤害<p><small><i>该伤害可提升属性强化等级，但不受其他加成影响</i></small></p>'
        },
        '65': {
            'name': '附光',
            'effect': '物理攻击附加25%额外光属性伤害<p><small><i>该伤害可提升属性强化等级，但不受其他加成影响</i></small></p>'
        },
        '66': {
            'name': '附暗',
            'effect': '物理攻击附加25%额外暗属性伤害<p><small><i>该伤害可提升属性强化等级，但不受其他加成影响</i></small></p>'
        },
        '67': {
            'name': '附沉默',
            'effect': '攻击命中时附加沉默'
        },
        '68': {
            'name': '附麻痹',
            'effect': '攻击命中时附加麻痹'
        },
        '69': {
            'name': '附中毒',
            'effect': '攻击命中时附加中毒'
        },
        '70': {
            'name': '风抗性提升',
            'sharedName': '属性抗性提升',
            'effect': '风属性抗性提升 ' + Math.abs(damageScaling[1].defender.elres) + '%',
            'sharedEffect': '属性抗性提升 ' + Math.abs(damageScaling[1].defender.elres) + '%',
            'group': 'resistance',
            'bonus': 'elres'
        },
        '71': {
            'name': '土抗性提升',
            'effect': '土属性抗性提升 ' + Math.abs(damageScaling[1].defender.elres) + '%'
        },
        '72': {
            'name': '雷抗性提升',
            'effect': '雷属性抗性提升 ' + Math.abs(damageScaling[1].defender.elres) + '%'
        },
        '73': {
            'name': '水抗性提升',
            'effect': '水属性抗性提升 ' + Math.abs(damageScaling[1].defender.elres) + '%'
        },
        '74': {
            'name': '火抗性提升',
            'effect': '火属性抗性提升 ' + Math.abs(damageScaling[1].defender.elres) + '%'
        },
        '75': {
            'name': '冰抗性提升',
            'effect': '冰属性抗性提升 ' + Math.abs(damageScaling[1].defender.elres) + '%'
        },
        '76': {
            'name': '光抗性提升',
            'effect': '光属性抗性提升 ' + Math.abs(damageScaling[1].defender.elres) + '%'
        },
        '77': {
            'name': '暗抗性提升',
            'effect': '暗属性抗性提升 ' + Math.abs(damageScaling[1].defender.elres) + '%'
        },
        '78': {
            'name': '风抗性降低',
            'sharedName': '属性抗性降低',
            'effect': '风属性抗性降低 ' + Math.abs(damageScaling[1].defender.elave) + '%',
            'sharedEffect': '属性抗性降低 ' + Math.abs(damageScaling[1].defender.elave) + '%',
            'group': 'resistance',
            'bonus': 'elave'
        },
        '79': {
            'name': '土抗性降低',
            'effect': '土属性抗性降低 ' + Math.abs(damageScaling[1].defender.elave) + '%'
        },
        '80': {
            'name': '雷抗性降低',
            'effect': '雷属性抗性降低 ' + Math.abs(damageScaling[1].defender.elave) + '%'
        },
        '81': {
            'name': '水抗性降低',
            'effect': '水属性抗性降低 ' + Math.abs(damageScaling[1].defender.elave) + '%'
        },
        '82': {
            'name': '火抗性降低',
            'effect': '火属性抗性降低 ' + Math.abs(damageScaling[1].defender.elave) + '%'
        },
        '83': {
            'name': '冰抗性降低',
            'effect': '冰属性抗性降低 ' + Math.abs(damageScaling[1].defender.elave) + '%'
        },
        '84': {
            'name': '光抗性降低',
            'effect': '光属性抗性降低 ' + Math.abs(damageScaling[1].defender.elave) + '%'
        },
        '85': {
            'name': '暗抗性降低',
            'effect': '暗属性抗性降低 ' + Math.abs(damageScaling[1].defender.elave) + '%'
        }
    },
    '19': {
        'name': '解除'
    },
    '20': {
        'name': '进入',
        '1': {
            'name': '强力一击',
            'effect': '下次近战攻击100%命中并必定暴击<p><small><i>同时必定触发武器的命中特效（如有）</i></small></p>'
        },
        '2': {
            'name': '必中一击',
            'effect': '下次近战攻击100%命中<p><small><i>同时必定触发武器的命中特效（如有）</i></small></p>'
        },
        '3': {
            'name': '二连击',
            'effect': '下次近战攻击命中两次<p><small><i>两次攻击均消耗RT</i></small></p>'
        },
        '4': {
            'name': '强力射击',
            'effect': '下次远程攻击100%命中并必定暴击<p><small><i>同时必定触发武器的命中特效（如有）</i></small></p><p><small><i>对火枪无效</i></small></p>'
        },
        '5': {
            'name': '必中射击',
            'effect': '下次远程攻击100%命中<p><small><i>同时必定触发武器的命中特效（如有）</i></small></p><p><small><i>对火枪无效</i></small></p>'
        },
        '6': {
            'name': '二连射',
            'effect': '下次远程攻击命中两次<p><small><i>使用此技能时无法超出武器标称射程</i></small></p><p><small><i>两次攻击均消耗RT</i></small></p><p><small><i>对火枪与投掷器无效</i></small></p>'
        },
        '7': {
            'name': '节省RT',
            'effect': '下次施放魔法不消耗RT'
        },
        '8': {
            'name': '射程延伸',
            'effect': '下次魔法射程+3'
        },
        '9': {
            'name': '母神祝福',
            'effect': '下次神圣魔法的治疗量翻倍<p><small><i>若施放非治疗魔法则效果浪费</i></small></p><p><small><i>百分比治疗不受影响</i></small></p>'
        },
        '10': {
            'name': '节省MP',
            'effect': '下次施放魔法不消耗MP'
        },
        '11': {
            'name': '旧方阵',
            'effect': '直到下回合为止受到的伤害降低90%<br>禁用反击'
        },
        '12': {
            'name': '守护之力',
            'effect': '直到下回合为止，2格内友军受到伤害的50%转移至自身HP'
        },
        '13': {
            'name': '恐惧打击',
            'effect': '下次近战攻击100%命中并附加恐惧<p><small><i>同时必定触发武器的命中特效（如有）</i></small></p>'
        },
        '14': {
            'name': '狂暴',
            'effect': '下次近战攻击会同时命中自身前方及两侧的所有格子<p><small><i>所有被击中的单位若能反击均会触发反击</i></small></p>'
        },
        '15': {
            'name': '肾上腺素',
            'effect': '下次近战攻击按自身STR提升50%计算'
        },
        '16': {
            'name': '肉盾',
            'effect': '直到下回合为止，2格内友军吸收自身受到伤害的50%'
        },
        '17': {
            'name': '剑魂',
            'effect': '下次刀类攻击按武器ATK提升25%计算'
        },
        '18': {
            'name': '心眼',
            'effect': '直到下回合为止必定回避所有普通近战攻击'
        },
        '19': {
            'name': '先制攻击',
            'effect': '在射程内时，抢先反击所有普通近战攻击'
        },
        '20': {
            'name': '屠龙',
            'effect': '下次攻击对龙族的物理攻击与ATK提升50%且100%命中<p><small><i>同时必定触发武器的命中特效（如有）</i></small></p>',
            'sharedName': '<种族>杀手',
            'sharedEffect': '下次攻击对目标种族的物理攻击与ATK提升50%'
        },
        '21': {
            'name': '克龙',
            'effect': '下次近战攻击对龙族的物理攻击与ATK提升25%',
            'sharedName': '克制<种族>',
            'sharedEffect': '下次近战攻击对目标种族的物理攻击与ATK提升25%'
        },
        '22': {
            'name': '龙族强化',
            'effect': '龙族单位的下次攻击造成双倍伤害',
            'sharedName': '强化<种族>',
            'sharedEffect': '下次攻击造成双倍伤害'
        },
        '23': {
            'name': '驱龙',
            'effect': '直到下回合为止必定回避来自龙族的所有攻击<br>禁用反击'
        },
        '24': {
            'name': '精神集中',
            'effect': '下次忍术100%命中'
        },
        '25': {
            'name': '钢铁架势',
            'effect': '直到下回合为止物理防御、魔法防御与DEF提升50%'
        },
        '26': {
            'name': '偷袭',
            'effect': '下次从背后发动的近战攻击物理攻击与ATK提升30%'
        },
        '27': {
            'name': '精准狙击',
            'effect': '下次火枪攻击100%命中并必定暴击<p><small><i>同时必定触发武器的命中特效（如有）</i></small></p>'
        },
        '28': {
            'name': '弹道修正',
            'effect': '下次火枪攻击无视障碍物且100%命中<p><small><i>同时必定触发武器的命中特效（如有）</i></small></p>'
        },
        '29': {
            'name': '屠兽',
            'effect': '下次攻击对魔兽的物理攻击与ATK提升50%且100%命中<p><small><i>同时必定触发武器的命中特效（如有）</i></small></p>'
        },
        '30': {
            'name': '克兽',
            'effect': '下次近战攻击对魔兽的物理攻击与ATK提升25%'
        },
        '31': {
            'name': '魔兽强化',
            'effect': '魔兽单位的下次攻击造成双倍伤害'
        },
        '32': {
            'name': '驱兽',
            'effect': '直到下回合为止必定回避来自魔兽的所有攻击<br>禁用反击'
        },
        '33': {
            'name': '克魔像',
            'effect': '下次近战攻击对魔像的物理攻击与ATK提升25%'
        },
        '34': {
            'name': '魔像强化',
            'effect': '魔像单位的下次攻击造成双倍伤害'
        },
        '35': {
            'name': '反射',
            'effect': '下次对自身施放的魔法将反弹给施法者'
        },
        '36': {
            'name': '克恶魔',
            'effect': '下次近战攻击对恶魔的物理攻击与ATK提升25%'
        },
        '37': {
            'name': '挑衅',
            'effect': '直到下回合为止更容易成为敌人的攻击目标<p><small><i>（理论上）</i></small></p>'
        },
        '38': {
            'name': '水幕',
            'effect': '直到下次受击为止，自身视为站在水中'
        },
        '39': {
            'name': '戈尔迪之锁',
            'effect': '直到下回合为止受到的伤害降低90%，并转化为自身TP<br>禁用反击',
            'sharedEffect': '直到下回合为止受到的伤害降低90%'
        },
        '40': {
            'name': '自然之触',
            'effect': '下次魔法造成1.5倍伤害'
        },
        '41': {
            'name': '回响之声',
            'effect': '下次歌谣持续时间翻倍'
        },
        '42': {
            'name': '共鸣之声',
            'effect': '下次歌谣范围+1'
        },
        '43': {
            'name': '疾奔',
            'effect': '下次移动距离+3'
        },
        '44': {
            'name': '本能',
            'effect': '下次特殊技能100%命中<p><small><i>同时必定触发技能的命中特效（如有）</i></small></p>'
        },
        '45': {
            'name': '荆棘皮肤',
            'effect': '直到下回合为止受到的伤害降低80%，并将伤害反弹给攻击者<br>禁用反击',
            'sharedEffect': '直到下回合为止受到的伤害降低80%'
        },
        '46': {
            'name': '佯攻',
            'effect': '下次攻击的命中率按背击计算'
        },
        '47': {
            'name': '广域壁垒',
            'effect': '直到下回合为止壁垒光环视为高1阶<p><small><i>这是获得壁垒光环 V 的唯一方式</i></small></p>'
        },
        '48': {
            'name': '背教者',
            'effect': '直到下回合为止无视所有魔法效果（无论有益或有害）<p><small><i>魔法、死灵魔法与武技指令集中的能力均视为魔法</i></small></p>'
        },
        '49': {
            'name': '象牙塔',
            'effect': '直到下回合为止无视所有非魔法效果（无论有益或有害）<p><small><i>魔法、死灵魔法与武技指令集中的能力均视为魔法</i></small></p>'
        }
    },
    '21': {
        'name': '恶化天气'
    },
    '22': {
        'name': '改善天气'
    },
    '23': {
        'name': '驱散单个增益'
    },
    '24': {
        'name': '清除单个减益'
    },
    '25': {
        'name': '清除全部减益'
    },
    '26': {
        'name': '转向使用者'
    },
    '27': {
        'name': '击退'
    },
    '28': {
        'name': '冥想'
    },
    '29': {
        'name': '说得'
    },
    '30': {
        'name': 'TP转HP'
    },
    '31': {
        'name': 'TP转MP'
    },
    '32': {
        'name': '挥霍'
    },
    '33': {
        'name': '壁垒分身'
    },
    '34': {
        'name': '圣域分身'
    },
    '35': {
        'name': '破影'
    },
    '36': {
        'name': '撤离战场'
    },
    '37': {
        'name': '传送目标单位'
    },
    '38': {
        'name': '解除格子上的陷阱'
    },
    '39': {
        'name': '随机解除陷阱'
    },
    '40': {
        'name': '侦测陷阱'
    },
    '41': {
        'name': '解除准备状态技能'
    },
    '42': {
        'name': '随机朝向'
    },
    '43': {
        'name': '显示点数'
    },
    '44': {
        'name': '偷窃'
    },
    '45': {
        'name': '设置陷阱'
    },
    '46': {
        'name': '阻止不死族复活'
    },
    '47': {
        'name': '禁止复活'
    },
    '48': {
        'name': '吸收或共享MP'
    },
    '49': {
        'name': '召唤援军'
    },
    '50': {
        'name': '允许复活'
    },
    '51': {
        'name': '解除僵尸化'
    },
    '52': {
        'name': '制造分身'
    },
    '53': {
        'name': '转化为僵尸'
    },
    '54': {
        'name': '移动战斗不能或假死单位'
    },
    '55': {
        'name': '转化为骷髅或幽灵'
    },
    '56': {
        'name': '转化为巫妖'
    },
    '57': {
        'name': '转化为天使骑士'
    },
    '58': {
        'name': '转化为人类'
    },
    '59': {
        'name': '与敌人交换身体'
    },
    '60': {
        'name': '将使用者化为武器'
    },
    '61': {
        'name': '减少1颗心'
    },
    '62': {
        'name': '恢复1颗心'
    },
    '63': {
        'name': 'TP转HP（平分）'
    },
    '64': {
        'name': '石化凝视'
    },
    '65': {
        'name': '永久提升属性'
    },
    '66': {
        'name': '—'
    },
    '67': {
        'name': '消耗杰克南瓜灯'
    },
    '68': {
        'name': '生成杰克南瓜灯'
    },
    '69': {
        'name': '建造路障'
    },
    '70': {
        'name': '揭示属性亲和'
    },
    '71': {
        'name': '摧毁路障'
    },
    '72': {
        'name': '按消耗的TP/MP提前RT（平分）'
    },
    '73': {
        'name': '临时提升幸运'
    },
    '74': {
        'name': '再次移动'
    }
};

const abilityType = {
    '0': {
        'name': '道具效果',
        'icon': 'img/icons/ability-item.png'
    },
    '1': {
        'name': '风系魔法',
        'icon': 'img/icons/element-air.png'
    },
    '2': {
        'name': '土系魔法',
        'icon': 'img/icons/element-earth.png'
    },
    '3': {
        'name': '雷系魔法',
        'icon': 'img/icons/element-lightning.png'
    },
    '4': {
        'name': '水系魔法',
        'icon': 'img/icons/element-water.png'
    },
    '5': {
        'name': '火系魔法',
        'icon': 'img/icons/element-fire.png'
    },
    '6': {
        'name': '冰系魔法',
        'icon': 'img/icons/element-ice.png'
    },
    '7': {
        'name': '神圣魔法',
        'icon': 'img/icons/element-light.png'
    },
    '8': {
        'name': '暗黑魔法',
        'icon': 'img/icons/element-dark.png'
    },
    '9': {
        'name': '龙语魔法',
        'icon': 'img/icons/ability-draconic.png'
    },
    '9s': {
        'name': '龙语魔法',
        'icon': 'img/icons/ability-draconic.png'
    },
    '10': {
        'name': '死灵魔法',
        'icon': 'img/icons/ability-necromancy.png'
    },
    '11': {
        'name': '—'
    },
    '12': {
        'name': '武技',
        'icon': 'img/icons/ability-artofwar.png'
    },
    '12n': {
        'name': '武技 - 忍术',
        'icon': 'img/icons/ability-ninjutsu.png'
    },
    '12d': {
        'name': '武技 - 战舞',
        'icon': 'img/icons/ability-wardance.png'
    },
    '12s': {
        'name': '武技 - 歌谣',
        'icon': 'img/icons/ability-song.png'
    },
    '12b': {
        'name': '武技 - 手雷',
        'icon': 'img/icons/ability-bomb.png'
    },
    '12g': {
        'name': '武技 - 地术',
        'icon': 'img/icons/ability-geomancy.png'
    },
    '13': {
        'name': '—'
    },
    '14': {
        'name': '—'
    },
    '15': {
        'name': '—'
    },
    '16': {
        'name': '道具效果',
        'icon': 'img/icons/ability-item.png'
    },
    '17': {
        'name': '陷阱',
        'icon': 'img/icons/ability-trap.png'
    },
    '18': {
        'name': '特殊能力',
        'icon': 'img/icons/ability-special.png'
    },
    '19': {
        'name': '行动技能',
        'icon': 'img/icons/ability-action.png'
    },
    '20': {
        'name': '事件效果'
    },
    '21': {
        'name': '—'
    },
    '22': {
        'name': '格斗必杀技',
        'icon': 'img/icons/equip-claw.png'
    },
    '23': {
        'name': '短剑必杀技',
        'icon': 'img/icons/equip-dagger.png'
    },
    '24': {
        'name': '单手剑必杀技',
        'icon': 'img/icons/equip-sword1h.png'
    },
    '25': {
        'name': '双手剑必杀技',
        'icon': 'img/icons/equip-sword2h.png'
    },
    '26': {
        'name': '斧必杀技',
        'icon': 'img/icons/equip-axe1h.png'
    },
    '27': {
        'name': '必杀技'
    },
    '28': {
        'name': '枪必杀技',
        'icon': 'img/icons/equip-spear2h.png'
    },
    '29': {
        'name': '锤必杀技',
        'icon': 'img/icons/equip-hammer2h.png'
    },
    '30': {
        'name': '必杀技'
    },
    '31': {
        'name': '单手刀必杀技',
        'icon': 'img/icons/equip-katana1h.png'
    },
    '32': {
        'name': '双手刀必杀技',
        'icon': 'img/icons/equip-katana2h.png'
    },
    '33': {
        'name': '法杖必杀技',
        'icon': 'img/icons/equip-cudgel2h.png'
    },
    '34': {
        'name': '必杀技'
    },
    '35': {
        'name': '鞭必杀技',
        'icon': 'img/icons/equip-whip.png'
    },
    '36': {
        'name': '魔法书必杀技',
        'icon': 'img/icons/equip-spellbook.png'
    },
    '37': {
        'name': '乐器必杀技',
        'icon': 'img/icons/equip-instrument.png'
    },
    '38': {
        'name': '必杀技'
    },
    '39': {
        'name': '必杀技'
    },
    '40': {
        'name': '投掷/随身武器必杀技',
        'icon': 'img/icons/equip-sidearm.png'
    },
    '41': {
        'name': '弓必杀技',
        'icon': 'img/icons/equip-bow2h.png'
    },
    '42': {
        'name': '弩必杀技',
        'icon': 'img/icons/equip-crossbow2h.png'
    },
    '43': {
        'name': '火枪必杀技',
        'icon': 'img/icons/equip-fusil2h.png'
    }
};

const skillType = {
    '1': {
        'name': '支援技能',
        'icon': 'img/icons/skill-support.png'
    },
    '1w': {
        'name': '武器技能'
    },
    '1ma': {
        'name': '精通技能'
    },
    '1mr': {
        'name': '精通技能'
    },
    '1md': {
        'name': '精通技能'
    },
    '1mo': {
        'name': '精通技能'
    },
    '1ar': {
        'name': '支援技能'
    },
    '1as': {
        'name': '支援技能'
    },
    '2': {
        'name': '行动技能',
        'icon': 'img/icons/skill-action.png'
    },
    '2ie': {
        'name': '行动技能'
    },
    '3': {
        'name': '指令技能',
        'icon': 'img/icons/skill-command.png'
    },
    '4': {
        'name': '特殊技能',
        'icon': 'img/icons/skill-special.png'
    }
};

const skillGroup = {
    '1': {
        'name': '防御精通',
        'symbol': 'DM'
    },
    '3': {
        'name': '光环',
        'symbol': 'A'
    },
    '4': {
        'name': '反击',
        'symbol': 'CH'
    },
    '5': {
        'name': '击退',
        'symbol': 'B'
    },
    '6': {
        'name': '魔像核心',
        'symbol': 'GC'
    },
    '18': {
        'name': '明晰',
        'symbol': 'CL'
    },
    '19': {
        'name': '节能',
        'symbol': 'EF'
    },
    '21': {
        'name': '跳跃',
        'symbol': 'J'
    },
    '22': {
        'name': '涉水',
        'symbol': 'WD'
    },
    '24': {
        'name': '战场炼金',
        'symbol': 'FA'
    },
    '25': {
        'name': '最大TP',
        'symbol': 'TP'
    },
    '27': {
        'name': '战术家',
        'symbol': 'T'
    },
    '31': {
        'name': '镜像附魔',
        'symbol': 'MI'
    },
    '32': {
        'name': '镜像精通',
        'symbol': 'MM'
    },
    '33': {
        'name': '镜像',
        'symbol': 'M'
    },
    '34': {
        'name': '状态免疫',
        'symbol': 'W'
    },
    '35': {
        'name': '镜像共鸣',
        'symbol': 'MR'
    }
};

const skillPassives = {
    'var-w': {
        'text': '每级<b>等级</b>为<b>[insert1]</b>攻击与必杀技增加 <b>' + damageScaling[1].attacker.wskl + ' 物理攻击</b> 与 <b>' + accuracyScaling[1].attacker.wskl +'% 命中率</b>'
    },
    '1': {
        'insert1': '格斗'
    },
    '2': {
        'insert1': '短剑'
    },
    '3': {
        'insert1': '单手剑'
    },
    '4': {
        'insert1': '双手剑'
    },
    '5': {
        'insert1': '斧'
    },
    '7': {
        'insert1': '枪'
    },
    '8': {
        'insert1': '锤'
    },
    '10': {
        'insert1': '单手刀'
    },
    '11': {
        'insert1': '双手刀'
    },
    '12': {
        'insert1': '法杖'
    },
    '14': {
        'insert1': '鞭'
    },
    '15': {
        'insert1': '魔法书'
    },
    '16': {
        'insert1': '乐器'
    },
    '17': {
        'insert1': '投掷/随身武器'
    },
    '18': {
        'insert1': '弓'
    },
    '19': {
        'insert1': '弩'
    },
    '20': {
        'insert1': '火枪'
    },
    'var-mr': {
        'text': '每级<b>等级</b>对<b>[insert1]</b>单位造成的任意攻击增加 <b>' + damageScaling[1].attacker.rac + ' 物理攻击</b>'
    },
    '22': {
        'insert1': '人类'
    },
    '23': {
        'insert1': '魔兽'
    },
    '24': {
        'insert1': '爬虫'
    },
    '25': {
        'insert1': '龙族'
    },
    '26': {
        'insert1': '圣灵'
    },
    '27': {
        'insert1': '恶魔'
    },
    '28': {
        'insert1': '精灵'
    },
    '29': {
        'insert1': '死灵'
    },
    '30': {
        'insert1': '魔像'
    },
    'var-ma': {
        'text': '每级<b>等级</b>为<b>[insert1]</b>属性攻击增加 <b>' + damageScaling[1].attacker.aug + ' 物理/魔法攻击</b> | 每级<b>等级</b>抵御<b>[insert2]</b>属性攻击时增加 <b>' + damageScaling[1].defender.aug + ' 物理/魔法防御</b>'
    },
    '31': {
        'insert1': '风',
        'insert2': '风'
    },
    '32': {
        'insert1': '土',
        'insert2': '土'
    },
    '33': {
        'insert1': '雷',
        'insert2': '雷'
    },
    '34': {
        'insert1': '水',
        'insert2': '水'
    },
    '35': {
        'insert1': '火',
        'insert2': '火'
    },
    '36': {
        'insert1': '冰',
        'insert2': '冰'
    },
    '37': {
        'insert1': '光',
        'insert2': '暗'
    },
    '38': {
        'insert1': '暗',
        'insert2': '光'
    },
    '39': {
        'text': '若回避失败，每级<b>等级</b>提供额外 <b>5%</b>(?) 几率<b>格挡</b>普通<b>近战</b>攻击'
    },
    '40': {
        'text': '若回避失败，每级<b>等级</b>提供额外 <b>5%</b>(?) 几率<b>格挡</b>普通<b>远程</b>攻击'
    },
    '41': {
        'text': '每级<b>等级</b>降低目标的<b>格挡</b>几率 <b>4%</b>(?)'
    },
    'var-ie': {
        'text': '若同时装备了<b>[insert1]属性强化</b>，每级<b>属性强化等级</b>使受到的<b>[insert2]</b>属性攻击<b>最终伤害</b>降低 <b>4%</b>'
    },
    '71': {
        'insert1': '风',
        'insert2': '风'
    },
    '72': {
        'insert1': '土',
        'insert2': '土'
    },
    '73': {
        'insert1': '雷',
        'insert2': '雷'
    },
    '74': {
        'insert1': '水',
        'insert2': '水'
    },
    '75': {
        'insert1': '火',
        'insert2': '火'
    },
    '76': {
        'insert1': '冰',
        'insert2': '冰'
    },
    '77': {
        'insert1': '光',
        'insert2': '暗'
    },
    '78': {
        'insert1': '暗',
        'insert2': '光'
    },
    'var-ar': {
        'text': '阻止<b>敌方</b>单位穿过以下范围：[insert1]'
    },
    '80': {
        'insert1': '前、侧、后各 <b>1</b> 格'
    },
    '81': {
        'insert1': '前、后各 <b>1</b> 格，两侧各 <b>2</b> 格'
    },
    '82': {
        'insert1': '前、左前、右前、后各 <b>1</b> 格，两侧各 <b>3</b> 格'
    },
    '83': {
        'insert1': '前、后各 <b>2</b> 格，左前、右前各 <b>1</b> 格，两侧各 <b>3</b> 格'
    },
    '84': {
        'insert1': '前、后各 <b>3</b> 格，左前、右前各 <b>2</b> 格，两侧各 <b>4</b> 格'
    },
    'group-4': {
        'text': '若攻击者在射程内，反击普通<b>近战</b>攻击，造成正常伤害的 <b>[insert1]%</b>'
    },
    '87': {
        'insert1': '50'
    },
    '88': {
        'insert1': '75'
    },
    '89': {
        'insert1': '100'
    },
    'group-5': {
        'text': '普通攻击有 <b>[insert1]%</b> 几率击退目标'
    },
    '92': {
        'insert1': '50'
    },
    '93': {
        'insert1': '75'
    },
    '94': {
        'insert1': '100'
    },
    '96': {
        'text': '<b>物理攻击伤害加成</b>提升 <b>25%</b>'
    },
    '102': {
        'text': '<b>物理伤害抗性</b>提升 <b>50%</b>'
    },
    '111': {
        'text': '<b>魔法伤害抗性</b>提升 <b>25%</b>'
    },
    '112': {
        'text': '<b>魔法伤害抗性</b>提升 <b>50%</b>'
    },
    '117': {
        'text': '<b>近战攻击命中率</b>提升 <b>50%</b>'
    },
    '141': {
        'text': '<b>状态魔法回避率</b>提升 <b>25%</b>'
    },
    'group-18': {
        'text': '自然恢复 <b class="pink">MP</b> 的速率提升 <b>[insert1]%</b>'
    },
    '156': {
        'insert1': '25'
    },
    '157': {
        'insert1': '50'
    },
    '158': {
        'insert1': '75'
    },
    '159': {
        'insert1': '100'
    },
    'group-19': {
        'text': '<b class="pink">MP</b> 消耗降低 <b>[insert1]%</b>'
    },
    '162': {
        'insert1': '10'
    },
    '163': {
        'insert1': '15'
    },
    '164': {
        'insert1': '20'
    },
    'group-34': {
        'text': '免疫 [insert1]'
    },
    '166': {
        'insert1': '<b>石化</b>'
    },
    '167': {
        'insert1': '<b>麻痹</b>'
    },
    '168': {
        'insert1': '<b>睡眠</b>'
    },
    '169': {
        'insert1': '<b>魅惑</b>与<b>蛊惑</b>'
    },
    '170': {
        'insert1': '<b>挥霍</b>与<b>恐慌</b>'
    },
    '172': {
        'insert1': '<b>沉默</b>'
    },
    '173': {
        'insert1': '<b>减速</b>'
    },
    '174': {
        'insert1': '<b>束缚</b>、<b>禁锢</b>与<b>时停</b>'
    },
    '175': {
        'insert1': '<b>沉重</b>'
    },
    '176': {
        'insert1': '<b>恐惧</b>'
    },
    '177': {
        'insert1': '<b>中毒</b>'
    },
    '178': {
        'insert1': '<b>枯萎</b>与<b>诅咒</b>'
    },
    '179': {
        'insert1': '<b>绝大多数异常状态</b>'
    },
    '181': {
        'text': '<b>移动距离</b>增加 <b>1</b>'
    },
    'group-21': {
        'text': '上下<b>跳跃力</b>增加 <b>[insert1]</b>'
    },
    '183': {
        'insert1': '1'
    },
    '184': {
        'insert1': '2'
    },
    'group-22': {
        'text': '允许以 <b>[insert1]</b> 点移动消耗穿过<b>水域</b>地形'
    },
    '185': {
        'insert1': '2'
    },
    '186': {
        'insert1': '1'
    },
    'var-as': {
        'text': '阻止<b>不死族</b>单位进入以下范围：[insert1]'
    },
    '188': {
        'insert1': '前、侧、后各 <b>1</b> 格'
    },
    '189': {
        'insert1': '前、侧、后各 <b>2</b> 格，斜角各 <b>1</b> 格'
    },
    '190': {
        'text': '不会被敌人直接攻击，除非其是场上最后一名存活单位'
    },
    '191': {
        'text': '免疫<b>击退</b>'
    },
    '192': {
        'text': '装备两把<b>近战</b>武器时解锁<b>二刀流 (Double Attack)</b> 指令'
    },
    '193': {
        'text': '显示<b>远程攻击</b>的<b>弹道轨迹</b>'
    },
    '194': {
        'text': '免疫<b>壁垒光环</b> | <b>移动距离</b>减少 <b class="red">1</b>'
    },
    '195': {
        'text': '大幅提升单位的<b>物理攻击</b>、<b>魔法攻击</b>、<b>物理防御</b>与<b>魔法防御</b>'
    },
    '196': {
        'text': '允许使用进阶消耗品'
    },
    '197': {
        'text': '允许使用全部消耗品'
    },
    '200': {
        'text': '大幅提升单位的<b>远程攻击</b>'
    },
    'group-25': {
        'text': '单位的<b>最大</b> <b class="orange">TP</b> 增加 <b>[insert1]</b>'
    },
    '202': {
        'insert1': '50'
    },
    '204': {
        'insert1': '100'
    },
    '207': {
        'text': '提升发现<b>埋藏宝物</b>的品质'
    },
    'group-27': {
        'text': '自然恢复 <b class="orange">TP</b> 的速率提升 <b>[insert1]%</b>'
    },
    '209': {
        'insert1': '10'
    },
    '210': {
        'insert1': '40'
    },
    '213': {
        'text': '将受到的<b>物理攻击</b>伤害的 <b>20%</b> 反弹给攻击者'
    },
    '216': {
        'text': '将受到的<b>魔法</b>伤害的 <b>20%</b> 反弹给施法者'
    },
    '219': {
        'text': '受到<b>伤害魔法</b>命中时，吸收其 <b class="pink">MP</b> 消耗的 <b>40%</b>'
    }
};

const npcClasses = {
    '71': {
        'name': 'NPC 骑士团长'
    },
    '72': {
        'name': '死亡圣殿骑士'
    },
    '73': {
        'name': '暗黑主教'
    },
    '76': {
        'name': '暗黑领主（多尔加鲁亚）'
    },
    '77': {
        'name': '暗黑领主（食人魔）'
    },
    '78': {
        'name': '亡灵王（罗德里克）'
    }
};

const storyPoints = {
    '1': '第1章初期',
    '2': '第1章中期',
    '3': '第1章末期',
    '4': '第2章初期',
    '5': '第2章中期',
    '6': '第2章末期',
    '7': '第3章初期',
    '8': '第3章中期',
    '9': '第3章末期',
    '10': '第4章初期',
    '11': '第4章 巴尼西亚之前（班哈姆巴神殿后）',
    '12': '第4章 巴尼西亚城之后',
    '13': '第4章 海姆城之后',
    '14': 'CODA 第1章之后',
    '15': 'CODA 最终章之后',
    '201': '获得该职业后（需先招募德妮布）',
    '202': '获得该职业后（需先招募德妮布）',
    '203': '获得该职业后（需先招募德妮布）',
    '204': '获得该职业后（需先招募德妮布）',
    '205': '获得该职业后（需先招募德妮布）'
};

const baseStats = {
    '0': {
        'name': 'HP'
    },
    '1': {
        'name': 'MP'
    },
    '2': {
        'name': '力量 (STR)'
    },
    '3': {
        'name': '体质 (VIT)'
    },
    '4': {
        'name': '灵巧 (DEX)'
    },
    '5': {
        'name': '敏捷 (AGI)'
    },
    '6': {
        'name': '回避 (AVD)'
    },
    '7': {
        'name': '智力 (INT)'
    },
    '8': {
        'name': '精神 (MND)'
    },
    '9': {
        'name': '抗性 (RES)'
    },
    '10': {
        'name': '幸运 (LUK)'
    }
};

const movementType = {
    '1': '2/3',
    '2': '3/4',
    '3': '1/2',
    '4': '瞬移',
    '5': '飞行',
    '6': '浮空'
};

const movementPerk = {
    '7': '涉水',
    '8': '游泳',
    '10': '熔岩'
};

const derivedStatList = {
    1: {
        formula: 'damage',
        formulaId: 1,
        side: 'attacker'
    },
    2: {
        formula: 'damage',
        formulaId: 7,
        side: 'attacker'
    },
    3: {
        formula: 'damage',
        formulaId: 13,
        side: 'attacker'
    },
    4: {
        formula: 'damage',
        formulaId: 19,
        side: 'attacker'
    },
    5: {
        formula: 'damage',
        formulaId: 1,
        side: 'defender'
    },
    6: {
        formula: 'accuracy',
        formulaId: 1,
        side: 'attacker'
    },
    7: {
        formula: 'accuracy',
        formulaId: 1,
        side: 'defender'
    },
    8: {
        formula: 'damage',
        formulaId: 37,
        side: 'attacker'
    },
    9: {
        formula: 'damage',
        formulaId: 37,
        side: 'defender'
    },
    10: {
        formula: 'accuracy',
        formulaId: 21,
        side: 'attacker'
    },
    11: {
        formula: 'accuracy',
        formulaId: 21,
        side: 'defender'
    },
    12: {
        formula: 'accuracy',
        formulaId: 23,
        side: 'attacker'
    },
    13: {
        formula: 'accuracy',
        formulaId: 23,
        side: 'defender'
    },
    14: {
        formula: 'accuracy',
        formulaId: 25,
        side: 'defender'
    },
    15: {
        formula: 'accuracy',
        formulaId: 29,
        side: 'defender'
    },
    16: {
        formula: 'accuracy',
        formulaId: 27,
        side: 'attacker'
    },
    17: {
        formula: 'accuracy',
        formulaId: 27,
        side: 'defender'
    }
}