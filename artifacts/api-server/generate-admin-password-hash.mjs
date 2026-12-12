import { randomBytes, scryptSync } from "node:crypto";

if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== "function") {
  throw new Error("Run this script from an interactive terminal.");
}

process.stdout.write("New admin password (input hidden): ");
process.stdin.setEncoding("utf8");
process.stdin.setRawMode(true);
process.stdin.resume();

let password = "";

process.stdin.on("data", (chunk) => {
  for (const character of chunk) {
    if (character === "\u0003") {
      process.stdin.setRawMode(false);
      process.exit(1);
    }

    if (character === "\r" || character === "\n") {
      process.stdin.setRawMode(false);
      process.stdin.pause();
      process.stdout.write("\n");
      if (!password) throw new Error("Password cannot be empty.");

      const salt = randomBytes(16).toString("hex");
      const hash = scryptSync(password, salt, 64).toString("hex");
      password = "";
      console.log(`ADMIN_PASSWORD_HASH=${salt}:${hash}`);
      return;
    }

    if (character === "\u007f" || character === "\b") {
      password = password.slice(0, -1);
    } else {
      password += character;
    }
  }
});
