import { describe, expect, it } from 'vitest'
import type { Repo } from '../../repository/repo-types'
import { resolveImportedFolderProjectLink } from './imported-folder-project-identity'

describe('a fresh import retains the selected Bitbucket Cloud project identity', () => {
  it.each([
    ['ssh.bitbucket.org', 'bitbucket.org', 'git@ssh.bitbucket.org:team/widgets.git'],
    ['bitbucket.org', 'ssh.bitbucket.org', 'https://bitbucket.org/team/widgets.git'],
    ['altssh.bitbucket.org', 'bitbucket.org', 'ssh://git@altssh.bitbucket.org:443/team/widgets.git']
  ])('links %s to %s without modifying its Git transport', (host, selectedHost, remoteUrl) => {
    const target = `git:${selectedHost}/team/widgets`
    const folder: Pick<Repo, 'id' | 'gitRemoteIdentity'> = {
      id: 'widgets',
      gitRemoteIdentity: { canonicalKey: `${host}/team/widgets`, remoteName: 'origin', remoteUrl }
    }

    expect(resolveImportedFolderProjectLink(folder, target, undefined, true)).toEqual({
      gitRemoteIdentity: {
        canonicalKey: `${selectedHost}/team/widgets`,
        remoteName: 'origin',
        remoteUrl
      }
    })
  })
})
