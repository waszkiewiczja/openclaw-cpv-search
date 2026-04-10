import plugin from "./index.js";

describe("cpv-search plugin", () => {
  it("registers the tool and command", () => {
    const tools: Array<{ name?: string }> = [];
    const commands: Array<{ name?: string }> = [];

    plugin.register({
      id: "cpv-search",
      name: "CPV Search",
      source: "test",
      registrationMode: "full",
      config: {},
      runtime: {} as never,
      logger: { info() {}, warn() {}, error() {}, debug() {} },
      registerTool(tool: unknown) {
        tools.push(tool as { name?: string });
      },
      registerCommand(command: unknown) {
        commands.push(command as { name?: string });
      },
      registerHook() {},
      registerHttpRoute() {},
      registerChannel() {},
      registerGatewayMethod() {},
      registerCli() {},
      registerCliBackend() {},
      registerService() {},
      registerReload() {},
      registerNodeHostCommand() {},
      registerSecurityAuditCollector() {},
      registerConfigMigration() {},
      registerAutoEnableProbe() {},
      registerProvider() {},
      registerSpeechProvider() {},
      registerRealtimeTranscriptionProvider() {},
      registerRealtimeVoiceProvider() {},
      registerMediaUnderstandingProvider() {},
      registerImageGenerationProvider() {},
      registerMusicGenerationProvider() {},
      registerVideoGenerationProvider() {},
      registerWebFetchProvider() {},
      registerWebSearchProvider() {},
      registerInteractiveHandler() {},
      onConversationBindingResolved() {},
      registerContextEngine() {},
      registerCompactionProvider() {},
      registerMemoryCapability() {},
      registerMemoryPromptSection() {},
      registerMemoryPromptSupplement() {},
      registerMemoryCorpusSupplement() {},
      registerMemoryFlushPlan() {},
      registerMemoryRuntime() {},
      registerMemoryEmbeddingProvider() {},
      resolvePath(input: string) {
        return input;
      },
      on() {},
    } as never);

    expect(tools.map((tool) => tool.name)).toContain("search_cpv");
    expect(commands.map((command) => command.name)).toContain("cpv");
  });
});
