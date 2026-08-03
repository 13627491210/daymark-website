# 慢记官网

独立静态官网，不会覆盖 Flutter 的 `web/` 启动入口。

## 本地预览

在项目根目录运行：

```bash
python3 -m http.server 4173 --directory website
```

然后访问 <http://127.0.0.1:4173/>。

## 部署

`website/` 不依赖构建工具，可以直接部署到任意静态托管服务。发布商店链接确定后，可在 `index.html` 的下载章节中接入正式地址。
