// 题目数据
const questions = [
    {
        question: "在MOBA游戏中，你的队友突然开始喷人，你会怎么做？",
        options: [
            "加入喷战，比他喷得更凶",
            "默默屏蔽，专注游戏",
            "试图调解，让大家冷静",
            "直接投降，不陪他玩"
        ],
        scores: [4, 2, 1, 3]
    },
    {
        question: "FPS游戏中，你被敌人爆头了，你会说什么？",
        options: [
            "对面开透视了吧！",
            "这波我的，没预瞄好",
            "键盘失灵了，不然他必死",
            "哇，好厉害，求大佬带"
        ],
        scores: [4, 1, 3, 2]
    },
    {
        question: "队友让你辅助，但你想玩ADC，你会？",
        options: [
            "直接锁ADC，不管队友",
            "委屈辅助，但全程摆烂",
            "和队友商量，看能不能换",
            "辅助就辅助，我辅助贼6"
        ],
        scores: [4, 3, 1, 2]
    },
    {
        question: "游戏逆风局，你会怎么做？",
        options: [
            "疯狂点投降，早点结束",
            "鼓励队友，寻找翻盘机会",
            "开始甩锅，指责队友",
            "专注刷野，不管团战"
        ],
        scores: [3, 1, 4, 2]
    },
    {
        question: "你发现队友是妹子，你会？",
        options: [
            "疯狂献殷勤，想加好友",
            "正常游戏，不搞特殊",
            "故意送人头，引起注意",
            "让她辅助自己，保护她"
        ],
        scores: [4, 1, 3, 2]
    },
    {
        question: "FPS游戏中，你捡到了一把好枪，队友让你给他，你会？",
        options: [
            "直接丢给他，助人为乐",
            "假装没听到，自己留着",
            "让他拿东西换，等价交换",
            "丢在地上，谁捡到算谁的"
        ],
        scores: [1, 4, 2, 3]
    },
    {
        question: "MOBA游戏中，你选了打野，队友抢你野怪，你会？",
        options: [
            "去抢他的兵线，以牙还牙",
            "友好提醒，让他别抢",
            "直接挂机，不玩了",
            "无所谓，随便玩"
        ],
        scores: [4, 1, 3, 2]
    },
    {
        question: "游戏中你遇到了小学生队友，你会？",
        options: [
            "耐心教他怎么玩",
            "直接开喷，骂他菜",
            "投降，不陪他玩",
            "不管他，自己玩自己的"
        ],
        scores: [1, 4, 3, 2]
    },
    {
        question: "FPS游戏中，你被人阴了，你会？",
        options: [
            "在公屏骂他阴比",
            "记下位置，下次反阴他",
            "自认倒霉，继续游戏",
            "退游戏，不玩了"
        ],
        scores: [4, 1, 1, 2]
    },
    {
        question: "MOBA游戏中，你家ADC很菜，你会？",
        options: [
            "辅助他，帮他发育",
            "放弃他，去帮其他路",
            "喷他，让他别玩ADC",
            "自己去打ADC，让他辅助"
        ],
        scores: [1, 3, 4, 2]
    },
    {
        question: "游戏中你拿到了五杀，你会？",
        options: [
            "公屏打字炫耀",
            "沉默不语，继续游戏",
            "截图发朋友圈",
            "感谢队友的帮助"
        ],
        scores: [3, 2, 4, 1]
    },
    {
        question: "FPS游戏中，你队友把你误杀了，你会？",
        options: [
            "开麦骂他，让他小心点",
            "说没事，继续游戏",
            "报复他，也杀他一次",
            "直接退游戏"
        ],
        scores: [4, 1, 3, 2]
    },
    {
        question: "MOBA游戏中，你家上单被单杀三次，你会？",
        options: [
            "去帮他，帮他挽回局面",
            "喷他，说他菜",
            "不管他，自己发育",
            "让他别送了，猥琐塔下"
        ],
        scores: [1, 4, 2, 3]
    },
    {
        question: "游戏中你网络卡了，你会？",
        options: [
            "怪队友，说因为他们我才卡",
            "如实告诉队友，让他们等一下",
            "直接退游戏，不玩了",
            "坚持玩，哪怕很卡"
        ],
        scores: [4, 1, 3, 2]
    },
    {
        question: "游戏结束后，你会？",
        options: [
            "加厉害的队友好友",
            "举报坑队友",
            "直接关闭游戏",
            "复盘游戏，总结经验"
        ],
        scores: [3, 4, 1, 2]
    }
];

// 角色数据
const characters = [
    // 瓦洛兰特
    { name: "杰特", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Jett%20character%20portrait&image_size=square_hd" },
    { name: "蕾娜", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Reyna%20character%20portrait&image_size=square_hd" },
    { name: "菲尼克斯", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Phoenix%20character%20portrait&image_size=square_hd" },
    { name: "布瑞奇特", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Brimstone%20character%20portrait&image_size=square_hd" },
    { name: "欧门", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Omen%20character%20portrait&image_size=square_hd" },
    { name: "赛奇", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Sage%20character%20portrait&image_size=square_hd" },
    { name: "毒蛇", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Viper%20character%20portrait&image_size=square_hd" },
    { name: "卡斯特", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Cypher%20character%20portrait&image_size=square_hd" },
    { name: "雷兹", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Raze%20character%20portrait&image_size=square_hd" },
    { name: "天使用户", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Skye%20character%20portrait&image_size=square_hd" },
    { name: "奇乐", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Killjoy%20character%20portrait&image_size=square_hd" },
    { name: "夜露", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Yoru%20character%20portrait&image_size=square_hd" },
    { name: "阿杰", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Astra%20character%20portrait&image_size=square_hd" },
    { name: "哈泊", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Harbor%20character%20portrait&image_size=square_hd" },
    { name: "盖克", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Gekko%20character%20portrait&image_size=square_hd" },
    { name: "死亡之眼", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Deadlock%20character%20portrait&image_size=square_hd" },
    { name: "伊莎", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Iso%20character%20portrait&image_size=square_hd" },
    { name: "凯西亚", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Clove%20character%20portrait&image_size=square_hd" },
    { name: "芬尼克斯", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Fade%20character%20portrait&image_size=square_hd" },
    { name: "梅菲斯特", game: "瓦洛兰特", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Valorant%20Chamber%20character%20portrait&image_size=square_hd" },
    
    // 英雄联盟
    { name: "亚索", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Yasuo%20character%20portrait&image_size=square_hd" },
    { name: "盲僧", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Lee%20Sin%20character%20portrait&image_size=square_hd" },
    { name: "劫", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Zed%20character%20portrait&image_size=square_hd" },
    { name: "薇恩", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Vayne%20character%20portrait&image_size=square_hd" },
    { name: "盖伦", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Garen%20character%20portrait&image_size=square_hd" },
    { name: "卡特琳娜", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Katarina%20character%20portrait&image_size=square_hd" },
    { name: "金克丝", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Jinx%20character%20portrait&image_size=square_hd" },
    { name: "锐雯", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Riven%20character%20portrait&image_size=square_hd" },
    { name: "提莫", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Teemo%20character%20portrait&image_size=square_hd" },
    { name: "拉克丝", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Lux%20character%20portrait&image_size=square_hd" },
    { name: " ezreal", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Ezreal%20character%20portrait&image_size=square_hd" },
    { name: "卡莎", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Kai%27Sa%20character%20portrait&image_size=square_hd" },
    { name: "永恩", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Yone%20character%20portrait&image_size=square_hd" },
    { name: "卢锡安", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Lucian%20character%20portrait&image_size=square_hd" },
    { name: "蔚", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Vi%20character%20portrait&image_size=square_hd" },
    { name: "艾克", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Ekko%20character%20portrait&image_size=square_hd" },
    { name: "千珏", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Kindred%20character%20portrait&image_size=square_hd" },
    { name: "锤石", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Thresh%20character%20portrait&image_size=square_hd" },
    { name: "布隆", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Braum%20character%20portrait&image_size=square_hd" },
    { name: "诺克萨斯之手", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Darius%20character%20portrait&image_size=square_hd" },
    { name: "德莱文", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Draven%20character%20portrait&image_size=square_hd" },
    { name: "阿狸", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Ahri%20character%20portrait&image_size=square_hd" },
    { name: "乐芙兰", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20LeBlanc%20character%20portrait&image_size=square_hd" },
    { name: "卡特琳娜", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Katarina%20character%20portrait&image_size=square_hd" },
    { name: "赵信", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Xin%20Zhao%20character%20portrait&image_size=square_hd" },
    { name: "剑圣", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Master%20Yi%20character%20portrait&image_size=square_hd" },
    { name: "蛮王", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Tryndamere%20character%20portrait&image_size=square_hd" },
    { name: "艾希", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Ashe%20character%20portrait&image_size=square_hd" },
    { name: "赵信", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Xin%20Zhao%20character%20portrait&image_size=square_hd" },
    { name: "皇子", game: "英雄联盟", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=League%20of%20Legends%20Jarvan%20IV%20character%20portrait&image_size=square_hd" },
    
    // 三角洲
    { name: "但丁", game: "三角洲", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Delta%20Force%20Dante%20character%20portrait&image_size=square_hd" },
    { name: "雷神", game: "三角洲", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Delta%20Force%20Thor%20character%20portrait&image_size=square_hd" },
    { name: "幽灵", game: "三角洲", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Delta%20Force%20Ghost%20character%20portrait&image_size=square_hd" },
    { name: "毒蛇", game: "三角洲", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Delta%20Force%20Viper%20character%20portrait&image_size=square_hd" },
    { name: "猎鹰", game: "三角洲", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Delta%20Force%20Falcon%20character%20portrait&image_size=square_hd" },
    { name: "公牛", game: "三角洲", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Delta%20Force%20Bull%20character%20portrait&image_size=square_hd" },
    { name: "忍者", game: "三角洲", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Delta%20Force%20Ninja%20character%20portrait&image_size=square_hd" },
    { name: " Spartan", game: "三角洲", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Delta%20Force%20Spartan%20character%20portrait&image_size=square_hd" },
    { name: "Ranger", game: "三角洲", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Delta%20Force%20Ranger%20character%20portrait&image_size=square_hd" },
    { name: "Sniper", game: "三角洲", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Delta%20Force%20Sniper%20character%20portrait&image_size=square_hd" },
    
    // 王者荣耀
    { name: "李白", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Li%20Bai%20character%20portrait&image_size=square_hd" },
    { name: "韩信", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Han%20Xin%20character%20portrait&image_size=square_hd" },
    { name: "貂蝉", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Diao%20Chan%20character%20portrait&image_size=square_hd" },
    { name: "孙悟空", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Sun%20Wukong%20character%20portrait&image_size=square_hd" },
    { name: "吕布", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Lu%20Bu%20character%20portrait&image_size=square_hd" },
    { name: "赵云", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Zhao%20Yun%20character%20portrait&image_size=square_hd" },
    { name: "妲己", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Daji%20character%20portrait&image_size=square_hd" },
    { name: "安琪拉", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Angela%20character%20portrait&image_size=square_hd" },
    { name: "程咬金", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Cheng%20Yaojin%20character%20portrait&image_size=square_hd" },
    { name: "后羿", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Hou%20Yi%20character%20portrait&image_size=square_hd" },
    { name: "鲁班七号", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Lu%20Ban%20Qi%20Hao%20character%20portrait&image_size=square_hd" },
    { name: "关羽", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Guan%20Yu%20character%20portrait&image_size=square_hd" },
    { name: "项羽", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Xiang%20Yu%20character%20portrait&image_size=square_hd" },
    { name: "虞姬", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Yu%20Ji%20character%20portrait&image_size=square_hd" },
    { name: "庄周", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Zhuang%20Zhou%20character%20portrait&image_size=square_hd" },
    { name: "甄姬", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Zhen%20Ji%20character%20portrait&image_size=square_hd" },
    { name: "典韦", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Dian%20Wei%20character%20portrait&image_size=square_hd" },
    { name: "白起", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Bai%20Qi%20character%20portrait&image_size=square_hd" },
    { name: "芈月", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Mi%20Yue%20character%20portrait&image_size=square_hd" },
    { name: "嬴政", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Ying%20Zheng%20character%20portrait&image_size=square_hd" },
    { name: "武则天", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Wu%20Zetian%20character%20portrait&image_size=square_hd" },
    { name: "狄仁杰", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Di%20Renjie%20character%20portrait&image_size=square_hd" },
    { name: "李元芳", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Li%20Yuanfang%20character%20portrait&image_size=square_hd" },
    { name: "钟馗", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Zhong%20Kui%20character%20portrait&image_size=square_hd" },
    { name: "东皇太一", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Donghuang%20Taiyi%20character%20portrait&image_size=square_hd" },
    { name: "太乙真人", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Taiyi%20Zhenren%20character%20portrait&image_size=square_hd" },
    { name: "哪吒", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Nezha%20character%20portrait&image_size=square_hd" },
    { name: "杨戬", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Yang%20Jian%20character%20portrait&image_size=square_hd" },
    { name: "雅典娜", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Athena%20character%20portrait&image_size=square_hd" },
    { name: "马可波罗", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Marco%20Polo%20character%20portrait&image_size=square_hd" },
    { name: "刘备", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Liu%20Bei%20character%20portrait&image_size=square_hd" },
    { name: "孙尚香", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Sun%20Shangxiang%20character%20portrait&image_size=square_hd" },
    { name: "关羽", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Guan%20Yu%20character%20portrait&image_size=square_hd" },
    { name: "张飞", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Zhang%20Fei%20character%20portrait&image_size=square_hd" },
    { name: "诸葛亮", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Zhuge%20Liang%20character%20portrait&image_size=square_hd" },
    { name: "周瑜", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Zhou%20Yu%20character%20portrait&image_size=square_hd" },
    { name: "大乔", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Da%20Qiao%20character%20portrait&image_size=square_hd" },
    { name: "小乔", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Xiao%20Qiao%20character%20portrait&image_size=square_hd" },
    { name: "王昭君", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Wang%20Zhaojun%20character%20portrait&image_size=square_hd" },
    { name: "西施", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Xi%20Shi%20character%20portrait&image_size=square_hd" },
    { name: "杨玉环", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Yang%20Yuhuan%20character%20portrait&image_size=square_hd" },
    { name: "嫦娥", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Chang%20E%20character%20portrait&image_size=square_hd" },
    { name: "女娲", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Nvwa%20character%20portrait&image_size=square_hd" },
    { name: "盘古", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Pangu%20character%20portrait&image_size=square_hd" },
    { name: "云中君", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Yunzhongjun%20character%20portrait&image_size=square_hd" },
    { name: "瑶", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Yao%20character%20portrait&image_size=square_hd" },
    { name: "鬼谷子", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Guiguzi%20character%20portrait&image_size=square_hd" },
    { name: "东皇太一", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Donghuang%20Taiyi%20character%20portrait&image_size=square_hd" },
    { name: "干将莫邪", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Ganjiang%20Moye%20character%20portrait&image_size=square_hd" },
    { name: "扁鹊", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Bianque%20character%20portrait&image_size=square_hd" },
    { name: "华佗", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Hua%20Tuo%20character%20portrait&image_size=square_hd" },
    { name: "李时珍", game: "王者荣耀", image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Honor%20of%20Kings%20Li%20Shizhen%20character%20portrait&image_size=square_hd" }
];

// 性格解读数据
const personalityTraits = [
    "你是一个热情开朗的人，喜欢与人交流，在游戏中总是能带动队友的情绪。",
    "你是一个冷静理性的人，面对游戏中的困难总能保持镇定，寻找最佳解决方案。",
    "你是一个幽默风趣的人，总是能在游戏中制造欢乐，让队友感到轻松愉快。",
    "你是一个专注认真的人，对待游戏非常投入，总是追求卓越的表现。",
    "你是一个乐于助人的人，在游戏中总是愿意帮助队友，分享资源和经验。",
    "你是一个 competitive 的人，喜欢挑战自我，追求胜利，享受游戏中的竞争感。",
    "你是一个创新思维的人，总是能想出独特的玩法和策略，给游戏带来新鲜感。",
    "你是一个团队合作的人，重视团队配合，认为团队的胜利才是真正的胜利。",
    "你是一个适应能力强的人，无论什么游戏模式或角色，都能快速适应并发挥出自己的水平。",
    "你是一个坚持不懈的人，即使游戏逆风，也不会轻易放弃，总是努力寻找翻盘的机会。",
    "你是一个善于分析的人，能够快速分析游戏局势，做出正确的决策。",
    "你是一个充满活力的人，在游戏中总是充满激情，感染着身边的队友。",
    "你是一个低调务实的人，不喜欢炫耀，默默做好自己的本职工作，为团队做出贡献。",
    "你是一个乐观向上的人，即使遇到挫折，也能保持积极的心态，相信自己能够克服困难。",
    "你是一个责任心强的人，在游戏中总是承担起自己的责任，不轻易甩锅给队友。",
    "你是一个善于学习的人，能够从失败中吸取教训，不断提高自己的游戏水平。",
    "你是一个有领导力的人，在游戏中能够指挥队友，带领团队走向胜利。",
    "你是一个宽容大度的人，能够理解队友的失误，给予鼓励而不是指责。",
    "你是一个思维敏捷的人，反应速度快，能够在游戏中做出快速的反应和决策。",
    "你是一个有耐心的人，能够耐心等待机会，不急躁，不冲动。"
];

// 游戏逻辑
let currentQuestion = 0;
let answers = [];
let scores = [];

// DOM 元素
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const options = document.querySelectorAll('.option');
const progress = document.getElementById('progress');
const characterName = document.getElementById('character-name');
const characterGame = document.getElementById('character-game');
const personalityText = document.getElementById('personality-text');
const scoreDetails = document.createElement('div');
scoreDetails.id = 'score-details';
scoreDetails.className = 'score-details';

// 开始测试
startBtn.addEventListener('click', () => {
    startScreen.style.display = 'none';
    questionScreen.style.display = 'block';
    loadQuestion();
});

// 重新测试
restartBtn.addEventListener('click', () => {
    currentQuestion = 0;
    answers = [];
    scores = [];
    resultScreen.style.display = 'none';
    startScreen.style.display = 'block';
});

// 加载题目
function loadQuestion() {
    const question = questions[currentQuestion];
    questionNumber.textContent = `问题 ${currentQuestion + 1}/15`;
    questionText.textContent = question.question;
    
    options.forEach((option, index) => {
        option.textContent = question.options[index];
        option.onclick = () => selectOption(index);
    });
    
    // 更新进度条
    progress.style.width = `${((currentQuestion) / questions.length) * 100}%`;
}

// 选择选项
function selectOption(optionIndex) {
    answers.push(optionIndex);
    const question = questions[currentQuestion];
    scores.push(question.scores[optionIndex]);
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// 显示结果
function showResult() {
    // 计算总分
    const totalScore = scores.reduce((sum, score) => sum + score, 0);
    
    // 根据分数选择角色
    const characterIndex = totalScore % characters.length;
    const character = characters[characterIndex];
    
    // 计算称号和评价
    let title, evaluation;
    if (totalScore === 60) {
        title = "神人";
        evaluation = "你是人啊你是人啊？";
    } else if (totalScore >= 45) {
        title = "电竞贝多芬";
        evaluation = "折磨队友这一块";
    } else if (totalScore >= 30) {
        title = "正常玩家";
        evaluation = "唯一的人类";
    } else if (totalScore >= 16) {
        title = "菠萝头";
        evaluation = "无情的游戏机器";
    } else {
        title = "faker";
        evaluation = "你信你选择的结果吗";
    }
    
    // 生成得分详情
    let scoreDetailsHTML = '<h3>得分详情</h3><ul>';
    scores.forEach((score, index) => {
        scoreDetailsHTML += `<li>第${index + 1}题: ${score}分</li>`;
    });
    scoreDetailsHTML += `</ul><p class="total-score">总分: ${totalScore}分</p>`;
    scoreDetails.innerHTML = scoreDetailsHTML;
    
    // 显示结果
    characterName.textContent = `${character.name} - ${title}`;
    characterGame.textContent = character.game;
    personalityText.textContent = evaluation;
    
    // 添加得分详情到结果页面
    const resultContent = document.querySelector('.result-content');
    if (!document.getElementById('score-details')) {
        resultContent.appendChild(scoreDetails);
    }
    
    // 更新进度条
    progress.style.width = '100%';
    
    // 添加过渡动画
    resultScreen.style.opacity = '0';
    resultScreen.style.display = 'block';
    setTimeout(() => {
        resultScreen.style.opacity = '1';
    }, 100);
    
    // 切换到结果页面
    questionScreen.style.opacity = '0';
    setTimeout(() => {
        questionScreen.style.display = 'none';
    }, 500);
}
