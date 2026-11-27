# 🎄 我的交互式 3D 圣诞树

这是 [ziy0420/christmas-tree](https://github.com/ziy0420/christmas-tree) 的个人维护项目，Fork 自 [moleculemmeng020425/christmas-tree](https://github.com/moleculemmeng020425/christmas-tree)。保留原项目的粒子圣诞树、拍立得照片、彩灯、礼物和手势交互，支持继续替换自己的照片与调整视觉效果。

技术栈：React 18、TypeScript、Vite、Three.js / React Three Fiber、MediaPipe。

## 本地启动

建议使用 Node.js 22 或 24 LTS。

Windows 用户可以双击项目根目录的 **`start.cmd`**，首次运行会安装依赖，随后自动打开浏览器。保留终端窗口，关闭窗口或按 `Ctrl+C` 可停止服务。

也可以在项目目录打开终端：

```powershell
npm.cmd ci
npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

访问 <http://127.0.0.1:5173>。如果提示端口被占用，先关闭之前的服务，或手动使用其他端口。

```powershell
# 检查代码
npm.cmd run lint

# 生成 dist/ 构建产物
npm.cmd run build

# 在本地预览构建结果
npm.cmd run preview -- --host 127.0.0.1
```

普通的树形展示和鼠标操作不需要摄像头。环境贴图、手势模型和匹配 SDK 版本的 WASM 均由本地项目提供，运行时无需再从外部站点下载。手势识别需要在浏览器中允许访问摄像头；本地使用 localhost / 127.0.0.1，部署时使用 HTTPS。

## 操作方法

| 操作 | 效果 |
| --- | --- |
| 点击 Assemble Tree / Disperse | 切换聚合成树与散开状态 |
| 鼠标拖动 / 滚轮 | 旋转视角 / 缩放 |
| 张开手掌 / 握拳 | 散开 / 聚合 |
| 手掌左右移动 | 控制水平旋转 |
| 点击 DEBUG | 显示摄像头和手部识别画面，再次点击隐藏 |

如果手势识别初始化失败或没有摄像头，仍可使用按钮和鼠标。

## 换成自己的照片

1. 将照片放入 `public/photos/`，使用 `top.jpg` 和 `1.jpg`、`2.jpg`……的文件名。
2. 打开 `src/App.tsx`，将 `TOTAL_NUMBERED_PHOTOS` 设置为实际的编号照片数量，默认是 31。
3. 推荐单张图片不超过 500 KB，使用正方形或接近正方形的照片。

当前版本中 `top.jpg` 也作为树身照片使用，树顶是纯金色立体星星。替换照片不会上传到额外的图片服务；提交到公开仓库的照片可以被其他人查看和下载。

`CONFIG` 中可以调整颜色、粒子数量、照片展示数量、彩灯与树的大小。`ornaments` 是展示的相框数量，照片会循环使用；实际照片文件数量由 `TOTAL_NUMBERED_PHOTOS` 决定。

## 代码保存和同步

- `origin`：自己的仓库 `https://github.com/ziy0420/christmas-tree.git`
- `upstream`：原项目 `https://github.com/moleculemmeng020425/christmas-tree.git`

```powershell
# 保存自己的修改并同步到 GitHub
git add .
git commit -m "Customize my Christmas tree"
git push origin main

# 查看原项目更新
git fetch upstream
git log --oneline main..upstream/main
```

`node_modules/` 和 `dist/` 不提交到 GitHub。重新下载项目后运行 `npm.cmd ci` 即可安装依赖。

## 来源与许可

原项目：[moleculemmeng020425/christmas-tree](https://github.com/moleculemmeng020425/christmas-tree)。保留原作者贡献和 Git 提交历史。

原作者 README 中的许可声明为：**“MIT License. Feel free to use and modify for your own holiday celebrations!”** 上游仓库未附独立 `LICENSE` 文件；本副本保留该声明，不替原作者另行添加版权归属。

Merry Christmas! 🎄✨
