# Workflow

Use this workflow to decide quickly whether a new term or emerging need deserves a dedicated site or a focused content cluster.

## Outputs

- 所有面向用户的交付内容默认使用简体中文
- 一份必填的机会网关
- 一份带分数的机会评分卡
- 一份产品一页纸
- 一份 10 页上线计划

## Fast Loop

1. Run `node /absolute/path/to/scripts/init-opportunity.mjs <slug> ["Display Name"]`.
2. 先填写 `00-gateway.md`。如果你无法清楚说出用户、场景、价格或可变现代理，以及问题本身，就停止。
3. 再填写 `01-scorecard.md`，使用来自社区、搜索行为和当前 SERP 的真实证据。
4. 应用下面的决策规则：
   - `Go`：没有硬性否决项，且总分 `>= 18`
   - `Watch`：没有硬性否决项，且总分 `13-17`
   - `Kill`：出现任一硬性否决项，或总分 `<= 12`
5. 只有当结论是 `Go` 时，才继续完成 `02-product-one-pager.md` 和 `03-launch-plan.md`。
6. 做出前 10 个页面，上线，然后执行目标站点的发布验证和线上验证。

## Evidence Checklist

- 需求信号：Reddit、X、Discord、Steam、YouTube、TikTok、支持论坛
- 搜索信号：自动补全、相关查询、搜索意图、趋势方向、关键词结构
- SERP 地图：头部结果、域名强度、内容新鲜度、意图匹配度、明显缺口
- 变现方式：广告、联盟、线索、产品加售、赞助
- 约束项：合规、版权、数据时效性、维护成本

## Default Launch Constraint

默认先发一批静态的 10 个页面，除非这个机会明确需要账号体系、用户状态或实时数据。目标是在增加 CMS、数据库或自动化之前先验证需求。

## Suggested First 10 Pages

- 1 个首页
- 2 个最高意图页
- 3 个替代方案或对比页
- 2 个解释页
- 2 个列表页或长尾页

## Folder Convention

每次运行都会创建：

```text
research/opportunities/YYYY-MM-DD-slug/
  00-gateway.md
  01-scorecard.md
  02-product-one-pager.md
  03-launch-plan.md
```
