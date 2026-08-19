import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "保加利亚国家";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "country_info",
    description: "返回 保加利亚（Bulgaria）的首都、人口（万）、货币、电话区号、顶级域与大洲。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Bulgaria（保加利亚）", capital: "索非亚", population_wan: 6520, currency: "BGN", phone_code: "359", tld: ".bg", continent: "欧洲" } }))(args),
  }));
}

export { apply, inject, name };
