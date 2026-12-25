在共享 Cloudflare D1 数据库执行一次 inquiries.sql。两个 Vercel 项目仅在 Production 设置 CF_ACCOUNT_ID、CF_D1_DATABASE_ID、CF_D1_TOKEN（账户 D1 Edit 令牌），重新部署。不要提交令牌。
提交时间为 UTC。核对记录数量可在 D1 Console 运行 SELECT site, count(*) FROM inquiries GROUP BY site;
未配置时保留通知逻辑。写入失败仍尝试通知，日志记录 Inquiry archive failed 和编号。仅归档成功也接受询盘。外部聊天不在表单记录内。
