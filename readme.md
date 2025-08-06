这是2024年学线前端试用期培训的作业展示平台，其实是`v0.dev`用vue+tailwind生成的。
- 项目[开发文档&接口文档](https://365.kdocs.cn/l/cb2YJd1sLKjc)
- go后端的[仓库](https://github.com/nicccce/sduonline-training-backend)
- `/public/zzy`中包含麦乐鸡交的第一次作业，这个硬编码在了页面里。
  
主要功能：
- 作为培训平台，布置作业、查看人员信息
- 作业项目托管

未来优化：
- 各个作业间需要隔离，此外上传的作业无法使用绝对路径
- 接入统一认证
- 删作业的时候增加确认删除的提示
- 上传作业时缺少`index.html`给出更明确的提示
- 提供下载源码的功能
