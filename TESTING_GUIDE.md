# 🧪 Let's C Botanics - 测试指南

## 📋 前置条件

### ✅ 已完成
- [x] 落地页服务器已启动 (http://localhost:4321)
- [x] 项目依赖已安装

### ⏳ 待完成
- [ ] WordPress 本地服务已启动 (http://localhost:10011)
- [ ] WordPress 集成代码已添加
- [ ] 产品ID已验证

---

## 🚀 启动 WordPress 服务

### 步骤1: 打开 Local by Flywheel

1. 在 Windows 开始菜单搜索 "Local"
2. 或从桌面图标启动应用

### 步骤2: 启动网站

1. 在 Local 应用中找到 **"lets-c"** 站点
2. 点击 **"Start Site"** 按钮（绿色三角）
3. 等待状态灯变为绿色（约30秒）

### 步骤3: 验证服务

打开浏览器访问以下URL：
- WordPress 前台: http://localhost:10011
- WordPress 后台: http://localhost:10011/wp-admin

---

## 🔧 安装 WordPress 集成代码

### 方法1: 手动添加（推荐）

1. 打开文件: `app/public/wp-content/themes/kadence/functions.php`
2. 滚动到文件末尾
3. 复制 `wordpress-integration-code.php` 的内容（不包括 `<?php` 标签）
4. 粘贴到 functions.php 末尾
5. 保存文件

### 方法2: 使用 WordPress 后台（Code Snippets 插件）

如果安装了 Code Snippets 插件：
1. 进入: WordPress 后台 → Snippets → Add New
2. 粘贴代码
3. 标题: "Let's C Botanics - Landing Page Integration"
4. 激活代码片段

---

## ✅ 验证测试清单

### 1️⃣ 基础环境测试

#### a) 检查落地页
```
□ 访问 http://localhost:4321/
□ 页面正常加载
□ 所有组件显示正常
□ 响应式设计正常（调整浏览器窗口）
```

#### b) 检查 WordPress
```
□ 访问 http://localhost:10011
□ 网站正常显示
□ 可以登录后台
□ WooCommerce 已激活
□ Kadence 主题已激活
```

---

### 2️⃣ 产品配置验证

#### 验证产品ID（必须先做！）

访问以下URL（需要先登录 WordPress）：
```
http://localhost:10011/?letsc_verify_products=1
```

**预期结果:**
显示一个表格，列出所有产品的配置状态：

| Product ID | Expected Name | Actual Name | Status | Price |
|------------|---------------|-------------|--------|-------|
| 62 | The ONE - Energy | ... | ✓ Found | $XX.XX |
| 63 | The ONE - Focus | ... | ✓ Found | $XX.XX |
| 64 | The ONE - Calm | ... | ✓ Found | $XX.XX |
| 65 | The Roots Ritual Bundle | ... | ✓ Found | $XX.XX |

**如果产品ID不匹配:**
1. 记下实际的产品ID
2. 更新 `src/config.js` 中的产品ID：
   ```javascript
   products: {
     energy: 实际ID,
     focus: 实际ID,
     calm: 实际ID,
     bundle: 实际ID,
   }
   ```
3. Astro 开发服务器会自动重新加载

---

### 3️⃣ 购物车功能测试

#### 测试1: Bundle 自动添加
```
1. 访问: http://localhost:10011/checkout/?bundle=roots-ritual
2. 预期: 
   - 购物车自动清空
   - Bundle 产品（ID: 65）自动添加
   - 自动跳转到 Checkout 页面
3. 检查: 购物车中有 "The Roots Ritual Bundle" x1
```

#### 测试2: 单个产品添加
```
1. 访问: http://localhost:10011/?add-to-cart=62&quantity=1
2. 预期: 产品 ID 62 添加到购物车
3. 检查: 购物车显示正确
```

#### 测试3: 多个产品添加
```
1. 访问: http://localhost:10011/?add-to-cart=62,63&quantity=1
2. 预期: 产品 62 和 63 都添加到购物车
3. 检查: 购物车有两个产品
```

---

### 4️⃣ 落地页集成测试 ⭐ 最重要

#### 测试场景A: 导航栏 "Buy Now" 按钮

1. **打开落地页**
   ```
   http://localhost:4321/
   ```

2. **点击导航栏的 "Buy Now" 按钮**
   - 位置: 页面顶部右上角
   - 绿色圆角按钮

3. **预期行为:**
   - ✓ 浏览器跳转到: `http://localhost:10011/checkout`
   - ✓ WooCommerce Checkout 页面加载
   - ✓ 没有报错

4. **检查点:**
   ```
   □ URL 正确
   □ 页面加载成功
   □ Checkout 表单显示
   □ 可以添加产品到购物车
   ```

---

#### 测试场景B: Hero 主CTA按钮

1. **在落地页首屏**
   - 位置: Hero 区块中央
   - 大绿色按钮: "Try The Mist - Risk Free"

2. **点击按钮**

3. **预期行为:**
   - ✓ 跳转到: `http://localhost:10011/checkout`
   - ✓ 与导航按钮行为一致

4. **检查点:**
   ```
   □ 按钮点击响应
   □ 跳转正常
   □ 页面加载完整
   □ 无控制台错误
   ```

---

#### 测试场景C: Pricing Bundle 按钮 ⭐ 最关键

1. **滚动到 Pricing 区块**
   - 向下滚动页面
   - 找到绿色价格卡片

2. **点击 "Get My Bundle Now" 按钮**
   - 位置: 价格卡片底部
   - 大绿色渐变按钮

3. **预期行为:**
   - ✓ 跳转到: `http://localhost:10011/checkout/?bundle=roots-ritual`
   - ✓ 购物车自动清空
   - ✓ Bundle 产品自动添加
   - ✓ Checkout 页面显示 Bundle

4. **详细检查点:**
   ```
   □ URL 包含 ?bundle=roots-ritual 参数
   □ 购物车只有 Bundle 产品（其他产品已清除）
   □ 产品名称: "The Roots Ritual Bundle"
   □ 数量: 1
   □ 价格显示正确（$49.00）
   □ Checkout 表单可填写
   □ 可以进行测试购买
   ```

---

### 5️⃣ 跨浏览器测试

测试以下浏览器的所有场景：

```
□ Chrome/Edge (Windows)
□ Firefox
□ Safari (如有 Mac)
□ 移动端响应式 (开发者工具)
```

**移动端测试步骤:**
1. 打开浏览器开发者工具 (F12)
2. 切换到移动设备视图 (Ctrl+Shift+M)
3. 选择设备: iPhone 14 Pro / Samsung Galaxy
4. 重复上述所有测试场景

---

### 6️⃣ 控制台错误检查

在每个测试中，打开浏览器开发者工具：

1. 按 F12 打开开发者工具
2. 切换到 "Console" 标签
3. 点击 CTA 按钮
4. 检查是否有红色错误

**常见错误及解决方法:**

```
❌ CORS Error
   → 检查 WordPress 集成代码是否添加
   → 确认 CORS 支持已启用

❌ 404 Not Found
   → 检查 WordPress 服务是否运行
   → 确认 URL 配置正确

❌ 产品不存在
   → 运行产品验证工具
   → 更新 config.js 中的产品ID
```

---

## 🎯 性能测试

### 落地页加载速度
```
1. 打开开发者工具 → Network 标签
2. 刷新页面 (Ctrl+Shift+R)
3. 检查加载时间
   预期: < 2 秒
```

### WordPress Checkout 加载
```
1. 从落地页点击 CTA
2. 测量跳转到显示完整页面的时间
   预期: < 3 秒
```

---

## 🔍 调试工具

### Debug URL（开发环境）

#### 查看所有调试信息
```
http://localhost:10011/?letsc_debug=1
```

显示内容：
- GET 参数
- 购物车内容
- Checkout URL

#### 验证产品配置
```
http://localhost:10011/?letsc_verify_products=1
```

显示内容：
- 所有产品的配置状态
- 产品ID验证
- 价格信息

---

## 📱 移动端特定测试

### 触摸测试
```
□ 所有按钮可点击
□ 点击区域足够大
□ 没有误触问题
```

### 滚动测试
```
□ 平滑滚动
□ 固定导航正常
□ 所有内容可见
```

### 响应式布局
```
□ 文字大小适中
□ 图片自适应
□ 布局不错乱
□ CTA 按钮突出
```

---

## ✅ 最终验证清单

### 核心功能
```
□ 落地页正常访问
□ WordPress 正常访问
□ 所有产品ID正确
□ 购物车功能正常
□ Checkout 可以访问
```

### 集成功能
```
□ 导航 Buy Now 按钮 → WordPress ✓
□ Hero CTA 按钮 → WordPress ✓
□ Pricing Bundle 按钮 → WordPress + 自动添加产品 ✓
□ Bundle 参数正确处理 ✓
□ 购物车自动更新 ✓
```

### 用户体验
```
□ 页面加载快速
□ 跳转流畅
□ 无明显延迟
□ 无错误提示
□ 移动端友好
```

### 生产准备
```
□ 所有占位文字已替换
□ 产品图片已上传
□ 联系信息已更新
□ 社交媒体链接已配置
□ Facebook Pixel ID 已配置
□ Google Analytics 已配置
```

---

## 🐛 常见问题排查

### 问题1: 点击按钮没有反应
```
可能原因:
- JavaScript 错误
- URL 配置错误
- config.js 加载失败

解决方法:
1. 打开浏览器控制台 (F12)
2. 查看 Console 错误
3. 检查 config.js 语法
4. 验证 siteConfig 导入
```

### 问题2: 跳转到错误的URL
```
可能原因:
- isDevelopment 设置错误
- localSiteUrl 配置错误

解决方法:
1. 打开 src/config.js
2. 确认: isDevelopment: true
3. 确认: localSiteUrl: "http://localhost:10011"
4. 保存后等待自动重载
```

### 问题3: Bundle 没有自动添加
```
可能原因:
- WordPress 集成代码未添加
- 产品ID不存在
- WooCommerce 未激活

解决方法:
1. 检查 functions.php 是否包含集成代码
2. 访问产品验证URL
3. 确认 WooCommerce 已激活
4. 检查产品ID是否正确
```

### 问题4: WordPress 无法访问
```
可能原因:
- Local 未启动
- 端口被占用
- 服务崩溃

解决方法:
1. 打开 Local by Flywheel
2. 停止站点后重新启动
3. 检查错误日志
4. 重启 Local 应用
```

---

## 📊 测试报告模板

完成测试后，填写以下报告：

```
=== Let's C Botanics 测试报告 ===

测试日期: _____________
测试人员: _____________

【环境状态】
□ 落地页服务: 正常 / 异常
□ WordPress 服务: 正常 / 异常
□ 产品配置: 正确 / 需修改

【功能测试结果】
□ 导航 CTA: 通过 / 失败
□ Hero CTA: 通过 / 失败
□ Pricing Bundle CTA: 通过 / 失败
□ 购物车自动添加: 通过 / 失败

【浏览器兼容性】
□ Chrome: 通过 / 失败
□ Firefox: 通过 / 失败
□ Safari: 通过 / 失败
□ 移动端: 通过 / 失败

【问题记录】
1. ___________________________
2. ___________________________
3. ___________________________

【待优化项】
1. ___________________________
2. ___________________________
3. ___________________________

测试结论: 通过 / 部分通过 / 失败
```

---

## 🎓 下一步

测试通过后，继续完善：

1. **内容优化**
   - 替换占位图片
   - 优化产品描述
   - 更新联系信息

2. **性能优化**
   - 图片压缩
   - 启用缓存
   - CDN 配置

3. **分析配置**
   - 添加 Facebook Pixel
   - 配置 Google Analytics
   - 设置转化追踪

4. **准备上线**
   - 切换到生产模式
   - 配置域名
   - SSL 证书
   - 备份系统

---

**祝测试顺利！** 🚀
