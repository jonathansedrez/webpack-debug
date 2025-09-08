class CssDebugPlugin {
  apply(compiler) {
    // Compiler-level hooks
    compiler.hooks.beforeRun.tap("CssDebugPlugin", () => {
      console.log("\n\n[CssDebugPlugin] beforeRun → Build is about to start");
    });

    compiler.hooks.run.tap("CssDebugPlugin", () => {
      console.log("[CssDebugPlugin] run → Compilation is starting");
    });

    compiler.hooks.done.tap("CssDebugPlugin", (stats) => {
      console.log("[CssDebugPlugin] done → Build finished", stats.hash);
    });

    compiler.hooks.failed.tap("CssDebugPlugin", (error) => {
      console.error("[CssDebugPlugin] failed → Build failed", error);
    });

    // Compilation-level hooks
    compiler.hooks.compilation.tap("CssDebugPlugin", (compilation) => {
      console.log("[CssDebugPlugin] compilation → Compilation started");

      compilation.hooks.buildModule.tap("CssDebugPlugin", (module) => {
        console.log(
          "[CssDebugPlugin] buildModule → Module is being built:",
          module.resource
        );
      });

      compilation.hooks.succeedModule.tap("CssDebugPlugin", (module) => {
        console.log(
          "[CssDebugPlugin] succeedModule → Module built successfully:",
          module.resource
        );
      });

      compilation.hooks.seal.tap("CssDebugPlugin", () => {
        console.log(
          "[CssDebugPlugin] seal → Compilation is sealing (modules finished)"
        );
      });

      compilation.hooks.processAssets.tap(
        {
          name: "CssDebugPlugin",
          stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_SUMMARIZE,
        },
        (assets) => {
          console.log(
            "[CssDebugPlugin] processAssets → Assets are being processed:",
            Object.keys(assets),
            "\n\n"
          );
        }
      );
    });
  }
}

module.exports = CssDebugPlugin;
