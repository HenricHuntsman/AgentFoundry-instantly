const assert = require('node:assert/strict');
const { test } = require('node:test');
const { mkdtemp, rm } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { simpleGit } = require('simple-git');

test('Git client initializes and inspects an offline temporary repository', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'agentfoundry-git-'));
  try {
    const git = simpleGit(dir);
    await git.init();
    assert.equal(await git.checkIsRepo(), true);
    assert.equal((await git.status()).isClean(), true);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
