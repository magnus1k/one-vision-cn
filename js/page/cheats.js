
document.addEventListener('DOMContentLoaded', function() {

    const magicJson = 'data/magic.json',
        templatesJson = 'data/templates.json';

    const templateTweaker = document.getElementById('templateTweaker'),
        tempTweakerTemplate = document.getElementById('tempTweakerTemplate'),
        tempTweakerRace = document.getElementById('tempTweakerRace'),
        tempTweakerVoice = document.getElementById('tempTweakerVoice'),
        tempTweakerSprite = document.getElementById('tempTweakerSprite'),
        tempTweakerColor = document.getElementById('tempTweakerColor'),
        tempTweakerPortrait = document.getElementById('tempTweakerPortrait'),
        tempTweakerCcset = document.getElementById('tempTweakerCcset'),
        tempTweakerResult = document.getElementById('tempTweakerResult'),
        tempTweakerSwitchRoster = document.getElementById('tempTweakerSwitchRoster'),
        tempTweakerSwitchResult = document.getElementById('tempTweakerSwitchResult'),
        classLevelSetter = document.getElementById('classLevelSetter'),
        classLvClass = document.getElementById('classLvClass'),
        classLvAll = document.getElementById('classLvAll'),
        classLvLevel = document.getElementById('classLvLevel'),
        classLvResult = document.getElementById('classLvResult'),
        characterRenamer = document.getElementById('characterRenamer'),
        chRenameRoster = document.getElementById('chRenameRoster'),
        chRenameName = document.getElementById('chRenameName'),
        chRenameResult = document.getElementById('chRenameResult'),
        spellTeacher = document.getElementById('spellTeacher'),
        spTeachSpells = document.getElementById('spTeachSpells'),
        spTeachRoster = document.getElementById('spTeachRoster'),
        spTeachResult = document.getElementById('spTeachResult');

    let magic = [],
        templates = [];

    async function loadGenerators() {

        // Template Tweaker
        characterTemplates.forEach( (item) => {
            let option = document.createElement('option');
                option.value = item.id;
                option.textContent = item.name;
            tempTweakerTemplate.append(option);
        });
        racialTypes.forEach( (item) => {
            let option = document.createElement('option');
            option.value = item.id;
            option.textContent = item.name;
            tempTweakerRace.append(option);
        });
        voiceTypes.forEach( (item) => {
            let option = document.createElement('option');
            option.value = item.id;
            option.textContent = item.name;
            tempTweakerVoice.append(option);
        });
        characterSprites.forEach( (item) => {
            let option = document.createElement('option');
                option.value = item.id;
                option.textContent = item.name;
            tempTweakerSprite.append(option);
        });
        spriteColors.forEach( (item) => {
            let option = document.createElement('option');
                option.value = item.id;
                option.textContent = item.name;
            tempTweakerColor.append(option);
        });
        characterPortraits.forEach( (item) => {
            let option = document.createElement('option');
                option.value = item.id;
                option.textContent = item.name;
            tempTweakerPortrait.append(option);
        });
        classChangeSets.forEach( (item) => {
            let option = document.createElement('option');
                option.value = item.id;
                option.textContent = item.name;
            tempTweakerCcset.append(option);
        });

        generateTempTweakerCodes();
        generateTempTweakerSwitchCodes();

        templateTweaker.querySelectorAll('select').forEach( (element) => {
            element.onchange = function(){
                generateTempTweakerCodes(this);
                generateTempTweakerSwitchCodes();
            };
        });
        templateTweaker.querySelectorAll('input').forEach( (element) => {
            element.oninput = function(){
                generateTempTweakerSwitchCodes();
            };
        });

        // Class Level
        availableClasses.forEach( (item) => {
            let option = document.createElement('option');
                option.value = item.id;
                option.textContent = item.name;
            classLvClass.append(option);
        });

        generateClassLvCodes();

        classLevelSetter.querySelectorAll('select').forEach( (element) => {
            element.onchange = function(){
                generateClassLvCodes();
            };
        });
        classLevelSetter.querySelectorAll('input').forEach( (element) => {
            element.oninput = function(){
                generateClassLvCodes();
            };
        });

        // Character Renamer
        generateChRenameCodes();

        characterRenamer.querySelectorAll('input').forEach( (element) => {
            element.oninput = function(){
                generateChRenameCodes();
            };
        });

        // Spell Teacher
        magic = await fetchJSON(magicJson);
        let categoryName = '';
        let fieldset = null;
        magic.forEach( (item) => {
            if ( abilityType[item.typ]['name'] !== categoryName ) {
                if (fieldset !== null)
                    spTeachSpells.appendChild(fieldset);
                categoryName = abilityType[item.typ]['name'];
                fieldset = document.createElement('fieldset');
                let legend = document.createElement('legend');
                    let classImg = document.createElement('img');
                        classImg.src = abilityType[item.typ]['icon'];
                    let legendText = document.createElement('span');
                        legendText.textContent = categoryName;
                    let selectAllLabel = document.createElement('label');
                        let selectAll = document.createElement('input');
                            selectAll.type = 'checkbox';
                        selectAllLabel.innerHTML += '全选';
                        selectAllLabel.appendChild(selectAll);
                    legend.append(classImg, legendText, selectAllLabel);
                fieldset.appendChild(legend);
            }
            let input = document.createElement('input');
                input.type = 'checkbox';
                input.id = item.id;
            let label = document.createElement('label');
                label.appendChild(input);
                if (item.unique)
                    label.classList.add('orange');
                else if ([219,220,226].includes(item.id))
                    label.classList.add('red');
                let spellName = document.createElement('span');
                    spellName.innerHTML += item.name;
                label.appendChild(spellName);
            let breaker = document.createElement('br');
            fieldset.append(label, breaker);
        });
        spTeachSpells.appendChild(fieldset);

        spellTeacher.querySelectorAll('input').forEach( (element) => {
            element.oninput = function(){
                if (!this.id) {
                    let groupChecks = this.closest('fieldset').querySelectorAll('input[id]');
                    if (this.checked) {
                        groupChecks.forEach( (box) => {
                            box.checked = true;
                        });
                    } else {
                        groupChecks.forEach( (box) => {
                            box.checked = false;
                        });
                    }
                } else if (element.type === 'checkbox') {
                    this.closest('fieldset').querySelector('input:not([id])').checked = this.closest('fieldset').querySelectorAll('input[id]:not(:checked)').length === 0;
                }
                generateSpTeachCodes();
            };
        });
    }

    function generateTempTweakerCodes(selector = null) {
        tempTweakerResult.innerHTML = '';
        let customTemplate = null;
        if (tempTweakerTemplate.options[tempTweakerTemplate.selectedIndex].text.startsWith('自定义')) {
            tempTweakerRace.parentNode.classList.remove('hidden');
            customTemplate = racialTypes.find((row) => row['id'] === parseInt(tempTweakerRace.value));
            tempTweakerVoice.parentNode.classList.remove('hidden');
            if (selector && selector.id === 'tempTweakerRace') {
                if ( customTemplate.classSet === 0) tempTweakerCcset.value = 0;
                else tempTweakerCcset.value = customTemplate.classSet;
                tempTweakerVoice.value = customTemplate.voice;
            }
        } else {
            tempTweakerRace.parentNode.classList.add('hidden');
            tempTweakerVoice.parentNode.classList.add('hidden');
        }

        if (tempTweakerTemplate.value === '') {
            tempTweakerResult.innerHTML = '<span class="red">未选择角色模板</span>';
        } else if ( tempTweakerSprite.value === '' && tempTweakerColor.value === '' && tempTweakerPortrait.value === '' && tempTweakerCcset.value === '' ) {
            tempTweakerResult.innerHTML = '<span class="red">未选择任何修改项</span>';
        } else if ( customTemplate && (tempTweakerSprite.value === '' || tempTweakerColor.value === '' || tempTweakerPortrait.value === '' ||  tempTweakerCcset.value === '')) {
            tempTweakerResult.innerHTML = '<span class="red">自定义模板必须同时选择外观、配色、头像与转职组</span>';
        } else {
            let template = parseInt(tempTweakerTemplate.value);
            tempTweakerResult.innerHTML += '_C0 Template Change (' + tempTweakerTemplate.options[tempTweakerTemplate.selectedIndex].text + ')';
            if (tempTweakerSprite.value !== '') {
                let sprite = parseInt(tempTweakerSprite.value);
                tempTweakerResult.innerHTML += '<br>_L 0x00' + decToHex(parseInt('4B138C', 16) + 64 * (template - 1), 3) + ' 0x000000' + decToHex(sprite, 1);
                if (template === 1)
                    tempTweakerResult.innerHTML += '<br>_L 0x00471E10 0x000000' + decToHex(sprite, 1) + '<br>_L 0x00471E12 0x000000' + decToHex(sprite, 1);
                if (template === 2)
                    tempTweakerResult.innerHTML += '<br>_L 0x00471E88 0x000000' + decToHex(sprite, 1) + '<br>_L 0x00471E8A 0x000000' + decToHex(sprite, 1);
                if (template === 3)
                    tempTweakerResult.innerHTML += '<br>_L 0x00471FF0 0x000000' + decToHex(sprite, 1) + '<br>_L 0x00471FF2 0x000000' + decToHex(sprite, 1);
            }
            if (tempTweakerColor.value !== '') {
                let color = parseInt(tempTweakerColor.value);
                tempTweakerResult.innerHTML += '<br>_L 0x00' + decToHex(parseInt('4B138F', 16) + 64 * (template - 1), 3) + ' 0x000000' + decToHex(color, 1);
                if (template === 1)
                    tempTweakerResult.innerHTML += '<br>_L 0x00471E14 0x000000' + decToHex(color, 1);
                if (template === 2)
                    tempTweakerResult.innerHTML += '<br>_L 0x00471E8C 0x000000' + decToHex(color, 1);
                if (template === 3)
                    tempTweakerResult.innerHTML += '<br>_L 0x00471FF4 0x000000' + decToHex(color, 1);
            }
            if (tempTweakerPortrait.value !== '') {
                let portrait = parseInt(tempTweakerPortrait.value);
                tempTweakerResult.innerHTML += '<br>_L 0x10' + decToHex(parseInt('4B1392', 16) + 64 * (template - 1), 3) + ' 0x0000' + decToHex(portrait, 2);
                if (template === 1)
                    tempTweakerResult.innerHTML += '<br>_L 0x80471DEA 0x000E0001<br>_L 0x1000' + decToHex(portrait, 2) + ' 0x00000000';
                if (template === 2)
                    tempTweakerResult.innerHTML += '<br>_L 0x80471E62 0x000E0001<br>_L 0x1000' + decToHex(portrait, 2) + ' 0x00000000';
                if (template === 3)
                    tempTweakerResult.innerHTML += '<br>_L 0x80471FCA 0x000E0001<br>_L 0x1000' + decToHex(portrait, 2) + ' 0x00000000';
            }
            if (tempTweakerCcset.value !== '') {
                let classSet = parseInt(tempTweakerCcset.value);
                tempTweakerResult.innerHTML += '<br>_L 0x00' + decToHex(parseInt('4B138A', 16) + 64 * (template - 1), 3) + ' 0x000000' + decToHex(classSet, 1);
            }

            if (customTemplate) {
                let defaultTemplate = templates.find((row) => row['id'] === customTemplate.default);
                tempTweakerResult.innerHTML += '<br>_L 0x10' + decToHex(parseInt('4B1362', 16) + 64 * (template - 1), 3) + ' 0x0000' + decToHex(customTemplate.gender, 1) + decToHex(customTemplate.race, 1);
                tempTweakerResult.innerHTML += '<br>_L 0x00' + decToHex(parseInt('4B1364', 16) + 64 * (template - 1), 3) + ' 0x000000' + decToHex(tempTweakerVoice.value, 1);
                tempTweakerResult.innerHTML += '<br>_L 0x00' + decToHex(parseInt('4B1366', 16) + 64 * (template - 1), 3) + ' 0x000000' + decToHex(customTemplate.race === 8 ? 249 : 248, 1);
                tempTweakerResult.innerHTML += '<br>_L 0x00' + decToHex(parseInt('4B1368', 16) + 64 * (template - 1), 3) + ' 0x000000' + decToHex(customTemplate.noItems, 1);
                tempTweakerResult.innerHTML += '<br>_L 0x00' + decToHex(parseInt('4B1380', 16) + 64 * (template - 1), 3) + ' 0x000000' + decToHex(defaultTemplate.rt, 1);
                tempTweakerResult.innerHTML += '<br>_L 0x00' + decToHex(parseInt('4B1382', 16) + 64 * (template - 1), 3) + ' 0x000000' + decToHex(customTemplate.movement, 1);
                tempTweakerResult.innerHTML += '<br>_L 0x00' + decToHex(parseInt('4B138B', 16) + 64 * (template - 1), 3) + ' 0x000000' + decToHex(customTemplate.classSet, 1);
                tempTweakerResult.innerHTML += '<br>_L 0x00' + decToHex(parseInt('4B138E', 16) + 64 * (template - 1), 3) + ' 0x000000' + decToHex(customTemplate.large ? 6 : 0, 1);
                tempTweakerResult.innerHTML += '<br>_L 0x00' + decToHex(parseInt('4B1391', 16) + 64 * (template - 1), 3) + ' 0x000000' + decToHex(customTemplate.scavengeGroup, 1);
            }
        }
    }

    function generateTempTweakerSwitchCodes() {

        tempTweakerSwitchResult.innerHTML = '';
        if (tempTweakerSwitchRoster.value === '') {
            tempTweakerSwitchResult.innerHTML = '<span class="red">未选择队列槽位</span>';
        } else if (tempTweakerTemplate.value === '') {
            tempTweakerSwitchResult.innerHTML = '<span class="red">未在模板修改器中选择模板</span>';
        } else {
            let rosterSlot = parseInt(tempTweakerSwitchRoster.value);
            let template = parseInt(tempTweakerTemplate.value);
            tempTweakerSwitchResult.innerHTML += '_C0 Change Unit ' + rosterSlot + ' template to ' + tempTweakerTemplate.options[tempTweakerTemplate.selectedIndex].text;
            tempTweakerSwitchResult.innerHTML += '<br>_L 0x10' + decToHex(parseInt('2D84A4', 16) + 1164 * (rosterSlot - 1), 3) + ' 0x0000' + decToHex(template, 2);
        }
    }

    function generateClassLvCodes() {
        classLvClass.disabled = classLvAll.checked;

        classLvResult.innerHTML = '';
        if (!classLvClass.disabled && classLvClass.value === '') {
            classLvResult.innerHTML = '<span class="red">未选择职业</span>';
        } else if ( classLvLevel.value === '' || classLvLevel.value < 1 || classLvLevel.value > 50 ) {
            classLvResult.innerHTML = '<span class="red">未输入有效等级</span>';
        } else if (classLvAll.checked) {
            let level = parseInt(classLvLevel.value);
            let exp = level/2 * (level - 1) * 40;
            classLvResult.innerHTML += '_C0 Set All Classes to level ' + classLvLevel.value;
            classLvResult.innerHTML += '<br>_L 0x402E7E90 0x00500002';
            classLvResult.innerHTML += '<br>_L 0x000000' + decToHex(level, 1) + ' 0x00000000';
            classLvResult.innerHTML += '<br>_L 0x402E7E94 0x00500002';
            classLvResult.innerHTML += '<br>_L 0x0000' + decToHex(exp, 2) + ' 0x00000000';
        } else {
            let targetClass = parseInt(classLvClass.value);
            let level = parseInt(classLvLevel.value);
            let exp = level/2 * (level - 1) * 40;
            classLvResult.innerHTML += '_C0 Set ' + classLvClass.options[classLvClass.selectedIndex].text + ' to level ' + classLvLevel.value;
            classLvResult.innerHTML += '<br>_L 0x20' + decToHex(parseInt('2E7E98', 16) + 8 * (targetClass - 1), 3) + ' 0x000000' + decToHex(level, 1);
            classLvResult.innerHTML += '<br>_L 0x20' + decToHex(parseInt('2E7E9C', 16) + 8 * (targetClass - 1), 3) + ' 0x0000' + decToHex(exp, 2);
        }
    }

    function generateChRenameCodes() {

        chRenameResult.innerHTML = '';
        if (chRenameRoster.value === '') {
            chRenameResult.innerHTML = '<span class="red">未选择队列槽位</span>';
        } else if ( chRenameName.value === '' || chRenameName.value.length > 22 ) {
            chRenameResult.innerHTML = '<span class="red">未输入有效名称</span>';
        } else {
            let rosterSlot = parseInt(chRenameRoster.value);
            let newName = '␂' + chRenameName.value;
            chRenameResult.innerHTML += '_C0 Rename Unit ' + chRenameRoster.value + ' to ' + chRenameName.value;
            let nameSegment = '';
            for (let i = 0; i < 24; i++) {
                if (newName.charAt(i))
                    nameSegment = decToHex(characterSymbols.find((row) => row['char'] === newName.charAt(i)).id, 1)  + nameSegment;
                else
                    nameSegment = '00' + nameSegment;
                if (i % 4 === 3) {
                    chRenameResult.innerHTML += '<br>_L 0x20' + decToHex(parseInt('2D847C', 16) + 1164 * (rosterSlot - 1) + (i - 3), 3) + ' 0x' + nameSegment;
                    nameSegment = '';
                }
            }
            chRenameResult.innerHTML += '<br>_L 0x80' + decToHex(parseInt('2D8494', 16) + 1164 * (rosterSlot - 1), 3) + ' 0x000F0001';
            chRenameResult.innerHTML += '<br>_L 0x00000000 0x00000000';
        }
    }

    function generateSpTeachCodes() {

        spTeachResult.innerHTML = '';
        if (spTeachRoster.value === '') {
            spTeachResult.innerHTML = '<span class="red">未选择队列槽位</span>';
        } else {
            let rosterSlot = parseInt(spTeachRoster.value);
            spTeachResult.innerHTML += '_C0 Set Learned Spells For Unit ' + rosterSlot;
            let selectedSpellIds = [];
            let selectedSpells = document.querySelectorAll('#spTeachSpells input[id]:checked');
            selectedSpells.forEach( (element) => {
                selectedSpellIds.push(parseInt(element.id));
            });
            let spellSum = 0;
            let spellSegment = '';
            for (let i = 0; i < 264; i++) {
                if (selectedSpellIds.includes(i))
                    spellSum += 2 ** (i % 8);
                if ( i > 0 && i % 8 === 7) {
                    spellSegment = decToHex(spellSum, 1)  + spellSegment;
                    spellSum = 0;
                }
                if ( i > 0 && i % 24 === 23) {
                    spTeachResult.innerHTML += '<br>_L 0x20' + decToHex(parseInt('2D8586', 16) + 1164 * (rosterSlot - 1) + 3 * (parseInt(i / 24)), 3) + ' 0x00' + spellSegment;
                    spellSegment = '';
                }
            }
        }
    }

    function decToHex(number, bytes) {
        return number.toString(16).toUpperCase().padStart(bytes * 2, '0');
    }

    const characterTemplates = [
        {
            "id": 1,
            "name": "德尼姆"
        },
        {
            "id": 2,
            "name": "瓦伊斯"
        },
        {
            "id": 3,
            "name": "卡秋娅"
        },
        {
            "id": 4,
            "name": "兰斯洛特"
        },
        {
            "id": 5,
            "name": "沃伦"
        },
        {
            "id": 6,
            "name": "卡诺普斯"
        },
        {
            "id": 7,
            "name": "米尔丁"
        },
        {
            "id": 8,
            "name": "吉尔达斯"
        },
        {
            "id": 9,
            "name": "赛莉娅"
        },
        {
            "id": 10,
            "name": "雪莉"
        },
        {
            "id": 11,
            "name": "西斯缇娜"
        },
        {
            "id": 12,
            "name": "奥莉维亚"
        },
        {
            "id": 13,
            "name": "德妮布"
        },
        {
            "id": 16,
            "name": "多纳尔托"
        },
        {
            "id": 17,
            "name": "福尔卡特"
        },
        {
            "id": 18,
            "name": "巴因"
        },
        {
            "id": 19,
            "name": "阿洛塞尔"
        },
        {
            "id": 20,
            "name": "霍比林"
        },
        {
            "id": 21,
            "name": "朱南"
        },
        {
            "id": 22,
            "name": "奥克希奥努"
        },
        {
            "id": 23,
            "name": "扎潘"
        },
        {
            "id": 24,
            "name": "迪沃尔德"
        },
        {
            "id": 25,
            "name": "欧莉亚丝"
        },
        {
            "id": 26,
            "name": "鲁德鲁姆"
        },
        {
            "id": 27,
            "name": "甘普"
        },
        {
            "id": 28,
            "name": "尤莉亚"
        },
        {
            "id": 29,
            "name": "克雷西达"
        },
        {
            "id": 30,
            "name": "奥兹玛"
        },
        {
            "id": 31,
            "name": "林德尔"
        },
        {
            "id": 32,
            "name": "雷欧纳尔"
        },
        {
            "id": 33,
            "name": "拉维妮丝"
        },
        {
            "id": 34,
            "name": "阿泽尔斯坦"
        },
        {
            "id": 38,
            "name": "艾尔里格"
        },
        {
            "id": 39,
            "name": "小贝尔达"
        },
        {
            "id": 40,
            "name": "小奥布达"
        },
        {
            "id": 133,
            "name": "莎拉"
        },
        {
            "id": 134,
            "name": "沃尔特尔"
        },
        {
            "id": 135,
            "name": "菲利西亚"
        },
        {
            "id": 136,
            "name": "查莫斯"
        },
        {
            "id": 137,
            "name": "菲丝塔"
        },
        {
            "id": 138,
            "name": "塔穆兹"
        },
        {
            "id": 35,
            "name": "自定义 1"
        },
        {
            "id": 36,
            "name": "自定义 2"
        },
        {
            "id": 37,
            "name": "自定义 3"
        },
        {
            "id": 153,
            "name": "自定义 4"
        },
        {
            "id": 239,
            "name": "自定义 5"
        },
        {
            "id": 240,
            "name": "自定义 6"
        },
        {
            "id": 247,
            "name": "自定义 7"
        },
        {
            "id": 248,
            "name": "自定义 8"
        },
        {
            "id": 255,
            "name": "自定义 9"
        },
        {
            "id": 320,
            "name": "自定义 10"
        },
        {
            "id": 321,
            "name": "自定义 11"
        },
        {
            "id": 322,
            "name": "自定义 12"
        },
        {
            "id": 323,
            "name": "自定义 13"
        },
        {
            "id": 324,
            "name": "自定义 14"
        },
        {
            "id": 325,
            "name": "自定义 15"
        },
        {
            "id": 326,
            "name": "自定义 16"
        },
        {
            "id": 327,
            "name": "自定义 17"
        },
        {
            "id": 432,
            "name": "自定义 18"
        },
        {
            "id": 433,
            "name": "自定义 19"
        },
        {
            "id": 434,
            "name": "自定义 20"
        },
        {
            "id": 435,
            "name": "自定义 21"
        },
        {
            "id": 436,
            "name": "自定义 22"
        },
        {
            "id": 437,
            "name": "自定义 23"
        },
        {
            "id": 438,
            "name": "自定义 24"
        },
        {
            "id": 439,
            "name": "自定义 25"
        },
        {
            "id": 440,
            "name": "自定义 26"
        },
        {
            "id": 441,
            "name": "自定义 27"
        },
        {
            "id": 442,
            "name": "自定义 28"
        },
        {
            "id": 443,
            "name": "自定义 29"
        },
        {
            "id": 444,
            "name": "自定义 30"
        },
        {
            "id": 445,
            "name": "自定义 31"
        },
        {
            "id": 446,
            "name": "自定义 32"
        },
        {
            "id": 447,
            "name": "自定义 33"
        },
        {
            "id": 448,
            "name": "自定义 34"
        },
        {
            "id": 449,
            "name": "自定义 35"
        },
        {
            "id": 450,
            "name": "自定义 36"
        },
        {
            "id": 451,
            "name": "自定义 37"
        },
        {
            "id": 452,
            "name": "自定义 38"
        },
        {
            "id": 453,
            "name": "自定义 39"
        },
        {
            "id": 454,
            "name": "自定义 40"
        },
        {
            "id": 455,
            "name": "自定义 41"
        },
        {
            "id": 456,
            "name": "自定义 42"
        },
        {
            "id": 457,
            "name": "自定义 43"
        },
        {
            "id": 458,
            "name": "自定义 44"
        },
        {
            "id": 459,
            "name": "自定义 45"
        },
        {
            "id": 460,
            "name": "自定义 46"
        },
        {
            "id": 461,
            "name": "自定义 47"
        },
        {
            "id": 462,
            "name": "自定义 48"
        },
        {
            "id": 463,
            "name": "自定义 49"
        },
        {
            "id": 464,
            "name": "自定义 50"
        },
        {
            "id": 465,
            "name": "自定义 51"
        },
        {
            "id": 466,
            "name": "自定义 52"
        },
        {
            "id": 467,
            "name": "自定义 53"
        },
        {
            "id": 468,
            "name": "自定义 54"
        },
        {
            "id": 469,
            "name": "自定义 55"
        },
        {
            "id": 470,
            "name": "自定义 56"
        },
        {
            "id": 471,
            "name": "自定义 57"
        },
        {
            "id": 472,
            "name": "自定义 58"
        },
        {
            "id": 473,
            "name": "自定义 59"
        },
        {
            "id": 474,
            "name": "自定义 60"
        },
        {
            "id": 475,
            "name": "自定义 61"
        },
        {
            "id": 476,
            "name": "自定义 62"
        },
        {
            "id": 477,
            "name": "自定义 63"
        },
        {
            "id": 478,
            "name": "自定义 64"
        },
        {
            "id": 479,
            "name": "自定义 65"
        },
        {
            "id": 480,
            "name": "自定义 66"
        },
        {
            "id": 481,
            "name": "自定义 67"
        },
        {
            "id": 482,
            "name": "自定义 68"
        },
        {
            "id": 483,
            "name": "自定义 69"
        },
        {
            "id": 484,
            "name": "自定义 70"
        },
        {
            "id": 485,
            "name": "自定义 71"
        },
        {
            "id": 486,
            "name": "自定义 72"
        },
        {
            "id": 487,
            "name": "自定义 73"
        },
        {
            "id": 488,
            "name": "自定义 74"
        },
        {
            "id": 489,
            "name": "自定义 75"
        },
        {
            "id": 503,
            "name": "自定义 76"
        }
    ];

    const racialTypes = [
        {
            'id': 1,
            'name': '人类（男）',
            'large': false,
            'race': 1,
            'gender': 0,
            'voice': 0,
            'noItems': 0,
            'default': 162,
            'classSet': 1,
            'scavengeGroup': 1,
            'movement': 0
        },
        {
            'id': 2,
            'name': '人类（女）',
            'large': false,
            'race': 1,
            'gender': 1,
            'voice': 2,
            'noItems': 0,
            'default': 166,
            'classSet': 1,
            'scavengeGroup': 1,
            'movement': 0
        },
        {
            'id': 3,
            'name': '有翼人（男）',
            'large': false,
            'race': 1,
            'gender': 0,
            'voice': 0,
            'noItems': 0,
            'default': 170,
            'classSet': 2,
            'scavengeGroup': 2,
            'movement': 5
        },
        {
            'id': 4,
            'name': '有翼人（女）',
            'large': false,
            'race': 1,
            'gender': 1,
            'voice': 2,
            'noItems': 0,
            'default': 170,
            'classSet': 2,
            'scavengeGroup': 2,
            'movement': 5
        },
        {
            'id': 5,
            'name': '蜥蜴人（男）',
            'large': false,
            'race': 3,
            'gender': 0,
            'voice': 1,
            'noItems': 0,
            'default': 174,
            'classSet': 3,
            'scavengeGroup': 3,
            'movement': 0
        },
        {
            'id': 6,
            'name': '蜥蜴人（女）',
            'large': false,
            'race': 3,
            'gender': 1,
            'voice': 3,
            'noItems': 0,
            'default': 174,
            'classSet': 3,
            'scavengeGroup': 3,
            'movement': 0
        },
        {
            'id': 7,
            'name': '拉米亚',
            'large': false,
            'race': 3,
            'gender': 1,
            'voice': 3,
            'noItems': 0,
            'default': 178,
            'classSet': 4,
            'scavengeGroup': 4,
            'movement': 0
        },
        {
            'id': 8,
            'name': '兽人',
            'large': false,
            'race': 6,
            'gender': 0,
            'voice': 1,
            'noItems': 0,
            'default': 182,
            'classSet': 5,
            'scavengeGroup': 5,
            'movement': 0
        },
        {
            'id': 9,
            'name': '骷髅（男）',
            'large': false,
            'race': 8,
            'gender': 0,
            'voice': 4,
            'noItems': 0,
            'default': 186,
            'classSet': 6,
            'scavengeGroup': 6,
            'movement': 0
        },
        {
            'id': 10,
            'name': '骷髅（女）',
            'large': false,
            'race': 8,
            'gender': 1,
            'voice': 4,
            'noItems': 0,
            'default': 190,
            'classSet': 6,
            'scavengeGroup': 6,
            'movement': 0
        },
        {
            'id': 11,
            'name': '幽灵（男）',
            'large': false,
            'race': 8,
            'gender': 0,
            'voice': 4,
            'noItems': 0,
            'default': 194,
            'classSet': 7,
            'scavengeGroup': 6,
            'movement': 4
        },
        {
            'id': 12,
            'name': '幽灵（女）',
            'large': false,
            'race': 8,
            'gender': 1,
            'voice': 4,
            'noItems': 0,
            'default': 198,
            'classSet': 7,
            'scavengeGroup': 6,
            'movement': 4
        },
        {
            'id': 13,
            'name': '妖精',
            'large': false,
            'race': 7,
            'gender': 1,
            'voice': 2,
            'noItems': 0,
            'default': 202,
            'classSet': 8,
            'scavengeGroup': 7,
            'movement': 6
        },
        {
            'id': 14,
            'name': '小恶魔',
            'large': false,
            'race': 6,
            'gender': 0,
            'voice': 4,
            'noItems': 0,
            'default': 206,
            'classSet': 9,
            'scavengeGroup': 8,
            'movement': 6
        },
        {
            'id': 15,
            'name': '南瓜头（男）',
            'large': false,
            'race': 9,
            'gender': 0,
            'voice': 0,
            'noItems': 0,
            'default': 210,
            'classSet': 10,
            'scavengeGroup': 9,
            'movement': 0
        },
        {
            'id': 16,
            'name': '南瓜头（女）',
            'large': false,
            'race': 9,
            'gender': 1,
            'voice': 2,
            'noItems': 0,
            'default': 210,
            'classSet': 10,
            'scavengeGroup': 9,
            'movement': 0
        },
        {
            'id': 17,
            'name': '龙族',
            'large': true,
            'race': 4,
            'gender': 0,
            'voice': 7,
            'noItems': 1,
            'default': 214,
            'classSet': 11,
            'scavengeGroup': 10,
            'movement': 0
        },
        {
            'id': 18,
            'name': '九头蛇',
            'large': true,
            'race': 4,
            'gender': 0,
            'voice': 7,
            'noItems': 1,
            'default': 218,
            'classSet': 0,
            'scavengeGroup': 11,
            'movement': 0
        },
        {
            'id': 19,
            'name': '狮鹫',
            'large': true,
            'race': 2,
            'gender': 0,
            'voice': 5,
            'noItems': 1,
            'default': 222,
            'classSet': 0,
            'scavengeGroup': 13,
            'movement': 5
        },
        {
            'id': 20,
            'name': '石化鸡',
            'large': true,
            'race': 2,
            'gender': 0,
            'voice': 5,
            'noItems': 1,
            'default': 226,
            'classSet': 0,
            'scavengeGroup': 14,
            'movement': 5
        },
        {
            'id': 21,
            'name': '章鱼',
            'large': true,
            'race': 2,
            'gender': 0,
            'voice': 6,
            'noItems': 1,
            'default': 230,
            'classSet': 0,
            'scavengeGroup': 15,
            'movement': 0
        },
        {
            'id': 22,
            'name': '独眼巨人',
            'large': true,
            'race': 2,
            'gender': 0,
            'voice': 6,
            'noItems': 0,
            'default': 234,
            'classSet': 0,
            'scavengeGroup': 16,
            'movement': 0
        },
        {
            'id': 23,
            'name': '魔像',
            'large': true,
            'race': 9,
            'gender': 0,
            'voice': 6,
            'noItems': 1,
            'default': 238,
            'classSet': 0,
            'scavengeGroup': 12,
            'movement': 0
        }
    ];

    const voiceTypes = [
        {
            'id': 0,
            'name': '男性（青年）'
        },
        {
            'id': 1,
            'name': '男性（壮年）'
        },
        {
            'id': 2,
            'name': '女性（青年）'
        },
        {
            'id': 3,
            'name': '女性（成熟）'
        },
        {
            'id': 4,
            'name': '不死族'
        },
        {
            'id': 5,
            'name': '飞行魔兽'
        },
        {
            'id': 6,
            'name': '魔兽'
        },
        {
            'id': 7,
            'name': '龙族'
        }
    ]

    const characterSprites = [
        {
            'id': 0,
            'name': '随职业变化'
        },
        {
            'id': 5,
            'name': '安多拉斯'
        },
        {
            'id': 6,
            'name': '女弓箭手'
        },
        {
            'id': 7,
            'name': '男弓箭手'
        },
        {
            'id': 8,
            'name': '阿泽尔斯坦'
        },
        {
            'id': 10,
            'name': '巴尔泽冯'
        },
        {
            'id': 12,
            'name': '巴尔巴斯'
        },
        {
            'id': 13,
            'name': '女驯兽师'
        },
        {
            'id': 14,
            'name': '男驯兽师'
        },
        {
            'id': 15,
            'name': '女狂战士'
        },
        {
            'id': 16,
            'name': '男狂战士'
        },
        {
            'id': 21,
            'name': '卡诺普斯'
        },
        {
            'id': 22,
            'name': '女牧师'
        },
        {
            'id': 23,
            'name': '男牧师'
        },
        {
            'id': 24,
            'name': '石化鸡'
        },
        {
            'id': 25,
            'name': '克雷西达'
        },
        {
            'id': 26,
            'name': '独眼巨人'
        },
        {
            'id': 27,
            'name': '卡秋娅（伪）'
        },
        {
            'id': 28,
            'name': '德妮布'
        },
        {
            'id': 29,
            'name': '德尼姆'
        },
        {
            'id': 30,
            'name': '德尼姆（领主）'
        },
        {
            'id': 31,
            'name': '女天使骑士'
        },
        {
            'id': 32,
            'name': '男天使骑士'
        },
        {
            'id': 33,
            'name': '圣殿骑士'
        },
        {
            'id': 34,
            'name': '多尔加鲁亚'
        },
        {
            'id': 35,
            'name': '食人魔'
        },
        {
            'id': 36,
            'name': '光龙 (Arc Dragon)'
        },
        {
            'id': 37,
            'name': '风龙 (Cloud Dragon)'
        },
        {
            'id': 38,
            'name': '暗龙 (Dark Dragon)'
        },
        {
            'id': 39,
            'name': '土龙 (Earth Dragon)'
        },
        {
            'id': 40,
            'name': '火龙 (Flame Dragon)'
        },
        {
            'id': 41,
            'name': '水龙 (Flood Dragon)'
        },
        {
            'id': 42,
            'name': '冰龙 (Frost Dragon)'
        },
        {
            'id': 43,
            'name': '雷龙 (Thunder Dragon)'
        },
        {
            'id': 44,
            'name': '女龙骑士'
        },
        {
            'id': 45,
            'name': '男龙骑士'
        },
        {
            'id': 46,
            'name': '妖精'
        },
        {
            'id': 47,
            'name': '老年女巫'
        },
        {
            'id': 48,
            'name': '甘普'
        },
        {
            'id': 49,
            'name': '幽灵'
        },
        {
            'id': 52,
            'name': '黏土魔像'
        },
        {
            'id': 53,
            'name': '铁魔像'
        },
        {
            'id': 54,
            'name': '石魔像'
        },
        {
            'id': 55,
            'name': '巴尔德魔像'
        },
        {
            'id': 56,
            'name': '小恶魔'
        },
        {
            'id': 57,
            'name': '狮鹫'
        },
        {
            'id': 58,
            'name': '吉尔达斯'
        },
        {
            'id': 59,
            'name': '女火枪手'
        },
        {
            'id': 60,
            'name': '男火枪手'
        },
        {
            'id': 61,
            'name': '有翼人'
        },
        {
            'id': 62,
            'name': '霍比林'
        },
        {
            'id': 63,
            'name': '九头蛇'
        },
        {
            'id': 64,
            'name': '卡秋娅'
        },
        {
            'id': 65,
            'name': '黑化卡秋娅'
        },
        {
            'id': 66,
            'name': '卡秋娅公主'
        },
        {
            'id': 68,
            'name': '女骑士'
        },
        {
            'id': 69,
            'name': '男骑士'
        },
        {
            'id': 70,
            'name': '拉米亚'
        },
        {
            'id': 71,
            'name': '兰斯洛特'
        },
        {
            'id': 72,
            'name': '兰斯洛特·塔塔罗斯'
        },
        {
            'id': 74,
            'name': '雷欧纳尔'
        },
        {
            'id': 75,
            'name': '女巫妖'
        },
        {
            'id': 76,
            'name': '男巫妖'
        },
        {
            'id': 77,
            'name': '林德尔'
        },
        {
            'id': 78,
            'name': '蜥蜴人'
        },
        {
            'id': 81,
            'name': '马尔提姆'
        },
        {
            'id': 84,
            'name': '米尔丁'
        },
        {
            'id': 85,
            'name': '老年男巫'
        },
        {
            'id': 87,
            'name': '女死灵法师'
        },
        {
            'id': 88,
            'name': '男死灵法师'
        },
        {
            'id': 89,
            'name': '女忍'
        },
        {
            'id': 90,
            'name': '忍者'
        },
        {
            'id': 91,
            'name': '尼巴斯'
        },
        {
            'id': 92,
            'name': '章鱼'
        },
        {
            'id': 93,
            'name': '奥莉维亚'
        },
        {
            'id': 94,
            'name': '兽人'
        },
        {
            'id': 95,
            'name': '欧莉亚丝'
        },
        {
            'id': 96,
            'name': '奥兹'
        },
        {
            'id': 97,
            'name': '奥兹玛'
        },
        {
            'id': 99,
            'name': '南瓜头'
        },
        {
            'id': 100,
            'name': '拉维妮丝'
        },
        {
            'id': 101,
            'name': '罗德里克'
        },
        {
            'id': 104,
            'name': '女盗贼'
        },
        {
            'id': 105,
            'name': '男盗贼'
        },
        {
            'id': 106,
            'name': '赛莉娅'
        },
        {
            'id': 107,
            'name': '雪莉'
        },
        {
            'id': 108,
            'name': '西斯缇娜'
        },
        {
            'id': 109,
            'name': '骷髅'
        },
        {
            'id': 110,
            'name': '魔女'
        },
        {
            'id': 111,
            'name': '术士'
        },
        {
            'id': 112,
            'name': '女剑豪'
        },
        {
            'id': 113,
            'name': '男剑豪'
        },
        {
            'id': 114,
            'name': '女恐怖骑士'
        },
        {
            'id': 115,
            'name': '男恐怖骑士'
        },
        {
            'id': 116,
            'name': '女武神'
        },
        {
            'id': 117,
            'name': '魔剑士'
        },
        {
            'id': 119,
            'name': '瓦伊斯'
        },
        {
            'id': 121,
            'name': '沃拉克'
        },
        {
            'id': 123,
            'name': '沃伦'
        },
        {
            'id': 124,
            'name': '女战士'
        },
        {
            'id': 125,
            'name': '男战士'
        },
        {
            'id': 126,
            'name': '女巫 (Enchantress)'
        },
        {
            'id': 127,
            'name': '男巫'
        },
        {
            'id': 131,
            'name': '尤莉亚'
        },
        {
            'id': 132,
            'name': '扎埃博斯'
        }
    ];

    const spriteColors = [
        {
            'id': 0,
            'name': '玩家阵营（绿/蓝）'
        },
        {
            'id': 1,
            'name': '巴克拉姆（紫/红）'
        },
        {
            'id': 2,
            'name': '加尔加斯坦（棕/藏青）'
        },
        {
            'id': 3,
            'name': '不死族（绿/紫）'
        },
        {
            'id': 4,
            'name': '解放军（青/棕）'
        },
        {
            'id': 5,
            'name': '盗贼团（黑/红）'
        },
        {
            'id': 6,
            'name': '其他（紫）'
        },
        {
            'id': 10,
            'name': '特殊配色 1（金/红）'
        },
        {
            'id': 11,
            'name': '特殊配色 2（银/蓝）'
        },
        {
            'id': 14,
            'name': '特殊配色 3（红/黑）'
        },
        {
            'id': 15,
            'name': '特殊配色 4（红/蓝）'
        },
        {
            'id': 255,
            'name': '随阵营变化'
        }
    ];

    const characterPortraits = [
        {
            'id': 0,
            'name': '随职业变化'
        },
        {
            'id': 1,
            'name': '女子'
        },
        {
            'id': 2,
            'name': '瓦伊斯之父'
        },
        {
            'id': 3,
            'name': '老妇人'
        },
        {
            'id': 4,
            'name': '布莱姆'
        },
        {
            'id': 5,
            'name': '阿洛塞尔（NPC）'
        },
        {
            'id': 6,
            'name': '阿洛塞尔'
        },
        {
            'id': 7,
            'name': '安多拉斯'
        },
        {
            'id': 8,
            'name': '女弓箭手 1'
        },
        {
            'id': 9,
            'name': '女弓箭手 2'
        },
        {
            'id': 10,
            'name': '女弓箭手 3'
        },
        {
            'id': 11,
            'name': '女弓箭手 4'
        },
        {
            'id': 12,
            'name': '女弓箭手 5'
        },
        {
            'id': 13,
            'name': '女弓箭手 6'
        },
        {
            'id': 14,
            'name': '女弓箭手 7'
        },
        {
            'id': 15,
            'name': '女弓箭手 8'
        },
        {
            'id': 16,
            'name': '女弓箭手 9'
        },
        {
            'id': 17,
            'name': '女弓箭手 10'
        },
        {
            'id': 18,
            'name': '男弓箭手 1'
        },
        {
            'id': 19,
            'name': '男弓箭手 2'
        },
        {
            'id': 20,
            'name': '男弓箭手 3'
        },
        {
            'id': 21,
            'name': '男弓箭手 4'
        },
        {
            'id': 22,
            'name': '男弓箭手 5'
        },
        {
            'id': 23,
            'name': '男弓箭手 6'
        },
        {
            'id': 24,
            'name': '男弓箭手 7'
        },
        {
            'id': 25,
            'name': '男弓箭手 8'
        },
        {
            'id': 26,
            'name': '男弓箭手 9'
        },
        {
            'id': 27,
            'name': '男弓箭手 10'
        },
        {
            'id': 28,
            'name': '阿泽尔斯坦'
        },
        {
            'id': 29,
            'name': '阿泽尔斯坦（悲伤）'
        },
        {
            'id': 30,
            'name': '巴尔巴托斯'
        },
        {
            'id': 31,
            'name': '巴尔泽冯'
        },
        {
            'id': 32,
            'name': '巴尔巴斯'
        },
        {
            'id': 33,
            'name': '女驯兽师 1'
        },
        {
            'id': 34,
            'name': '女驯兽师 2'
        },
        {
            'id': 35,
            'name': '女驯兽师 3'
        },
        {
            'id': 36,
            'name': '女驯兽师 4'
        },
        {
            'id': 37,
            'name': '女驯兽师 5'
        },
        {
            'id': 38,
            'name': '女驯兽师 6'
        },
        {
            'id': 39,
            'name': '女驯兽师 7'
        },
        {
            'id': 40,
            'name': '女驯兽师 8'
        },
        {
            'id': 41,
            'name': '女驯兽师 9'
        },
        {
            'id': 42,
            'name': '女驯兽师 10'
        },
        {
            'id': 43,
            'name': '男驯兽师 1'
        },
        {
            'id': 44,
            'name': '男驯兽师 2'
        },
        {
            'id': 45,
            'name': '男驯兽师 3'
        },
        {
            'id': 46,
            'name': '男驯兽师 4'
        },
        {
            'id': 47,
            'name': '男驯兽师 5'
        },
        {
            'id': 48,
            'name': '男驯兽师 6'
        },
        {
            'id': 49,
            'name': '男驯兽师 7'
        },
        {
            'id': 50,
            'name': '男驯兽师 8'
        },
        {
            'id': 51,
            'name': '男驯兽师 9'
        },
        {
            'id': 52,
            'name': '男驯兽师 10'
        },
        {
            'id': 53,
            'name': '女巫 (Sorceress)'
        },
        {
            'id': 54,
            'name': '女狂战士 1'
        },
        {
            'id': 55,
            'name': '女狂战士 2'
        },
        {
            'id': 56,
            'name': '女狂战士 3'
        },
        {
            'id': 57,
            'name': '女狂战士 4'
        },
        {
            'id': 58,
            'name': '女狂战士 5'
        },
        {
            'id': 59,
            'name': '女狂战士 6'
        },
        {
            'id': 60,
            'name': '女狂战士 7'
        },
        {
            'id': 61,
            'name': '女狂战士 8'
        },
        {
            'id': 62,
            'name': '女狂战士 9'
        },
        {
            'id': 63,
            'name': '女狂战士 10'
        },
        {
            'id': 64,
            'name': '男狂战士 1'
        },
        {
            'id': 65,
            'name': '男狂战士 2'
        },
        {
            'id': 66,
            'name': '男狂战士 3'
        },
        {
            'id': 67,
            'name': '男狂战士 4'
        },
        {
            'id': 68,
            'name': '男狂战士 5'
        },
        {
            'id': 69,
            'name': '男狂战士 6'
        },
        {
            'id': 70,
            'name': '男狂战士 7'
        },
        {
            'id': 71,
            'name': '男狂战士 8'
        },
        {
            'id': 72,
            'name': '男狂战士 9'
        },
        {
            'id': 73,
            'name': '男狂战士 10'
        },
        {
            'id': 74,
            'name': '小女孩 1（不死）'
        },
        {
            'id': 75,
            'name': '小女孩 1'
        },
        {
            'id': 76,
            'name': '布兰丁'
        },
        {
            'id': 77,
            'name': '巴因'
        },
        {
            'id': 78,
            'name': '卡诺普斯'
        },
        {
            'id': 80,
            'name': '女牧师 1'
        },
        {
            'id': 81,
            'name': '女牧师 2'
        },
        {
            'id': 82,
            'name': '女牧师 3'
        },
        {
            'id': 83,
            'name': '女牧师 4'
        },
        {
            'id': 84,
            'name': '女牧师 5'
        },
        {
            'id': 85,
            'name': '女牧师 6'
        },
        {
            'id': 86,
            'name': '女牧师 7'
        },
        {
            'id': 87,
            'name': '女牧师 8'
        },
        {
            'id': 88,
            'name': '女牧师 9'
        },
        {
            'id': 89,
            'name': '女牧师 10'
        },
        {
            'id': 90,
            'name': '男牧师 1'
        },
        {
            'id': 91,
            'name': '男牧师 2'
        },
        {
            'id': 92,
            'name': '男牧师 3'
        },
        {
            'id': 93,
            'name': '男牧师 4'
        },
        {
            'id': 94,
            'name': '男牧师 5'
        },
        {
            'id': 95,
            'name': '男牧师 6'
        },
        {
            'id': 96,
            'name': '男牧师 7'
        },
        {
            'id': 97,
            'name': '男牧师 8'
        },
        {
            'id': 98,
            'name': '男牧师 9'
        },
        {
            'id': 99,
            'name': '男牧师 10'
        },
        {
            'id': 100,
            'name': '石化鸡 1'
        },
        {
            'id': 101,
            'name': '石化鸡 2'
        },
        {
            'id': 102,
            'name': '石化鸡 3'
        },
        {
            'id': 103,
            'name': '石化鸡 4'
        },
        {
            'id': 104,
            'name': '石化鸡 5'
        },
        {
            'id': 105,
            'name': '石化鸡 6'
        },
        {
            'id': 106,
            'name': '石化鸡 7'
        },
        {
            'id': 107,
            'name': '克雷西达'
        },
        {
            'id': 108,
            'name': '独眼巨人 1'
        },
        {
            'id': 109,
            'name': '独眼巨人 2'
        },
        {
            'id': 110,
            'name': '独眼巨人 3'
        },
        {
            'id': 111,
            'name': '独眼巨人 4'
        },
        {
            'id': 112,
            'name': '独眼巨人 5'
        },
        {
            'id': 113,
            'name': '独眼巨人 6'
        },
        {
            'id': 114,
            'name': '迪沃尔德'
        },
        {
            'id': 117,
            'name': '德妮布'
        },
        {
            'id': 118,
            'name': '南瓜怪'
        },
        {
            'id': 119,
            'name': '德尼姆'
        },
        {
            'id': 120,
            'name': '德尼姆（激动）'
        },
        {
            'id': 121,
            'name': '德尼姆（阵亡）'
        },
        {
            'id': 122,
            'name': '德尼姆（国王）'
        },
        {
            'id': 123,
            'name': '德尼姆（领主）'
        },
        {
            'id': 124,
            'name': '女天使骑士 1'
        },
        {
            'id': 125,
            'name': '女天使骑士 2'
        },
        {
            'id': 126,
            'name': '女天使骑士 3'
        },
        {
            'id': 127,
            'name': '女天使骑士 4'
        },
        {
            'id': 128,
            'name': '女天使骑士 5'
        },
        {
            'id': 129,
            'name': '女天使骑士 6'
        },
        {
            'id': 130,
            'name': '女天使骑士 7'
        },
        {
            'id': 131,
            'name': '女天使骑士 8'
        },
        {
            'id': 132,
            'name': '女天使骑士 9'
        },
        {
            'id': 133,
            'name': '女天使骑士 10'
        },
        {
            'id': 134,
            'name': '男天使骑士 1'
        },
        {
            'id': 135,
            'name': '男天使骑士 2'
        },
        {
            'id': 136,
            'name': '男天使骑士 3'
        },
        {
            'id': 137,
            'name': '男天使骑士 4'
        },
        {
            'id': 138,
            'name': '男天使骑士 5'
        },
        {
            'id': 139,
            'name': '男天使骑士 6'
        },
        {
            'id': 140,
            'name': '男天使骑士 7'
        },
        {
            'id': 141,
            'name': '男天使骑士 8'
        },
        {
            'id': 142,
            'name': '男天使骑士 9'
        },
        {
            'id': 143,
            'name': '男天使骑士 10'
        },
        {
            'id': 144,
            'name': '圣殿骑士 1'
        },
        {
            'id': 145,
            'name': '圣殿骑士 2'
        },
        {
            'id': 146,
            'name': '圣殿骑士 3'
        },
        {
            'id': 147,
            'name': '圣殿骑士 4'
        },
        {
            'id': 148,
            'name': '圣殿骑士 5'
        },
        {
            'id': 149,
            'name': '圣殿骑士 6'
        },
        {
            'id': 150,
            'name': '圣殿骑士 7'
        },
        {
            'id': 151,
            'name': '圣殿骑士 8'
        },
        {
            'id': 152,
            'name': '多尔加鲁亚'
        },
        {
            'id': 154,
            'name': '食人魔'
        },
        {
            'id': 155,
            'name': '光龙 (Arc Dragon) 1'
        },
        {
            'id': 156,
            'name': '光龙 (Arc Dragon) 2'
        },
        {
            'id': 157,
            'name': '光龙 (Arc Dragon) 3'
        },
        {
            'id': 158,
            'name': '光龙 (Arc Dragon) 4'
        },
        {
            'id': 159,
            'name': '光龙 (Arc Dragon) 5'
        },
        {
            'id': 160,
            'name': '光龙 (Arc Dragon) 6'
        },
        {
            'id': 161,
            'name': '光龙 (Arc Dragon) 7'
        },
        {
            'id': 162,
            'name': '光龙 (Arc Dragon) 8'
        },
        {
            'id': 163,
            'name': '光龙 (Arc Dragon) 9'
        },
        {
            'id': 164,
            'name': '光龙 (Arc Dragon) 10'
        },
        {
            'id': 165,
            'name': '光龙 (Arc Dragon) 11'
        },
        {
            'id': 166,
            'name': '光龙 (Arc Dragon) 12'
        },
        {
            'id': 167,
            'name': '光龙 (Arc Dragon) 13'
        },
        {
            'id': 168,
            'name': '风/土/火/水龙 1'
        },
        {
            'id': 169,
            'name': '风/土/火/水龙 2'
        },
        {
            'id': 170,
            'name': '风/土/火/水龙 3'
        },
        {
            'id': 171,
            'name': '风/土/火/水龙 4'
        },
        {
            'id': 172,
            'name': '风/土/火/水龙 5'
        },
        {
            'id': 173,
            'name': '风/土/火/水龙 6'
        },
        {
            'id': 174,
            'name': '风/土/火/水龙 7'
        },
        {
            'id': 175,
            'name': '风/土/火/水龙 8'
        },
        {
            'id': 176,
            'name': '风/土/火/水龙 9'
        },
        {
            'id': 177,
            'name': '风/土/火/水龙 10'
        },
        {
            'id': 178,
            'name': '暗龙 (Dark Dragon) 1'
        },
        {
            'id': 179,
            'name': '暗龙 (Dark Dragon) 2'
        },
        {
            'id': 180,
            'name': '暗龙 (Dark Dragon) 3'
        },
        {
            'id': 181,
            'name': '暗龙 (Dark Dragon) 4'
        },
        {
            'id': 182,
            'name': '暗龙 (Dark Dragon) 5'
        },
        {
            'id': 183,
            'name': '暗龙 (Dark Dragon) 6'
        },
        {
            'id': 184,
            'name': '暗龙 (Dark Dragon) 7'
        },
        {
            'id': 185,
            'name': '暗龙 (Dark Dragon) 8'
        },
        {
            'id': 186,
            'name': '暗龙 (Dark Dragon) 9'
        },
        {
            'id': 187,
            'name': '暗龙 (Dark Dragon) 10'
        },
        {
            'id': 188,
            'name': '土龙 (Earth Dragon)'
        },
        {
            'id': 189,
            'name': '火龙 (Flame Dragon)'
        },
        {
            'id': 190,
            'name': '水龙 (Flood Dragon)'
        },
        {
            'id': 191,
            'name': '冰龙 (Frost Dragon)'
        },
        {
            'id': 192,
            'name': '风暴龙'
        },
        {
            'id': 193,
            'name': '女龙骑士 1'
        },
        {
            'id': 194,
            'name': '女龙骑士 2'
        },
        {
            'id': 195,
            'name': '女龙骑士 3'
        },
        {
            'id': 196,
            'name': '女龙骑士 4'
        },
        {
            'id': 197,
            'name': '女龙骑士 5'
        },
        {
            'id': 198,
            'name': '女龙骑士 6'
        },
        {
            'id': 199,
            'name': '女龙骑士 7'
        },
        {
            'id': 200,
            'name': '女龙骑士 8'
        },
        {
            'id': 201,
            'name': '女龙骑士 9'
        },
        {
            'id': 202,
            'name': '女龙骑士 10'
        },
        {
            'id': 203,
            'name': '男龙骑士 1'
        },
        {
            'id': 204,
            'name': '男龙骑士 2'
        },
        {
            'id': 205,
            'name': '男龙骑士 3'
        },
        {
            'id': 206,
            'name': '男龙骑士 4'
        },
        {
            'id': 207,
            'name': '男龙骑士 5'
        },
        {
            'id': 208,
            'name': '男龙骑士 6'
        },
        {
            'id': 209,
            'name': '男龙骑士 7'
        },
        {
            'id': 210,
            'name': '男龙骑士 8'
        },
        {
            'id': 211,
            'name': '男龙骑士 9'
        },
        {
            'id': 212,
            'name': '男龙骑士 10'
        },
        {
            'id': 213,
            'name': '妖精 1'
        },
        {
            'id': 214,
            'name': '妖精 2'
        },
        {
            'id': 215,
            'name': '妖精 3'
        },
        {
            'id': 216,
            'name': '妖精 4'
        },
        {
            'id': 217,
            'name': '妖精 5'
        },
        {
            'id': 218,
            'name': '妖精 6'
        },
        {
            'id': 219,
            'name': '妖精 7'
        },
        {
            'id': 220,
            'name': '妖精 8'
        },
        {
            'id': 221,
            'name': '妖精 9'
        },
        {
            'id': 222,
            'name': '妖精 10'
        },
        {
            'id': 223,
            'name': '老年魔女 1'
        },
        {
            'id': 224,
            'name': '福尔卡特'
        },
        {
            'id': 225,
            'name': '甘普'
        },
        {
            'id': 226,
            'name': '幽魂 1'
        },
        {
            'id': 227,
            'name': '幽魂 2'
        },
        {
            'id': 228,
            'name': '幽魂 3'
        },
        {
            'id': 229,
            'name': '幽魂 4'
        },
        {
            'id': 230,
            'name': '幽魂 5'
        },
        {
            'id': 231,
            'name': '幽魂 6'
        },
        {
            'id': 232,
            'name': '幽魂 7'
        },
        {
            'id': 233,
            'name': '幽魂 8'
        },
        {
            'id': 234,
            'name': '幽魂 9'
        },
        {
            'id': 235,
            'name': '幽魂 10'
        },
        {
            'id': 236,
            'name': '吉尔伯特'
        },
        {
            'id': 237,
            'name': '小女孩 2（亡故）'
        },
        {
            'id': 238,
            'name': '魔像 1'
        },
        {
            'id': 239,
            'name': '魔像 2'
        },
        {
            'id': 240,
            'name': '魔像 3'
        },
        {
            'id': 241,
            'name': '魔像 4'
        },
        {
            'id': 242,
            'name': '魔像 5'
        },
        {
            'id': 243,
            'name': '魔像 6'
        },
        {
            'id': 244,
            'name': '魔像 7'
        },
        {
            'id': 245,
            'name': '魔像 8'
        },
        {
            'id': 246,
            'name': '魔像 9'
        },
        {
            'id': 247,
            'name': '魔像 10'
        },
        {
            'id': 248,
            'name': '魔像 11'
        },
        {
            'id': 249,
            'name': '魔像 12'
        },
        {
            'id': 253,
            'name': '魔像 13'
        },
        {
            'id': 261,
            'name': '小恶魔 1'
        },
        {
            'id': 262,
            'name': '小恶魔 2'
        },
        {
            'id': 263,
            'name': '小恶魔 3'
        },
        {
            'id': 264,
            'name': '小恶魔 4'
        },
        {
            'id': 265,
            'name': '小恶魔 5'
        },
        {
            'id': 266,
            'name': '小恶魔 6'
        },
        {
            'id': 267,
            'name': '小恶魔 7'
        },
        {
            'id': 268,
            'name': '小恶魔 8'
        },
        {
            'id': 269,
            'name': '小恶魔 9'
        },
        {
            'id': 270,
            'name': '小恶魔 10'
        },
        {
            'id': 271,
            'name': '狮鹫 1'
        },
        {
            'id': 272,
            'name': '狮鹫 2'
        },
        {
            'id': 273,
            'name': '狮鹫 3'
        },
        {
            'id': 274,
            'name': '狮鹫 4'
        },
        {
            'id': 275,
            'name': '狮鹫 5'
        },
        {
            'id': 276,
            'name': '狮鹫 6'
        },
        {
            'id': 277,
            'name': '狮鹫 7'
        },
        {
            'id': 278,
            'name': '吉尔达斯'
        },
        {
            'id': 279,
            'name': '女火枪手 1'
        },
        {
            'id': 280,
            'name': '女火枪手 2'
        },
        {
            'id': 281,
            'name': '女火枪手 3'
        },
        {
            'id': 282,
            'name': '女火枪手 4'
        },
        {
            'id': 283,
            'name': '女火枪手 5'
        },
        {
            'id': 284,
            'name': '女火枪手 6'
        },
        {
            'id': 285,
            'name': '女火枪手 7'
        },
        {
            'id': 286,
            'name': '女火枪手 8'
        },
        {
            'id': 287,
            'name': '女火枪手 9'
        },
        {
            'id': 288,
            'name': '女火枪手 10'
        },
        {
            'id': 289,
            'name': '男火枪手 1'
        },
        {
            'id': 290,
            'name': '男火枪手 2'
        },
        {
            'id': 291,
            'name': '男火枪手 3'
        },
        {
            'id': 292,
            'name': '男火枪手 4'
        },
        {
            'id': 293,
            'name': '男火枪手 5'
        },
        {
            'id': 294,
            'name': '男火枪手 6'
        },
        {
            'id': 295,
            'name': '男火枪手 7'
        },
        {
            'id': 296,
            'name': '男火枪手 8'
        },
        {
            'id': 297,
            'name': '男火枪手 9'
        },
        {
            'id': 298,
            'name': '男火枪手 10'
        },
        {
            'id': 299,
            'name': '有翼人 1'
        },
        {
            'id': 300,
            'name': '有翼人 2'
        },
        {
            'id': 301,
            'name': '有翼人 3'
        },
        {
            'id': 302,
            'name': '有翼人 4'
        },
        {
            'id': 303,
            'name': '有翼人 5'
        },
        {
            'id': 304,
            'name': '有翼人 6'
        },
        {
            'id': 305,
            'name': '有翼人 7'
        },
        {
            'id': 306,
            'name': '有翼人 8'
        },
        {
            'id': 307,
            'name': '有翼人 9'
        },
        {
            'id': 308,
            'name': '有翼人 10'
        },
        {
            'id': 309,
            'name': '霍比林'
        },
        {
            'id': 310,
            'name': '青年霍比林'
        },
        {
            'id': 311,
            'name': '九头蛇 1'
        },
        {
            'id': 312,
            'name': '九头蛇 2'
        },
        {
            'id': 313,
            'name': '九头蛇 3'
        },
        {
            'id': 314,
            'name': '九头蛇 4'
        },
        {
            'id': 315,
            'name': '九头蛇 5'
        },
        {
            'id': 316,
            'name': '九头蛇 6'
        },
        {
            'id': 317,
            'name': '朱南'
        },
        {
            'id': 318,
            'name': '卡秋娅'
        },
        {
            'id': 319,
            'name': '黑化卡秋娅（哭泣）'
        },
        {
            'id': 320,
            'name': '黑化卡秋娅'
        },
        {
            'id': 321,
            'name': '卡秋娅（公主）'
        },
        {
            'id': 322,
            'name': '卡秋娅（女王）'
        },
        {
            'id': 323,
            'name': '卡秋娅公主（激动）'
        },
        {
            'id': 324,
            'name': '小女孩 2'
        },
        {
            'id': 325,
            'name': '女骑士 1'
        },
        {
            'id': 326,
            'name': '女骑士 2'
        },
        {
            'id': 327,
            'name': '女骑士 3'
        },
        {
            'id': 328,
            'name': '女骑士 4'
        },
        {
            'id': 329,
            'name': '女骑士 5'
        },
        {
            'id': 330,
            'name': '女骑士 6'
        },
        {
            'id': 331,
            'name': '女骑士 7'
        },
        {
            'id': 332,
            'name': '女骑士 8'
        },
        {
            'id': 333,
            'name': '女骑士 9'
        },
        {
            'id': 334,
            'name': '女骑士 10'
        },
        {
            'id': 335,
            'name': '男骑士 1'
        },
        {
            'id': 336,
            'name': '男骑士 2'
        },
        {
            'id': 337,
            'name': '男骑士 3'
        },
        {
            'id': 338,
            'name': '男骑士 4'
        },
        {
            'id': 339,
            'name': '男骑士 5'
        },
        {
            'id': 340,
            'name': '男骑士 6'
        },
        {
            'id': 341,
            'name': '男骑士 7'
        },
        {
            'id': 342,
            'name': '男骑士 8'
        },
        {
            'id': 343,
            'name': '男骑士 9'
        },
        {
            'id': 344,
            'name': '男骑士 10'
        },
        {
            'id': 345,
            'name': '拉米亚 1'
        },
        {
            'id': 346,
            'name': '拉米亚 2'
        },
        {
            'id': 347,
            'name': '拉米亚 3'
        },
        {
            'id': 348,
            'name': '拉米亚 4'
        },
        {
            'id': 349,
            'name': '拉米亚 5'
        },
        {
            'id': 350,
            'name': '拉米亚 6'
        },
        {
            'id': 351,
            'name': '拉米亚 7'
        },
        {
            'id': 352,
            'name': '拉米亚 8'
        },
        {
            'id': 353,
            'name': '拉米亚 9'
        },
        {
            'id': 354,
            'name': '拉米亚 10'
        },
        {
            'id': 355,
            'name': '兰斯洛特'
        },
        {
            'id': 356,
            'name': '兰斯洛特（受刑）'
        },
        {
            'id': 357,
            'name': '兰斯洛特（受伤）'
        },
        {
            'id': 358,
            'name': '兰斯洛特·塔塔罗斯'
        },
        {
            'id': 360,
            'name': '雷欧纳尔'
        },
        {
            'id': 361,
            'name': '女巫妖 1'
        },
        {
            'id': 362,
            'name': '女巫妖 2'
        },
        {
            'id': 363,
            'name': '女巫妖 3'
        },
        {
            'id': 364,
            'name': '女巫妖 4'
        },
        {
            'id': 365,
            'name': '女巫妖 5'
        },
        {
            'id': 366,
            'name': '女巫妖 6'
        },
        {
            'id': 367,
            'name': '女巫妖 7'
        },
        {
            'id': 368,
            'name': '女巫妖 8'
        },
        {
            'id': 369,
            'name': '女巫妖 9'
        },
        {
            'id': 370,
            'name': '女巫妖 10'
        },
        {
            'id': 371,
            'name': '男巫妖 1'
        },
        {
            'id': 372,
            'name': '男巫妖 2'
        },
        {
            'id': 373,
            'name': '男巫妖 3'
        },
        {
            'id': 374,
            'name': '男巫妖 4'
        },
        {
            'id': 375,
            'name': '男巫妖 5'
        },
        {
            'id': 376,
            'name': '男巫妖 6'
        },
        {
            'id': 377,
            'name': '男巫妖 7'
        },
        {
            'id': 378,
            'name': '男巫妖 8'
        },
        {
            'id': 379,
            'name': '男巫妖 9'
        },
        {
            'id': 380,
            'name': '男巫妖 10'
        },
        {
            'id': 381,
            'name': '林德尔'
        },
        {
            'id': 382,
            'name': '蜥蜴人 1'
        },
        {
            'id': 383,
            'name': '蜥蜴人 2'
        },
        {
            'id': 384,
            'name': '蜥蜴人 3'
        },
        {
            'id': 385,
            'name': '蜥蜴人 4'
        },
        {
            'id': 386,
            'name': '蜥蜴人 5'
        },
        {
            'id': 387,
            'name': '蜥蜴人 6'
        },
        {
            'id': 388,
            'name': '蜥蜴人 7'
        },
        {
            'id': 389,
            'name': '蜥蜴人 8'
        },
        {
            'id': 390,
            'name': '蜥蜴人 9'
        },
        {
            'id': 391,
            'name': '蜥蜴人 10'
        },
        {
            'id': 392,
            'name': '拉克姆'
        },
        {
            'id': 395,
            'name': '玛娜芙萝拉'
        },
        {
            'id': 396,
            'name': '马尔提姆'
        },
        {
            'id': 397,
            'name': '米尔丁'
        },
        {
            'id': 398,
            'name': '莫鲁巴'
        },
        {
            'id': 399,
            'name': '女死灵法师 1'
        },
        {
            'id': 400,
            'name': '女死灵法师 2'
        },
        {
            'id': 401,
            'name': '女死灵法师 3'
        },
        {
            'id': 402,
            'name': '女死灵法师 4'
        },
        {
            'id': 403,
            'name': '女死灵法师 5'
        },
        {
            'id': 404,
            'name': '女死灵法师 6'
        },
        {
            'id': 405,
            'name': '女死灵法师 7'
        },
        {
            'id': 406,
            'name': '女死灵法师 8'
        },
        {
            'id': 407,
            'name': '女死灵法师 9'
        },
        {
            'id': 408,
            'name': '女死灵法师 10'
        },
        {
            'id': 409,
            'name': '男死灵法师 1'
        },
        {
            'id': 410,
            'name': '男死灵法师 2'
        },
        {
            'id': 411,
            'name': '男死灵法师 3'
        },
        {
            'id': 412,
            'name': '男死灵法师 4'
        },
        {
            'id': 413,
            'name': '男死灵法师 5'
        },
        {
            'id': 414,
            'name': '男死灵法师 6'
        },
        {
            'id': 415,
            'name': '男死灵法师 7'
        },
        {
            'id': 416,
            'name': '男死灵法师 8'
        },
        {
            'id': 417,
            'name': '男死灵法师 9'
        },
        {
            'id': 418,
            'name': '男死灵法师 10'
        },
        {
            'id': 419,
            'name': '女忍 1'
        },
        {
            'id': 420,
            'name': '女忍 2'
        },
        {
            'id': 421,
            'name': '女忍 3'
        },
        {
            'id': 422,
            'name': '女忍 4'
        },
        {
            'id': 423,
            'name': '女忍 5'
        },
        {
            'id': 424,
            'name': '女忍 6'
        },
        {
            'id': 425,
            'name': '女忍 7'
        },
        {
            'id': 426,
            'name': '女忍 8'
        },
        {
            'id': 427,
            'name': '女忍 9'
        },
        {
            'id': 428,
            'name': '女忍 10'
        },
        {
            'id': 429,
            'name': '忍者 1'
        },
        {
            'id': 430,
            'name': '忍者 2'
        },
        {
            'id': 431,
            'name': '忍者 3'
        },
        {
            'id': 432,
            'name': '忍者 4'
        },
        {
            'id': 433,
            'name': '忍者 5'
        },
        {
            'id': 434,
            'name': '忍者 6'
        },
        {
            'id': 435,
            'name': '忍者 7'
        },
        {
            'id': 436,
            'name': '忍者 8'
        },
        {
            'id': 437,
            'name': '忍者 9'
        },
        {
            'id': 438,
            'name': '忍者 10'
        },
        {
            'id': 439,
            'name': '尤莉亚'
        },
        {
            'id': 440,
            'name': '尼巴斯'
        },
        {
            'id': 441,
            'name': '尼巴斯（巫妖）'
        },
        {
            'id': 442,
            'name': '章鱼 1'
        },
        {
            'id': 443,
            'name': '章鱼 2'
        },
        {
            'id': 444,
            'name': '章鱼 3'
        },
        {
            'id': 445,
            'name': '章鱼 4'
        },
        {
            'id': 446,
            'name': '章鱼 5'
        },
        {
            'id': 447,
            'name': '章鱼 6'
        },
        {
            'id': 448,
            'name': '章鱼 7'
        },
        {
            'id': 449,
            'name': '章鱼 8'
        },
        {
            'id': 450,
            'name': '章鱼 9'
        },
        {
            'id': 451,
            'name': '章鱼 10'
        },
        {
            'id': 452,
            'name': '奥莉维亚'
        },
        {
            'id': 453,
            'name': '兽人 1'
        },
        {
            'id': 454,
            'name': '兽人 2'
        },
        {
            'id': 455,
            'name': '兽人 3'
        },
        {
            'id': 456,
            'name': '兽人 4'
        },
        {
            'id': 457,
            'name': '兽人 5'
        },
        {
            'id': 458,
            'name': '兽人 6'
        },
        {
            'id': 459,
            'name': '兽人 7'
        },
        {
            'id': 460,
            'name': '兽人 8'
        },
        {
            'id': 461,
            'name': '兽人 9'
        },
        {
            'id': 462,
            'name': '兽人 10'
        },
        {
            'id': 463,
            'name': '欧莉亚丝'
        },
        {
            'id': 465,
            'name': '奥克希奥努'
        },
        {
            'id': 466,
            'name': '奥兹'
        },
        {
            'id': 467,
            'name': '奥兹玛'
        },
        {
            'id': 468,
            'name': '奥兹玛（严肃）'
        },
        {
            'id': 469,
            'name': '普兰西'
        },
        {
            'id': 470,
            'name': '普兰西（弥留）'
        },
        {
            'id': 471,
            'name': '多纳尔托'
        },
        {
            'id': 472,
            'name': '南瓜头 1'
        },
        {
            'id': 473,
            'name': '南瓜头 2'
        },
        {
            'id': 474,
            'name': '南瓜头 3'
        },
        {
            'id': 475,
            'name': '南瓜头 4'
        },
        {
            'id': 476,
            'name': '南瓜头 5'
        },
        {
            'id': 477,
            'name': '南瓜头 6'
        },
        {
            'id': 478,
            'name': '南瓜头 7'
        },
        {
            'id': 479,
            'name': '南瓜头 8'
        },
        {
            'id': 480,
            'name': '南瓜头 9'
        },
        {
            'id': 481,
            'name': '南瓜头 10'
        },
        {
            'id': 482,
            'name': '南瓜头 11'
        },
        {
            'id': 483,
            'name': '鲁德鲁姆'
        },
        {
            'id': 484,
            'name': '拉维妮丝'
        },
        {
            'id': 486,
            'name': '罗德里克'
        },
        {
            'id': 487,
            'name': '蓄须男子'
        },
        {
            'id': 488,
            'name': '隆威公爵'
        },
        {
            'id': 489,
            'name': '女盗贼 1'
        },
        {
            'id': 490,
            'name': '女盗贼 2'
        },
        {
            'id': 491,
            'name': '女盗贼 3'
        },
        {
            'id': 492,
            'name': '女盗贼 4'
        },
        {
            'id': 493,
            'name': '女盗贼 5'
        },
        {
            'id': 494,
            'name': '女盗贼 6'
        },
        {
            'id': 495,
            'name': '女盗贼 7'
        },
        {
            'id': 496,
            'name': '女盗贼 8'
        },
        {
            'id': 497,
            'name': '女盗贼 9'
        },
        {
            'id': 498,
            'name': '女盗贼 10'
        },
        {
            'id': 499,
            'name': '男盗贼 1'
        },
        {
            'id': 500,
            'name': '男盗贼 2'
        },
        {
            'id': 501,
            'name': '男盗贼 3'
        },
        {
            'id': 502,
            'name': '男盗贼 4'
        },
        {
            'id': 503,
            'name': '男盗贼 5'
        },
        {
            'id': 504,
            'name': '男盗贼 6'
        },
        {
            'id': 505,
            'name': '男盗贼 7'
        },
        {
            'id': 506,
            'name': '男盗贼 8'
        },
        {
            'id': 507,
            'name': '男盗贼 9'
        },
        {
            'id': 508,
            'name': '男盗贼 10'
        },
        {
            'id': 509,
            'name': '赛莉娅'
        },
        {
            'id': 510,
            'name': '雪莉'
        },
        {
            'id': 511,
            'name': '雪莉（受伤）'
        },
        {
            'id': 512,
            'name': '村民'
        },
        {
            'id': 513,
            'name': '西斯缇娜'
        },
        {
            'id': 514,
            'name': '骷髅 1'
        },
        {
            'id': 515,
            'name': '骷髅 2'
        },
        {
            'id': 516,
            'name': '骷髅 3'
        },
        {
            'id': 517,
            'name': '骷髅 4'
        },
        {
            'id': 518,
            'name': '骷髅 5'
        },
        {
            'id': 519,
            'name': '骷髅 6'
        },
        {
            'id': 520,
            'name': '骷髅 7'
        },
        {
            'id': 521,
            'name': '骷髅 8'
        },
        {
            'id': 522,
            'name': '骷髅 9'
        },
        {
            'id': 523,
            'name': '骷髅 10'
        },
        {
            'id': 524,
            'name': '魔女 1'
        },
        {
            'id': 525,
            'name': '魔女 2'
        },
        {
            'id': 526,
            'name': '魔女 3'
        },
        {
            'id': 527,
            'name': '魔女 4'
        },
        {
            'id': 528,
            'name': '魔女 5'
        },
        {
            'id': 529,
            'name': '魔女 6'
        },
        {
            'id': 530,
            'name': '魔女 7'
        },
        {
            'id': 531,
            'name': '魔女 8'
        },
        {
            'id': 532,
            'name': '魔女 9'
        },
        {
            'id': 533,
            'name': '魔女 10'
        },
        {
            'id': 534,
            'name': '术士 1'
        },
        {
            'id': 535,
            'name': '术士 2'
        },
        {
            'id': 536,
            'name': '术士 3'
        },
        {
            'id': 537,
            'name': '术士 4'
        },
        {
            'id': 538,
            'name': '术士 5'
        },
        {
            'id': 539,
            'name': '术士 6'
        },
        {
            'id': 540,
            'name': '术士 7'
        },
        {
            'id': 541,
            'name': '术士 8'
        },
        {
            'id': 542,
            'name': '术士 9'
        },
        {
            'id': 543,
            'name': '术士 10'
        },
        {
            'id': 544,
            'name': '老年男巫 1'
        },
        {
            'id': 545,
            'name': '老年男巫 2'
        },
        {
            'id': 546,
            'name': '老年男巫 3'
        },
        {
            'id': 547,
            'name': '老年男巫 4'
        },
        {
            'id': 548,
            'name': '老年男巫 5'
        },
        {
            'id': 549,
            'name': '老年男巫 6'
        },
        {
            'id': 550,
            'name': '老年男巫 7'
        },
        {
            'id': 551,
            'name': '老年男巫 8'
        },
        {
            'id': 552,
            'name': '老年男巫 9'
        },
        {
            'id': 553,
            'name': '老年男巫 10'
        },
        {
            'id': 554,
            'name': '老年女巫 1'
        },
        {
            'id': 555,
            'name': '老年女巫 2'
        },
        {
            'id': 556,
            'name': '老年女巫 3'
        },
        {
            'id': 557,
            'name': '老年女巫 4'
        },
        {
            'id': 558,
            'name': '老年女巫 5'
        },
        {
            'id': 559,
            'name': '老年女巫 6'
        },
        {
            'id': 560,
            'name': '老年女巫 7'
        },
        {
            'id': 561,
            'name': '老年女巫 8'
        },
        {
            'id': 562,
            'name': '老年女巫 9'
        },
        {
            'id': 563,
            'name': '老年女巫 10'
        },
        {
            'id': 564,
            'name': '女剑豪 1'
        },
        {
            'id': 565,
            'name': '女剑豪 2'
        },
        {
            'id': 566,
            'name': '女剑豪 3'
        },
        {
            'id': 567,
            'name': '女剑豪 4'
        },
        {
            'id': 568,
            'name': '女剑豪 5'
        },
        {
            'id': 569,
            'name': '女剑豪 6'
        },
        {
            'id': 570,
            'name': '女剑豪 7'
        },
        {
            'id': 571,
            'name': '女剑豪 8'
        },
        {
            'id': 572,
            'name': '女剑豪 9'
        },
        {
            'id': 573,
            'name': '女剑豪 10'
        },
        {
            'id': 574,
            'name': '男剑豪 1'
        },
        {
            'id': 575,
            'name': '男剑豪 2'
        },
        {
            'id': 576,
            'name': '男剑豪 3'
        },
        {
            'id': 577,
            'name': '男剑豪 4'
        },
        {
            'id': 578,
            'name': '男剑豪 5'
        },
        {
            'id': 579,
            'name': '男剑豪 6'
        },
        {
            'id': 580,
            'name': '男剑豪 7'
        },
        {
            'id': 581,
            'name': '男剑豪 8'
        },
        {
            'id': 582,
            'name': '男剑豪 9'
        },
        {
            'id': 583,
            'name': '男剑豪 10'
        },
        {
            'id': 584,
            'name': '女恐怖骑士 1'
        },
        {
            'id': 585,
            'name': '女恐怖骑士 2'
        },
        {
            'id': 586,
            'name': '女恐怖骑士 3'
        },
        {
            'id': 587,
            'name': '女恐怖骑士 4'
        },
        {
            'id': 588,
            'name': '女恐怖骑士 5'
        },
        {
            'id': 589,
            'name': '女恐怖骑士 6'
        },
        {
            'id': 590,
            'name': '女恐怖骑士 7'
        },
        {
            'id': 591,
            'name': '女恐怖骑士 8'
        },
        {
            'id': 592,
            'name': '女恐怖骑士 9'
        },
        {
            'id': 593,
            'name': '女恐怖骑士 10'
        },
        {
            'id': 594,
            'name': '男恐怖骑士 1'
        },
        {
            'id': 595,
            'name': '男恐怖骑士 2'
        },
        {
            'id': 596,
            'name': '男恐怖骑士 3'
        },
        {
            'id': 597,
            'name': '男恐怖骑士 4'
        },
        {
            'id': 598,
            'name': '男恐怖骑士 5'
        },
        {
            'id': 599,
            'name': '男恐怖骑士 6'
        },
        {
            'id': 600,
            'name': '男恐怖骑士 7'
        },
        {
            'id': 601,
            'name': '男恐怖骑士 8'
        },
        {
            'id': 602,
            'name': '男恐怖骑士 9'
        },
        {
            'id': 603,
            'name': '男恐怖骑士 10'
        },
        {
            'id': 604,
            'name': '黄金恐怖骑士'
        },
        {
            'id': 605,
            'name': '特里斯坦国王'
        },
        {
            'id': 606,
            'name': '女武神 1'
        },
        {
            'id': 607,
            'name': '女武神 2'
        },
        {
            'id': 608,
            'name': '女武神 3'
        },
        {
            'id': 609,
            'name': '女武神 4'
        },
        {
            'id': 610,
            'name': '女武神 5'
        },
        {
            'id': 611,
            'name': '女武神 6'
        },
        {
            'id': 612,
            'name': '女武神 7'
        },
        {
            'id': 613,
            'name': '女武神 8'
        },
        {
            'id': 614,
            'name': '女武神 9'
        },
        {
            'id': 615,
            'name': '女武神 10'
        },
        {
            'id': 616,
            'name': '魔剑士 1'
        },
        {
            'id': 617,
            'name': '魔剑士 2'
        },
        {
            'id': 618,
            'name': '魔剑士 3'
        },
        {
            'id': 619,
            'name': '魔剑士 4'
        },
        {
            'id': 620,
            'name': '魔剑士 5'
        },
        {
            'id': 621,
            'name': '魔剑士 6'
        },
        {
            'id': 622,
            'name': '魔剑士 7'
        },
        {
            'id': 623,
            'name': '魔剑士 8'
        },
        {
            'id': 624,
            'name': '魔剑士 9'
        },
        {
            'id': 625,
            'name': '魔剑士 10'
        },
        {
            'id': 626,
            'name': '老年魔女 2'
        },
        {
            'id': 627,
            'name': '维尔诺塔王后'
        },
        {
            'id': 628,
            'name': '瓦伊斯'
        },
        {
            'id': 629,
            'name': '瓦伊斯（激动）'
        },
        {
            'id': 630,
            'name': '蓄须元老'
        },
        {
            'id': 631,
            'name': '瓦伊斯（受伤）'
        },
        {
            'id': 632,
            'name': '瓦伊斯（秩序）'
        },
        {
            'id': 633,
            'name': '瓦伊斯（混沌）'
        },
        {
            'id': 634,
            'name': '瓦伊斯（混沌冷笑）'
        },
        {
            'id': 635,
            'name': '元老'
        },
        {
            'id': 636,
            'name': '沃拉克'
        },
        {
            'id': 637,
            'name': '沃伦'
        },
        {
            'id': 638,
            'name': '女战士 1'
        },
        {
            'id': 639,
            'name': '女战士 2'
        },
        {
            'id': 640,
            'name': '女战士 3'
        },
        {
            'id': 641,
            'name': '女战士 4'
        },
        {
            'id': 642,
            'name': '女战士 5'
        },
        {
            'id': 643,
            'name': '女战士 6'
        },
        {
            'id': 644,
            'name': '女战士 7'
        },
        {
            'id': 645,
            'name': '女战士 8'
        },
        {
            'id': 646,
            'name': '女战士 9'
        },
        {
            'id': 647,
            'name': '女战士 10'
        },
        {
            'id': 648,
            'name': '男战士 1'
        },
        {
            'id': 649,
            'name': '男战士 2'
        },
        {
            'id': 650,
            'name': '男战士 3'
        },
        {
            'id': 651,
            'name': '男战士 4'
        },
        {
            'id': 652,
            'name': '男战士 5'
        },
        {
            'id': 653,
            'name': '男战士 6'
        },
        {
            'id': 654,
            'name': '男战士 7'
        },
        {
            'id': 655,
            'name': '男战士 8'
        },
        {
            'id': 656,
            'name': '男战士 9'
        },
        {
            'id': 657,
            'name': '男战士 10'
        },
        {
            'id': 658,
            'name': '女巫 (Enchantress) 1'
        },
        {
            'id': 659,
            'name': '女巫 (Enchantress) 2'
        },
        {
            'id': 660,
            'name': '女巫 (Enchantress) 3'
        },
        {
            'id': 661,
            'name': '女巫 (Enchantress) 4'
        },
        {
            'id': 662,
            'name': '女巫 (Enchantress) 5'
        },
        {
            'id': 663,
            'name': '女巫 (Enchantress) 6'
        },
        {
            'id': 664,
            'name': '女巫 (Enchantress) 7'
        },
        {
            'id': 665,
            'name': '女巫 (Enchantress) 8'
        },
        {
            'id': 666,
            'name': '女巫 (Enchantress) 9'
        },
        {
            'id': 667,
            'name': '女巫 (Enchantress) 10'
        },
        {
            'id': 668,
            'name': '男巫 1'
        },
        {
            'id': 669,
            'name': '男巫 2'
        },
        {
            'id': 670,
            'name': '男巫 3'
        },
        {
            'id': 671,
            'name': '男巫 4'
        },
        {
            'id': 672,
            'name': '男巫 5'
        },
        {
            'id': 673,
            'name': '男巫 6'
        },
        {
            'id': 674,
            'name': '男巫 7'
        },
        {
            'id': 675,
            'name': '男巫 8'
        },
        {
            'id': 676,
            'name': '男巫 9'
        },
        {
            'id': 677,
            'name': '男巫 10'
        },
        {
            'id': 678,
            'name': '扎潘'
        },
        {
            'id': 679,
            'name': '瓦伊斯（僵尸）'
        },
        {
            'id': 680,
            'name': '僵尸骑士'
        },
        {
            'id': 681,
            'name': '僵尸死灵法师'
        },
        {
            'id': 682,
            'name': '吉尔达斯（僵尸）'
        },
        {
            'id': 683,
            'name': '雷欧纳尔（僵尸）'
        },
        {
            'id': 684,
            'name': '深肤色有翼人'
        }
    ];

    const classChangeSets = [
        {
            'id': 0,
            'name': '不可转职'
        },
        {
            'id': 1,
            'name': '人类'
        },
        {
            'id': 2,
            'name': '有翼人'
        },
        {
            'id': 3,
            'name': '蜥蜴人'
        },
        {
            'id': 4,
            'name': '拉米亚'
        },
        {
            'id': 5,
            'name': '兽人'
        },
        {
            'id': 6,
            'name': '骷髅'
        },
        {
            'id': 7,
            'name': '幽灵'
        },
        {
            'id': 8,
            'name': '妖精'
        },
        {
            'id': 9,
            'name': '小恶魔'
        },
        {
            'id': 10,
            'name': '南瓜头'
        },
        {
            'id': 11,
            'name': '龙族'
        },
        {
            'id': 12,
            'name': '奥克希奥努'
        },
        {
            'id': 13,
            'name': '欧莉亚丝'
        },
        {
            'id': 14,
            'name': '特殊人类'
        },
        {
            'id': 15,
            'name': '克雷西达'
        },
        {
            'id': 16,
            'name': '德尼姆'
        },
        {
            'id': 17,
            'name': '瓦伊斯'
        },
        {
            'id': 18,
            'name': '卡秋娅'
        },
        {
            'id': 19,
            'name': '兰斯洛特'
        },
        {
            'id': 20,
            'name': '沃伦'
        },
        {
            'id': 21,
            'name': '卡诺普斯'
        },
        {
            'id': 22,
            'name': '米尔丁'
        },
        {
            'id': 23,
            'name': '吉尔达斯'
        },
        {
            'id': 24,
            'name': '赛莉娅'
        },
        {
            'id': 25,
            'name': '雪莉'
        },
        {
            'id': 26,
            'name': '西斯缇娜'
        },
        {
            'id': 27,
            'name': '奥莉维亚'
        },
        {
            'id': 28,
            'name': '德妮布'
        },
        {
            'id': 29,
            'name': '尤莉亚'
        },
        {
            'id': 30,
            'name': '奥兹玛'
        },
        {
            'id': 31,
            'name': '雷欧纳尔'
        },
        {
            'id': 32,
            'name': '拉维妮丝'
        },
        {
            'id': 33,
            'name': '阿泽尔斯坦'
        },
        {
            'id': 34,
            'name': '塔穆兹'
        },
        {
            'id': 35,
            'name': '霍比林'
        },
        {
            'id': 38,
            'name': '林德尔'
        },
        {
            'id': 37,
            'name': '甘普'
        },
        {
            'id': 39,
            'name': '查莫斯'
        },
        {
            'id': 40,
            'name': '艾尔里格'
        },
        {
            'id': 41,
            'name': '鲁德鲁姆'
        },
        {
            'id': 42,
            'name': '迪沃尔德'
        },
        {
            'id': 43,
            'name': '阿洛塞尔'
        },
        {
            'id': 44,
            'name': '沃尔特尔'
        },
        {
            'id': 45,
            'name': '莎拉'
        },
        {
            'id': 46,
            'name': '巴因'
        },
        {
            'id': 47,
            'name': '菲丝塔'
        }
    ];

    const availableClasses = [
        {
            'id': 1,
            'name': '战士/女战士'
        },
        {
            'id': 2,
            'name': '弓箭手'
        },
        {
            'id': 3,
            'name': '男巫/女巫'
        },
        {
            'id': 4,
            'name': '牧师/僧侣'
        },
        {
            'id': 5,
            'name': '魔剑士/女武神'
        },
        {
            'id': 6,
            'name': '骑士'
        },
        {
            'id': 7,
            'name': '恐怖骑士'
        },
        {
            'id': 8,
            'name': '狂战士/女狂战'
        },
        {
            'id': 9,
            'name': '剑豪/女剑豪'
        },
        {
            'id': 10,
            'name': '龙骑士'
        },
        {
            'id': 11,
            'name': '忍者/女忍'
        },
        {
            'id': 12,
            'name': '盗贼'
        },
        {
            'id': 13,
            'name': '火枪手'
        },
        {
            'id': 14,
            'name': '驯兽师/驯龙师'
        },
        {
            'id': 15,
            'name': '术士/魔女'
        },
        {
            'id': 16,
            'name': '死灵法师'
        },
        {
            'id': 17,
            'name': '巫妖'
        },
        {
            'id': 18,
            'name': '天使骑士'
        },
        {
            'id': 19,
            'name': '重装步兵'
        },
        {
            'id': 20,
            'name': '巨兽战士/蒂塔妮亚'
        },
        {
            'id': 21,
            'name': '族长/女族长'
        },
        {
            'id': 22,
            'name': '使魔'
        },
        {
            'id': 37,
            'name': '诡术师'
        },
        {
            'id': 38,
            'name': '守望者'
        },
        {
            'id': 27,
            'name': '风龙 (Welkin)'
        },
        {
            'id': 28,
            'name': '土龙 (Nidhogg)'
        },
        {
            'id': 29,
            'name': '雷龙 (Raijin)'
        },
        {
            'id': 30,
            'name': '水龙 (Ouroboros)'
        },
        {
            'id': 31,
            'name': '火龙 (Flarebrass)'
        },
        {
            'id': 32,
            'name': '冰龙 (Amaroq)'
        },
        {
            'id': 33,
            'name': '光龙 (Bahamut)'
        },
        {
            'id': 34,
            'name': '暗龙 (Tiamat)'
        },
        {
            'id': 35,
            'name': '九头蛇'
        },
        {
            'id': 36,
            'name': '魔像'
        },
        {
            'id': 40,
            'name': '狮鹫'
        },
        {
            'id': 41,
            'name': '石化鸡'
        },
        {
            'id': 42,
            'name': '章鱼'
        },
        {
            'id': 43,
            'name': '独眼巨人'
        },
        {
            'id': 51,
            'name': '领主/女领主'
        },
        {
            'id': 52,
            'name': '游侠'
        },
        {
            'id': 53,
            'name': '司祭/神谕者'
        },
        {
            'id': 54,
            'name': '异端者'
        },
        {
            'id': 55,
            'name': '王子/公主'
        },
        {
            'id': 56,
            'name': '圣骑士/芙蕾雅'
        },
        {
            'id': 57,
            'name': '占星师/先知'
        },
        {
            'id': 58,
            'name': '风神战士'
        },
        {
            'id': 59,
            'name': '白骑士'
        },
        {
            'id': 60,
            'name': '萨满'
        },
        {
            'id': 61,
            'name': '贤者/女巫师'
        },
        {
            'id': 62,
            'name': '吟游诗人/歌姬'
        },
        {
            'id': 63,
            'name': '海盗'
        },
        {
            'id': 70,
            'name': '骑士团长（奥兹玛）'
        },
        {
            'id': 39,
            'name': '龙裔'
        },
        {
            'id': 65,
            'name': '圣拳'
        },
        {
            'id': 66,
            'name': '风水师'
        },
        {
            'id': 67,
            'name': '剑圣'
        },
        {
            'id': 68,
            'name': '附魔师'
        },
        {
            'id': 74,
            'name': '突击兵'
        },
        {
            'id': 69,
            'name': '猎头者'
        },
        {
            'id': 75,
            'name': '死亡骑士'
        },
        {
            'id': 73,
            'name': '先驱/复仇女神'
        },
        {
            'id': 71,
            'name': '骑士团长（NPC）'
        },
        {
            'id': 72,
            'name': '死亡圣殿骑士'
        }
    ];

    const characterSymbols = [
        {
            'id': 1,
            'char': '␂'
        },
        {
            'id': 32,
            'char': ' '
        },
        {
            'id': 33,
            'char': '!'
        },
        {
            'id': 34,
            'char': '"'
        },
        {
            'id': 35,
            'char': '#'
        },
        {
            'id': 36,
            'char': '$'
        },
        {
            'id': 37,
            'char': '%'
        },
        {
            'id': 38,
            'char': '&'
        },
        {
            "id": 39,
            "char": '\''
        },
        {
            'id': 40,
            'char': '('
        },
        {
            'id': 41,
            'char': ')'
        },
        {
            'id': 42,
            'char': '*'
        },
        {
            'id': 43,
            'char': '+'
        },
        {
            'id': 44,
            'char': ','
        },
        {
            'id': 45,
            'char': '-'
        },
        {
            'id': 46,
            'char': '.'
        },
        {
            'id': 47,
            'char': '/'
        },
        {
            'id': 48,
            'char': '0'
        },
        {
            'id': 49,
            'char': '1'
        },
        {
            'id': 50,
            'char': '2'
        },
        {
            'id': 51,
            'char': '3'
        },
        {
            'id': 52,
            'char': '4'
        },
        {
            'id': 53,
            'char': '5'
        },
        {
            'id': 54,
            'char': '6'
        },
        {
            'id': 55,
            'char': '7'
        },
        {
            'id': 56,
            'char': '8'
        },
        {
            'id': 57,
            'char': '9'
        },
        {
            'id': 58,
            'char': ':'
        },
        {
            'id': 59,
            'char': ';'
        },
        {
            'id': 60,
            'char': '<'
        },
        {
            'id': 61,
            'char': '='
        },
        {
            'id': 62,
            'char': '>'
        },
        {
            'id': 63,
            'char': '?'
        },
        {
            'id': 64,
            'char': '@'
        },
        {
            'id': 65,
            'char': 'A'
        },
        {
            'id': 66,
            'char': 'B'
        },
        {
            'id': 67,
            'char': 'C'
        },
        {
            'id': 68,
            'char': 'D'
        },
        {
            'id': 69,
            'char': 'E'
        },
        {
            'id': 70,
            'char': 'F'
        },
        {
            'id': 71,
            'char': 'G'
        },
        {
            'id': 72,
            'char': 'H'
        },
        {
            'id': 73,
            'char': 'I'
        },
        {
            'id': 74,
            'char': 'J'
        },
        {
            'id': 75,
            'char': 'K'
        },
        {
            'id': 76,
            'char': 'L'
        },
        {
            'id': 77,
            'char': 'M'
        },
        {
            'id': 78,
            'char': 'N'
        },
        {
            'id': 79,
            'char': 'O'
        },
        {
            'id': 80,
            'char': 'P'
        },
        {
            'id': 81,
            'char': 'Q'
        },
        {
            'id': 82,
            'char': 'R'
        },
        {
            'id': 83,
            'char': 'S'
        },
        {
            'id': 84,
            'char': 'T'
        },
        {
            'id': 85,
            'char': 'U'
        },
        {
            'id': 86,
            'char': 'V'
        },
        {
            'id': 87,
            'char': 'W'
        },
        {
            'id': 88,
            'char': 'X'
        },
        {
            'id': 89,
            'char': 'Y'
        },
        {
            'id': 90,
            'char': 'Z'
        },
        {
            'id': 91,
            'char': '['
        },
        {
            'id': 92,
            'char': '\\'
        },
        {
            'id': 93,
            'char': ']'
        },
        {
            'id': 94,
            'char': '^'
        },
        {
            'id': 95,
            'char': '_'
        },
        {
            'id': 96,
            'char': '`'
        },
        {
            'id': 97,
            'char': 'a'
        },
        {
            'id': 98,
            'char': 'b'
        },
        {
            'id': 99,
            'char': 'c'
        },
        {
            'id': 100,
            'char': 'd'
        },
        {
            'id': 101,
            'char': 'e'
        },
        {
            'id': 102,
            'char': 'f'
        },
        {
            'id': 103,
            'char': 'g'
        },
        {
            'id': 104,
            'char': 'h'
        },
        {
            'id': 105,
            'char': 'i'
        },
        {
            'id': 106,
            'char': 'j'
        },
        {
            'id': 107,
            'char': 'k'
        },
        {
            'id': 108,
            'char': 'l'
        },
        {
            'id': 109,
            'char': 'm'
        },
        {
            'id': 110,
            'char': 'n'
        },
        {
            'id': 111,
            'char': 'o'
        },
        {
            'id': 112,
            'char': 'p'
        },
        {
            'id': 113,
            'char': 'q'
        },
        {
            'id': 114,
            'char': 'r'
        },
        {
            'id': 115,
            'char': 's'
        },
        {
            'id': 116,
            'char': 't'
        },
        {
            'id': 117,
            'char': 'u'
        },
        {
            'id': 118,
            'char': 'v'
        },
        {
            'id': 119,
            'char': 'w'
        },
        {
            'id': 120,
            'char': 'x'
        },
        {
            'id': 121,
            'char': 'y'
        },
        {
            'id': 122,
            'char': 'z'
        },
        {
            'id': 123,
            'char': '{'
        },
        {
            'id': 124,
            'char': '|'
        },
        {
            'id': 125,
            'char': '}'
        },
        {
            'id': 126,
            'char': '~'
        },
        {
            'id': 127,
            'char': 'À'
        },
        {
            'id': 128,
            'char': 'Á'
        },
        {
            'id': 129,
            'char': 'Â'
        },
        {
            'id': 130,
            'char': 'Ä'
        },
        {
            'id': 131,
            'char': 'Æ'
        },
        {
            'id': 132,
            'char': 'Ç'
        },
        {
            'id': 133,
            'char': 'È'
        },
        {
            'id': 134,
            'char': 'É'
        },
        {
            'id': 135,
            'char': 'Ê'
        },
        {
            'id': 136,
            'char': 'Ë'
        },
        {
            'id': 137,
            'char': 'Ì'
        },
        {
            'id': 138,
            'char': 'Í'
        },
        {
            'id': 139,
            'char': 'Î'
        },
        {
            'id': 140,
            'char': 'Ï'
        },
        {
            'id': 141,
            'char': 'Ñ'
        },
        {
            'id': 142,
            'char': 'Ò'
        },
        {
            'id': 143,
            'char': 'Ó'
        },
        {
            'id': 144,
            'char': 'Ô'
        },
        {
            'id': 145,
            'char': 'Õ'
        },
        {
            'id': 146,
            'char': 'Ö'
        },
        {
            'id': 147,
            'char': 'Œ'
        },
        {
            'id': 148,
            'char': 'Ù'
        },
        {
            'id': 149,
            'char': 'Ú'
        },
        {
            'id': 150,
            'char': 'Û'
        },
        {
            'id': 151,
            'char': 'Ü'
        },
        {
            'id': 152,
            'char': 'ß'
        },
        {
            'id': 153,
            'char': 'à'
        },
        {
            'id': 154,
            'char': 'á'
        },
        {
            'id': 155,
            'char': 'â'
        },
        {
            'id': 156,
            'char': 'ä'
        },
        {
            'id': 157,
            'char': 'æ'
        },
        {
            'id': 158,
            'char': 'ç'
        },
        {
            'id': 159,
            'char': 'è'
        },
        {
            'id': 160,
            'char': 'é'
        },
        {
            'id': 161,
            'char': 'ê'
        },
        {
            'id': 162,
            'char': 'ë'
        },
        {
            'id': 163,
            'char': 'ì'
        },
        {
            'id': 164,
            'char': 'í'
        },
        {
            'id': 165,
            'char': 'î'
        },
        {
            'id': 166,
            'char': 'ï'
        },
        {
            'id': 167,
            'char': 'ñ'
        },
        {
            'id': 168,
            'char': 'ò'
        },
        {
            'id': 169,
            'char': 'ó'
        },
        {
            'id': 170,
            'char': 'ô'
        },
        {
            'id': 171,
            'char': 'õ'
        },
        {
            'id': 172,
            'char': 'ö'
        },
        {
            'id': 173,
            'char': 'œ'
        },
        {
            'id': 174,
            'char': 'ù'
        },
        {
            'id': 175,
            'char': 'ú'
        },
        {
            'id': 176,
            'char': 'û'
        },
        {
            'id': 177,
            'char': 'ü'
        },
        {
            'id': 178,
            'char': 'ß'
        },
        {
            'id': 179,
            'char': '¿'
        },
        {
            'id': 180,
            'char': '¡'
        },
        {
            'id': 181,
            'char': '‚'
        },
        {
            'id': 182,
            'char': '„'
        },
        {
            'id': 183,
            'char': '‘'
        },
        {
            'id': 184,
            'char': '’'
        },
        {
            'id': 185,
            'char': '“'
        },
        {
            'id': 186,
            'char': '”'
        },
        {
            'id': 187,
            'char': '…'
        },
        {
            'id': 188,
            'char': '—'
        },
        {
            'id': 189,
            'char': '«'
        },
        {
            'id': 190,
            'char': '»'
        },
        {
            'id': 191,
            'char': '←'
        },
        {
            'id': 192,
            'char': '↑'
        },
        {
            'id': 193,
            'char': '→'
        },
        {
            'id': 194,
            'char': '↓'
        },
        {
            'id': 195,
            'char': '✕'
        },
        {
            'id': 196,
            'char': '£'
        },
        {
            'id': 197,
            'char': '€'
        },
        {
            'id': 198,
            'char': '§'
        },
        {
            'id': 199,
            'char': '¢'
        },
        {
            'id': 200,
            'char': '¨'
        },
        {
            'id': 201,
            'char': '’'
        },
        {
            'id': 202,
            'char': '_'
        },
        {
            'id': 203,
            'char': '＿'
        },
        {
            'id': 204,
            'char': '¹'
        },
        {
            'id': 205,
            'char': '²'
        },
        {
            'id': 206,
            'char': '³'
        },
        {
            'id': 207,
            'char': '⁴'
        },
        {
            'id': 208,
            'char': '⁵'
        },
        {
            'id': 209,
            'char': '©'
        },
        {
            'id': 210,
            'char': '®'
        },
        {
            'id': 211,
            'char': '™'
        },
        {
            'id': 212,
            'char': 'ª'
        },
        {
            'id': 213,
            'char': '⁰'
        },
        {
            'id': 214,
            'char': '°'
        },
        {
            'id': 215,
            'char': '≠'
        },
        {
            'id': 216,
            'char': '≤'
        },
        {
            'id': 217,
            'char': '≥'
        },
        {
            'id': 218,
            'char': '■'
        },
        {
            'id': 219,
            'char': '□'
        },
        {
            'id': 220,
            'char': '○'
        },
        {
            'id': 221,
            'char': '●'
        },
        {
            'id': 222,
            'char': '✭'
        },
        {
            'id': 223,
            'char': '✰'
        },
        {
            'id': 224,
            'char': '❤'
        },
        {
            'id': 225,
            'char': '♪'
        },
        {
            'id': 226,
            'char': '〜'
        },
        {
            'id': 227,
            'char': '±'
        },
        {
            'id': 228,
            'char': '÷'
        },
        {
            'id': 229,
            'char': '♂'
        },
        {
            'id': 230,
            'char': '♀'
        },
        {
            'id': 231,
            'char': '∑'
        },
        {
            'id': 232,
            'char': '⊂'
        },
        {
            'id': 233,
            'char': '⊃'
        },
        {
            'id': 234,
            'char': '∀'
        },
        {
            'id': 235,
            'char': 'д'
        },
        {
            'id': 236,
            'char': 'ω'
        },
        {
            'id': 237,
            'char': '▼'
        },
        {
            'id': 238,
            'char': '△'
        }
    ];

    loadGenerators();

    loadTables();

    async function loadTables() {

        fetchJSON(templatesJson).then(
            data => templates = data
        );
    }

});