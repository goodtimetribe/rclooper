const fs = require('node:fs');

const tag = process.env.GITHUB_REF_NAME;
if (!tag) {
  throw new Error('GITHUB_REF_NAME is required.');
}

const semanticVersionTag = /^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9]\d*|[A-Za-z-][0-9A-Za-z-]*))*))?(?:\+([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/;
const match = semanticVersionTag.exec(tag);
if (!match) {
  throw new Error(`${tag} is not a semantic version tag of the form vMAJOR.MINOR.PATCH.`);
}

const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const version = tag.slice(1);
if (packageJson.version !== version) {
  throw new Error(`Tag ${tag} does not match package.json version ${packageJson.version}.`);
}

if (process.env.GITHUB_OUTPUT) {
  fs.appendFileSync(
    process.env.GITHUB_OUTPUT,
    `version=${version}\nprerelease=${match[4] ? 'true' : 'false'}\n`,
  );
}

console.log(`Validated ${tag} against package.json version ${packageJson.version}.`);
