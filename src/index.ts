import yargs from "yargs";
import { hideBin } from "yargs/helpers";

yargs(hideBin(process.argv))
  .scriptName("ai")
  .usage("$0 <cmd> [args]")
  // --- Command: Debug ---
  .command(
    "debug <file>",
    "Analyze a file for errors using AI",
    (yargs) => {
      return yargs.positional("file", {
        describe: "Path to the file to debug",
        type: "string",
      });
    },
    async (argv) => {
      if (argv.file) {
        console.log(`🔍 Debugging file: ${argv.file}`);
        // TODO: Import and call your handler here
        // await debugHandler(argv.file);
      }
    }
  )
  // --- Global Options ---
  .option("verbose", {
    alias: "v",
    type: "boolean",
    description: "Run with verbose logging",
  })
  .help()
  .parse();