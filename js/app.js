// 应用状态管理
const AppState = {
    apiKey: null,
    isGenerating: false,
    currentTaskId: null,
    generationHistory: [],
    pollInterval: null
};

// 主题词汇库
const ThemeWords = {
    '超市': {
        core: ['shōu yín yuán 收银员', 'huò jià 货架', 'gòu wù chē 购物车', 'shāng pǐn 商品', 'jià gé biāo qiān 价格标签'],
        items: ['píng guǒ 苹果', 'niú nǎi 牛奶', 'miàn bāo 面包', 'guǒ zhī 果汁', 'qiāo kè lì 巧克力', 'shuǐ guǒ 水果', 'shū cài 蔬菜', 'ròu lèi 肉类'],
        environment: ['chū kǒu 出口', 'rù kǒu 入口', 'dēng 灯', 'qiáng 墙', 'bō li zhǎo guì 玻璃罩柜', 'yín guì 银柜']
    },
    '医院': {
        core: ['yī shēng 医生', 'hù shi 护士', 'bìng rén 病人', 'yàoyao 药药', 'bìng chuáng 病床'],
        items: ['tīng zhěn qì 听诊器', 'tǐ wēn jì 体温计', 'yàopiàn 药片', 'zhēn tou 针头', 'miàn罩 面罩', 'yī liáo yī qì 医疗仪器', 'yàoshuǐ 药水', 'bēng dài 绷带'],
        environment: ['yī yuàn 医院', 'zhěn suǒ 诊所', 'jǐ zhěn shì 急诊室', 'shǒu shù shī 手术室', 'guà hào chù 挂号处', 'yàofáng 药房']
    },
    '公园': {
        core: ['gōng yuán 公园', 'huā 花朵', 'shù 树木', 'cǎo dì 草地', 'cháng yǐ 长椅'],
        items: ['huā tán 花坛', 'qiū qiān 秋千', 'huá tī 滑梯', 'mǎ mù 木马', 'qiáo 桥', 'hú 湖', 'niǎo 鸟', 'hú dié 蝴蝶'],
        environment: ['lù 路', 'dēng 灯', 'shí zǐ lù 石子路', 'tíng zi 亭子', 'wèi shēng jiān 卫生间', 'lā jī tǒng 垃圾桶']
    },
    '动物园': {
        core: ['dòng wù 动物', 'hóu zi 猴子', 'lǎo hǔ 老虎', 'dà xiàng 大象', 'cháng jǐng lù 长颈鹿'],
        items: ['xióng māo 熊猫', 'shī zi 狮子', 'kǒng què 孔雀', 'tuó niǎo 鸵鸟', 'hǎi bǎo 海豹', 'hóu 猴', 'niǎo 鸟', 'yú 鱼'],
        environment: ['lóng zi 笼子', 'zhà lan 栅栏', 'shuǐ chí 水池', 'cǎo dì 草地', 'shù mù 树木', 'biāo pái 标牌']
    },
    '学校': {
        core: ['lǎo shī 老师', 'xué sheng 学生', 'jiào shì 教室', 'hēi bǎn 黑板', 'zhuō zi 桌子'],
        items: ['shū bāo 书包', 'wén jù hé 文具盒', 'qiān bǐ 铅笔', 'zì diǎn 字典', 'shū 书', 'běn zi 本子', 'chǐ dào 尺刀', 'xiàng pí 橡皮'],
        environment: ['xué xiào 学校', 'cāo chǎng 操场', 'tú shū guǎn 图书馆', 'shí táng 食堂', 'měi shù shí 美术室', 'yīn yuè shí 音乐室']
    },
    '家庭': {
        core: ['jiā 家庭', 'bà ba 爸爸', 'mā ma 妈妈', 'hái zi 孩子', 'fáng zi 房子'],
        items: ['chuáng 床', 'zhuō zi 桌子', 'yǐ zi 椅子', 'diàn shì 电视', 'shā fā 沙发', 'bīng xiāng 冰箱', 'xǐ yī jī 洗衣机', 'diàn nǎo 电脑'],
        environment: ['kè tīng 客厅', 'wò shì 卧室', 'chú fáng 厨房', 'wèi shēng jiān 卫生间', 'yáng tái 阳台', 'mén 门', 'chuāng 窗']
    },
    '交通': {
        core: ['chē 车', 'qì chē 汽车', 'zì xíng chē 自行车', 'gōng gòng qì chē 公共汽车', 'chū zū chē 出租车'],
        items: ['dì tiě 地铁', 'huǒ chē 火车', 'fēi jī 飞机', 'lún chuán 轮船', 'mó tuō chē 摩托车', 'sān lún chē 三轮车', 'jiào liàn chē 教练车', 'jiù hù chē 救护车'],
        environment: ['mǎ lù 马路', 'lù dēng 路灯', 'jiāo tōng zhì 交通志', 'rén xíng dào 人行道', 'tiān qiáo 天桥', 'dì xià tōng 地下通道']
    },
    '自然': {
        core: ['dà zì rán 大自然', 'shān 山', 'shuǐ 水', 'tiān 天空', 'dì 大地'],
        items: ['huā 花朵', 'cǎo 小草', 'shù 树木', 'niǎo 小鸟', 'yún 云朵', 'tài yáng 太阳', 'yuè liang 月亮', 'xīng xing 星星'],
        environment: ['hé liú 河流', 'hú pō 湖泊', 'sēn lín 森林', 'cǎo yuán 草原', 'hǎi yáng 海洋', 'shā mò 沙漠', 'pù bù 瀑布', 'shān gǔ 山谷']
    }
};

// 工具函数
const Utils = {
    // 显示Toast提示
    showToast(message, duration = 3000) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        toastMessage.textContent = message;
        toast.style.display = 'block';

        setTimeout(() => {
            toast.style.display = 'none';
        }, duration);
    },

    // 保存数据到本地存储
    saveToLocalStorage(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    },

    // 从本地存储读取数据
    loadFromLocalStorage(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },

    // 格式化日期
    formatDate(date) {
        const now = new Date(date);
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day} ${hours}:${minutes}`;
    }
};

// API 调用管理
const APIManager = {
    baseUrl: 'https://api.kie.ai/api/v1/jobs',

    // 设置API密钥
    setApiKey(apiKey) {
        // 清理 API Key（去掉可能的空格和换行）
        const cleanApiKey = apiKey.trim();
        console.log('Setting API Key:', cleanApiKey.substring(0, 10) + '...');
        AppState.apiKey = cleanApiKey;
        Utils.saveToLocalStorage('apiKey', cleanApiKey);
    },

    // 生成识字小报提示词
    generatePrompt(theme, title) {
        const words = ThemeWords[theme] || ThemeWords['超市'];
        const coreWords = words.core.slice(0, 3).join(', ');
        const itemWords = words.items.slice(0, 5).join(', ');
        const envWords = words.environment.slice(0, 3).join(', ');

        return `请生成一张儿童识字小报《${theme}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${theme} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${theme}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 ${theme} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${theme} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
${coreWords}

**2. 常见物品/工具：**
${itemWords}

**3. 环境与装饰：**
${envWords}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
    },

    // 创建生成任务
    async createTask(prompt, options = {}) {
        console.log('=== Creating Task ===');
        console.log('API Key exists:', !!AppState.apiKey);
        console.log('API Key length:', AppState.apiKey ? AppState.apiKey.length : 0);

        const response = await fetch(`${this.baseUrl}/createTask`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${AppState.apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'nano-banana-pro',
                input: {
                    prompt: prompt,
                    image_input: [],
                    aspect_ratio: options.aspectRatio || '3:4',
                    resolution: options.resolution || '2K',
                    output_format: 'png'
                }
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Create task error:', response.status, errorText);
            throw new Error(`API请求失败: ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        console.log('Create task response:', data);

        // 尝试不同的 taskId 提取方式
        let taskId = null;

        if (data && data.data && data.data.taskId) {
            taskId = data.data.taskId;
        } else if (data && data.taskId) {
            taskId = data.taskId;
        } else if (data && data.id) {
            taskId = data.id;
        } else if (data && data.task_id) {
            taskId = data.task_id;
        }

        if (!taskId) {
            console.error('Could not extract taskId from response:', data);
            throw new Error('无法从响应中获取任务ID');
        }

        console.log('Extracted taskId:', taskId);
        return taskId;
    },

    // 查询任务状态
    async queryTaskStatus(taskId) {
        console.log('=== Querying Task Status ===');
        console.log('Task ID:', taskId);
        console.log('API Key exists:', !!AppState.apiKey);
        console.log('API Key length:', AppState.apiKey ? AppState.apiKey.length : 0);
        console.log('API Key starts with:', AppState.apiKey ? AppState.apiKey.substring(0, 10) : 'null');

        const response = await fetch(`${this.baseUrl}/recordInfo?taskId=${taskId}`, {
            headers: {
                'Authorization': `Bearer ${AppState.apiKey}`
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('API Error Response:', errorData);

            let errorMessage = `查询失败: ${response.status}`;
            if (errorData.msg) {
                errorMessage += ` - ${errorData.msg}`;
            }

            // 特殊处理 401 错误
            if (response.status === 401) {
                errorMessage = '\n⚠️ API Key 验证失败！\n请检查：\n1. API Key 是否正确\n2. 是否有访问权限\n3. 是否已激活账户\n\n请访问 https://kie.ai/api-key 重新获取 API Key';
            }

            throw new Error(errorMessage);
        }

        const data = await response.json();

        // 添加调试日志 - 显示完整响应
        console.log('=== API Response Structure ===');
        console.log('Full response:', JSON.stringify(data, null, 2));

        // 尝试不同的数据路径
        let statusData = null;

        // 方式1: data.data (文档描述的结构)
        if (data && data.data) {
            statusData = data.data;
            console.log('Using data.data path');
        }
        // 方式2: 直接使用 data
        else if (data) {
            statusData = data;
            console.log('Using data directly');
        }
        // 方式3: 检查其他可能的结构
        else if (data && data.result) {
            statusData = data.result;
            console.log('Using data.result path');
        }

        if (!statusData) {
            console.error('Could not extract status data from response:', data);
            throw new Error('无法从 API 响应中提取状态数据');
        }

        console.log('Extracted status data:', statusData);
        console.log('========================');

        return statusData;
    },

    // 开始轮询任务状态
    startPolling(taskId, onUpdate) {
        let pollCount = 0;
        const maxPolls = 60; // 最多轮询60次（3分钟）

        AppState.pollInterval = setInterval(async () => {
            pollCount++;

            try {
                console.log(`Polling attempt ${pollCount} for task: ${taskId}`);

                const status = await this.queryTaskStatus(taskId);

                // 使用更健壮的状态检查
                const state = status.state || status.status;

                onUpdate(status);

                // 检查是否完成
                if (state === 'success' || state === 'completed') {
                    console.log('Task completed successfully');
                    this.stopPolling();
                } else if (state === 'fail' || state === 'failed' || state === 'error') {
                    console.log('Task failed');
                    this.stopPolling();
                } else if (pollCount >= maxPolls) {
                    console.log('Max polling attempts reached');
                    onUpdate({
                        state: 'error',
                        error: '生成超时，请重试'
                    });
                    this.stopPolling();
                }
            } catch (error) {
                console.error('轮询出错:', error);

                // 如果是网络错误，可以继续尝试
                if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
                    console.log('Network error, continuing to poll...');
                    if (pollCount >= maxPolls) {
                        onUpdate({
                            state: 'error',
                            error: '网络错误，请检查连接后重试'
                        });
                        this.stopPolling();
                    }
                } else {
                    // 其他错误停止轮询
                    onUpdate({
                        state: 'error',
                        error: error.message
                    });
                    this.stopPolling();
                }
            }
        }, 3000); // 每3秒查询一次
    },

    // 停止轮询
    stopPolling() {
        if (AppState.pollInterval) {
            clearInterval(AppState.pollInterval);
            AppState.pollInterval = null;
        }
    }
};

// UI 控制器
const UIController = {
    // 初始化
    init() {
        this.setupEventListeners();
        this.loadApiKey();
        this.loadHistory();
        this.updateApiStatus();
    },

    // 设置事件监听器
    setupEventListeners() {
        // API Key 相关
        document.getElementById('saveApiKeyBtn').addEventListener('click', () => this.handleSaveApiKey());
        document.getElementById('changeApiKeyBtn').addEventListener('click', () => this.showApiKeySection());

        // 生成相关
        document.getElementById('generateBtn').addEventListener('click', () => this.handleGenerate());
        document.getElementById('regenerateBtn').addEventListener('click', () => this.handleRegenerate());
        document.getElementById('downloadBtn').addEventListener('click', () => this.handleDownload());

        // 主题选择
        document.getElementById('themeSelect').addEventListener('change', (e) => this.handleThemeChange(e));
        document.getElementById('newspaperTitle').addEventListener('input', (e) => this.handleTitleInput(e));
    },

    // 处理保存API Key
    handleSaveApiKey() {
        console.log('\n=== 保存 API Key 开始 ===');

        const apiKeyInput = document.getElementById('apiKeyInput');
        if (!apiKeyInput) {
            console.error('API Key input element not found');
            return;
        }

        const rawValue = apiKeyInput.value;
        const apiKey = rawValue.trim();

        console.log('原始输入长度:', rawValue.length);
        console.log('去除空格后长度:', apiKey.length);
        console.log('API Key 开头:', apiKey.substring(0, 20) + '...');
        console.log('API Key 结尾:', '...' + apiKey.substring(apiKey.length - 20));
        console.log('包含空格:', rawValue !== apiKey);
        console.log('包含换行:', rawValue.includes('\n'));

        if (!apiKey) {
            console.log('API Key is empty');
            this.showStatus('请输入API Key', 'error');
            return;
        }

        // 验证 API Key 格式
        if (!apiKey.startsWith('nano-')) {
            console.warn('API Key 可能格式不正确（不以 nano- 开头）');
            this.showStatus('警告：API Key 格式可能不正确，但已保存', 'warning');
        }

        console.log('保存 API Key...');
        APIManager.setApiKey(apiKey);
        this.showStatus('API Key 保存成功！', 'success');
        this.hideApiKeySection();
        this.updateApiStatus();

        // 立即验证保存是否成功
        setTimeout(() => {
            const saved = Utils.loadFromLocalStorage('apiKey');
            console.log('验证保存结果:', saved === apiKey ? '成功' : '失败');
            console.log('保存的长度:', saved ? saved.length : 0);
            console.log('=== 保存 API Key 结束 ===\n');
        }, 100);
    },

    // 显示API Key设置区域
    showApiKeySection() {
        document.getElementById('apiKeySection').style.display = 'flex';
        document.getElementById('mainContent').style.display = 'none';
    },

    // 隐藏API Key设置区域
    hideApiKeySection() {
        document.getElementById('apiKeySection').style.display = 'none';
        document.getElementById('mainContent').style.display = 'grid';
    },

    // 显示状态消息
    showStatus(message, type) {
        const statusElement = document.getElementById('apiKeyStatus');
        statusElement.textContent = message;
        statusElement.className = `status-message ${type}`;
        statusElement.style.display = 'block';

        setTimeout(() => {
            statusElement.style.display = 'none';
        }, 3000);
    },

    // 更新API状态显示
    updateApiStatus() {
        const apiStatus = document.getElementById('apiStatus');
        if (AppState.apiKey) {
            apiStatus.textContent = '已连接';
            apiStatus.className = 'status-value connected';
        } else {
            apiStatus.textContent = '未连接';
            apiStatus.className = 'status-value disconnected';
        }
    },

    // 加载API Key
    loadApiKey() {
        console.log('\n=== 加载 API Key 开始 ===');

        const savedApiKey = Utils.loadFromLocalStorage('apiKey');

        if (savedApiKey) {
            console.log('从 localStorage 读取到 API Key');
            console.log('API Key 长度:', savedApiKey.length);
            console.log('API Key 开头:', savedApiKey.substring(0, 20) + '...');

            AppState.apiKey = savedApiKey;

            // 设置到输入框（如果存在）
            const apiKeyInput = document.getElementById('apiKeyInput');
            if (apiKeyInput) {
                apiKeyInput.value = savedApiKey;
                console.log('已填充到输入框');
            }

            this.hideApiKeySection();
            console.log('已隐藏 API Key 设置区域');
        } else {
            console.log('localStorage 中没有 API Key');
        }

        console.log('AppState.apiKey:', AppState.apiKey ? '已设置' : '未设置');
        console.log('=== 加载 API Key 结束 ===\n');
    },

    // 处理主题变化
    handleThemeChange(e) {
        const customTheme = document.getElementById('customTheme');
        if (e.target.value) {
            customTheme.value = '';
            customTheme.disabled = true;
        } else {
            customTheme.disabled = false;
        }
        this.updatePromptPreview();
    },

    // 处理自定义主题输入
    handleCustomThemeInput(e) {
        if (e.target.value) {
            document.getElementById('themeSelect').value = '';
        }
        this.updatePromptPreview();
    },

    // 处理标题输入
    handleTitleInput(e) {
        this.updatePromptPreview();
    },

    // 更新提示词预览
    updatePromptPreview() {
        const theme = document.getElementById('themeSelect').value || document.getElementById('customTheme').value;
        const title = document.getElementById('newspaperTitle').value;

        if (theme && title) {
            const prompt = APIManager.generatePrompt(theme, title);
            document.getElementById('promptText').value = prompt;
            document.getElementById('promptPreview').style.display = 'block';
        } else {
            document.getElementById('promptPreview').style.display = 'none';
        }
    },

    // 处理生成
    async handleGenerate() {
        // 验证输入
        const theme = document.getElementById('themeSelect').value || document.getElementById('customTheme').value;
        const title = document.getElementById('newspaperTitle').value;

        if (!theme || !title) {
            Utils.showToast('请填写主题和标题');
            return;
        }

        if (!AppState.apiKey) {
            Utils.showToast('请先设置API Key');
            this.showApiKeySection();
            return;
        }

        if (AppState.isGenerating) {
            Utils.showToast('正在生成中，请稍候');
            return;
        }

        try {
            // 开始生成
            AppState.isGenerating = true;
            this.showGeneratingState();

            // 生成提示词
            const prompt = APIManager.generatePrompt(theme, title);
            const options = {
                aspectRatio: document.getElementById('aspectRatio').value,
                resolution: document.getElementById('resolution').value
            };

            // 创建任务
            const taskId = await APIManager.createTask(prompt, options);
            AppState.currentTaskId = taskId;

            // 开始轮询
            APIManager.startPolling(taskId, (status) => this.handleStatusUpdate(status));

        } catch (error) {
            console.error('生成失败:', error);

            // 特殊处理认证错误
            if (error.message.includes('401') || error.message.includes('API Key 验证失败')) {
                Utils.showToast('API Key 无效，请检查后重新输入');
                setTimeout(() => {
                    this.showApiKeySection();
                    document.getElementById('apiKeyInput').focus();
                }, 2000);
            } else if (error.message.includes('402')) {
                Utils.showToast('账户余额不足，请充值后再试');
            } else if (error.message.includes('404')) {
                Utils.showToast('API 接口地址错误，请联系技术支持');
            } else {
                Utils.showToast(`生成失败: ${error.message}`);
            }

            AppState.isGenerating = false;
            this.showInitialState();
        }
    },

    // 处理状态更新
    handleStatusUpdate(status) {
        const statusText = document.getElementById('statusText');

        console.log('Status update received:', status);

        // 检查 status 是否存在
        if (!status) {
            console.error('Status is undefined');
            statusText.textContent = '状态信息获取失败';
            this.handleGenerationFail({ error: 'Status is undefined' });
            return;
        }

        // 检查 state 字段
        const state = status.state || status.status;
        if (!state) {
            console.error('No state field in status:', status);
            statusText.textContent = '无法获取任务状态';
            this.handleGenerationFail({ error: 'No state field' });
            return;
        }

        switch (state) {
            case 'waiting':
                statusText.textContent = '任务已提交，等待处理...';
                this.updateProgress(30);
                break;
            case 'running':
            case 'processing':
                statusText.textContent = '正在生成图片，请稍候...';
                this.updateProgress(60);
                break;
            case 'success':
            case 'completed':
                statusText.textContent = '生成完成！';
                this.updateProgress(100);
                this.handleGenerationSuccess(status);
                break;
            case 'fail':
            case 'failed':
            case 'error':
                const errorMsg = status.failMsg || status.message || status.error || '未知错误';
                statusText.textContent = `生成失败: ${errorMsg}`;
                this.handleGenerationFail({ ...status, failMsg: errorMsg });
                break;
            default:
                console.log('Unknown state:', state);
                statusText.textContent = `当前状态: ${state}`;
                // 不要停止轮询，继续等待
                break;
        }
    },

    // 更新进度条
    updateProgress(percent) {
        document.getElementById('progressFill').style.width = `${percent}%`;
    },

    // 处理生成成功
    handleGenerationSuccess(status) {
        AppState.isGenerating = false;

        console.log('=== Handling Generation Success ===');
        console.log('Status object:', status);

        let imageUrl = null;

        try {
            // 尝试不同的结果提取方式
            if (status.resultJson) {
                console.log('Parsing resultJson...');
                const result = JSON.parse(status.resultJson);
                console.log('Parsed result:', result);

                if (result && result.resultUrls && result.resultUrls.length > 0) {
                    imageUrl = result.resultUrls[0];
                    console.log('Found image URL from resultJson:', imageUrl);
                }
            }

            // 如果 resultJson 没有找到，尝试其他路径
            if (!imageUrl && status.imageUrl) {
                imageUrl = status.imageUrl;
                console.log('Found image URL from imageUrl field:', imageUrl);
            }

            if (!imageUrl && status.url) {
                imageUrl = status.url;
                console.log('Found image URL from url field:', imageUrl);
            }

            if (!imageUrl && status.result && status.result.urls) {
                imageUrl = status.result.urls[0];
                console.log('Found image URL from result.urls:', imageUrl);
            }

            if (!imageUrl) {
                console.error('Could not find image URL in status:', status);
                Utils.showToast('无法获取生成的图片URL');
                setTimeout(() => this.showInitialState(), 2000);
                return;
            }

            console.log('Final image URL:', imageUrl);

            // 显示结果
            this.showResult(imageUrl);

            // 保存到历史记录
            this.saveToHistory({
                theme: document.getElementById('themeSelect').value || document.getElementById('customTheme').value,
                title: document.getElementById('newspaperTitle').value,
                imageUrl: imageUrl,
                date: new Date().toISOString()
            });

            Utils.showToast('小报生成成功！');
        } catch (error) {
            console.error('处理结果失败:', error);
            console.error('Status details:', JSON.stringify(status, null, 2));
            Utils.showToast('处理生成结果失败: ' + error.message);
            setTimeout(() => this.showInitialState(), 2000);
        }

        console.log('=== End Handling Success ===');
    },

    // 处理生成失败
    handleGenerationFail(status) {
        AppState.isGenerating = false;
        setTimeout(() => {
            this.showInitialState();
            Utils.showToast(`生成失败: ${status.failMsg || status.error || '未知错误'}`);
        }, 2000);
    },

    // 显示生成中状态
    showGeneratingState() {
        document.getElementById('resultPlaceholder').style.display = 'none';
        document.getElementById('resultContent').style.display = 'none';
        document.getElementById('generatingSection').style.display = 'block';
        this.updateProgress(10);
    },

    // 显示初始状态
    showInitialState() {
        document.getElementById('resultPlaceholder').style.display = 'block';
        document.getElementById('resultContent').style.display = 'none';
        document.getElementById('generatingSection').style.display = 'none';
    },

    // 显示结果
    showResult(imageUrl) {
        document.getElementById('resultPlaceholder').style.display = 'none';
        document.getElementById('generatingSection').style.display = 'none';
        document.getElementById('resultContent').style.display = 'block';

        // 设置图片
        document.getElementById('resultImage').src = imageUrl;

        // 显示识字清单
        const theme = document.getElementById('themeSelect').value || document.getElementById('customTheme').value;
        this.displayWordList(theme);
    },

    // 显示识字清单
    displayWordList(theme) {
        const words = ThemeWords[theme] || ThemeWords['超市'];
        const allWords = [...words.core, ...words.items, ...words.environment];

        const wordListContent = document.getElementById('wordListContent');
        wordListContent.innerHTML = '';

        allWords.slice(0, 12).forEach(wordText => {
            const [pinyin, hanzi] = wordText.split(' ');
            const wordItem = document.createElement('div');
            wordItem.className = 'word-item';
            wordItem.innerHTML = `
                <div class="word-pinyin">${pinyin}</div>
                <div class="word-hanzi">${hanzi}</div>
            `;
            wordListContent.appendChild(wordItem);
        });
    },

    // 处理重新生成
    handleRegenerate() {
        this.handleGenerate();
    },

    // 处理下载
    handleDownload() {
        const imageUrl = document.getElementById('resultImage').src;
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = `识字小报_${document.getElementById('newspaperTitle').value}_${Date.now()}.png`;
        link.click();
        Utils.showToast('开始下载图片');
    },

    // 保存到历史记录
    saveToHistory(record) {
        AppState.generationHistory.unshift(record);

        // 只保留最近20条记录
        if (AppState.generationHistory.length > 20) {
            AppState.generationHistory = AppState.generationHistory.slice(0, 20);
        }

        Utils.saveToLocalStorage('generationHistory', AppState.generationHistory);
        this.updateHistoryDisplay();
    },

    // 加载历史记录
    loadHistory() {
        const history = Utils.loadFromLocalStorage('generationHistory');
        if (history) {
            AppState.generationHistory = history;
            this.updateHistoryDisplay();
        }
    },

    // 更新历史记录显示
    updateHistoryDisplay() {
        const historyList = document.getElementById('historyList');

        if (AppState.generationHistory.length === 0) {
            historyList.innerHTML = '<p class="no-history">暂无生成记录</p>';
            return;
        }

        historyList.innerHTML = '';
        AppState.generationHistory.forEach((record, index) => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `
                <div class="history-item-title">${record.title}</div>
                <div class="history-item-theme">主题: ${record.theme}</div>
                <div class="history-item-date">${Utils.formatDate(record.date)}</div>
            `;

            historyItem.addEventListener('click', () => {
                document.getElementById('resultImage').src = record.imageUrl;
                document.getElementById('resultTitle').textContent = `历史记录: ${record.title}`;
                document.getElementById('newspaperTitle').value = record.title;
                this.displayWordList(record.theme);
                this.showResult(record.imageUrl);
            });

            historyList.appendChild(historyItem);
        });
    }
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded');

    // 检查关键元素是否存在
    const saveBtn = document.getElementById('saveApiKeyBtn');
    const apiKeyInput = document.getElementById('apiKeyInput');

    console.log('Save button found:', saveBtn !== null);
    console.log('API input found:', apiKeyInput !== null);

    if (saveBtn && apiKeyInput) {
        console.log('Initializing UIController...');
        UIController.init();
        console.log('UIController initialized');
    } else {
        console.error('Required elements not found in DOM');
    }
});

// 监听自定义主题输入
document.getElementById('customTheme').addEventListener('input', (e) => {
    UIController.handleCustomThemeInput(e);
});