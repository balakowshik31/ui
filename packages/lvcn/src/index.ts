#!/usr/bin/env node
import { Command } from "commander"
import { init } from "./commands/init"
import { add } from "./commands/add"
import { apply } from "./commands/apply"
import { preset, present } from "./commands/present"
import { version } from "../package.json"

const program = new Command()
  .name("lvcn-ui")
  .description("Initialize and manage Expo, NativeWind, and Uniwind projects")
  .version(version)

program.addCommand(init)
program.addCommand(add)
program.addCommand(apply)
program.addCommand(preset)
program.addCommand(present, { hidden: true })

program.parse(process.argv)
