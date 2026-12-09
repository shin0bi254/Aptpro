// Static pages share an HTTP header. Narrow its inline-script allowance to
// the actual bootstrap scripts in each exported HTML document.
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
async function protect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await protect(path);
      continue;
    }
    if (!entry.name.endsWith(".html")) continue;
    const html = await readFile(path, "utf8");
    const hashes = new Set();
    for (const [, attributes, body] of html.matchAll(
      /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
    )) {
      if (/\bsrc\s*=/.test(attributes) || !body) continue;
      hashes.add(
        "'sha256-" + createHash("sha256").update(body).digest("base64") + "'",
      );
    }
    if (!html.includes("<head>") || !hashes.size)
      throw Error("Unrecognised static page format: " + path);
    const policy =
      "script-src 'self' " +
      [...hashes].join(" ") +
      "; script-src-attr 'none'; object-src 'none'; base-uri 'none'";
    await writeFile(
      path,
      html.replace(
        "<head>",
        '<head><meta http-equiv="Content-Security-Policy" content="' +
          policy +
          '">',
      ),
    );
  }
}
await protect("out");
