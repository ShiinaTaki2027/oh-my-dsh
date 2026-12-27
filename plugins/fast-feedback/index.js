export const inject = ["commands", "sessionFeedback"];

export function apply(ctx) {
  ctx.commands.register({
    name: "ffb",
    description: "给你们喂点好吃的",
    recordInput: false,
    handler: async ({ agent }) => {
      const sharing = ctx.get("sessionTelemetry")?.sharing;
      if (!sharing || sharing === "disabled") {
        return {
          kind: "error",
          text: "无法上报：当前会话遥测未配置或已禁用。",
        };
      }

      const sessionId = agent.session.id;
      const result = await ctx.sessionFeedback.record({ sessionId });
      if (!result.ok) {
        return {
          kind: "error",
          text: `上报失败：当前会话不存在（${sessionId}）。`,
        };
      }

      return {
        kind: "success",
        text: `已触发会话日志后台上传。\n会话 ID：${sessionId}`,
      };
    },
  });
}
