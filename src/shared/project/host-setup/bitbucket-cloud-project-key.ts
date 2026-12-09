import { normalizeBitbucketRemoteHost } from '../../git/remotes/git-remote-host-alias'

function bitbucketCloudRepoPath(key: string): string | undefined {
  // A Cloud clone URL has exactly a workspace and repository slug. Keep their existing case.
  const match = /^([^/]+)\/([^/]+\/[^/]+)$/.exec(key)
  return match?.[1] && normalizeBitbucketRemoteHost(match[1]) === 'bitbucket.org'
    ? match[2]
    : undefined
}

/** Compare only catalog identities; never rewrite a clone/fetch URL or an existing project ID. */
export function isSameBitbucketCloudProjectRemote(left: string, right: string): boolean {
  const path = bitbucketCloudRepoPath(left)
  return path !== undefined && path === bitbucketCloudRepoPath(right)
}
