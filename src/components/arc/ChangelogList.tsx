'use client';

import { useState } from 'react';
import { ARC_REPO_URL, ARC_VERSION, releaseGroups } from '@/lib/arc-content';

export function ChangelogList() {
  const [openRelease, setOpenRelease] = useState<string | null>(ARC_VERSION);
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

  return (
    <div className="release-list">
      {releaseGroups.map((group) => {
        const expanded = expandedGroups.has(group.version);
        const releases = expanded ? group.releases : group.releases.slice(0, 1);
        return (
          <section className="release-group" key={group.version} id={`v${group.version.replace('.', '-')}`}>
            <a className="release-anchor" href={`#v${group.version.replace('.', '-')}`} aria-label={`Jump to version ${group.version}`}>↗</a>
            <h2>Version {group.version}</h2>
            <p className="release-summary">{group.summary}</p>
            <div className="patch-list">
              {releases.map((release) => {
                const isOpen = openRelease === release.version;
                const detailId = `release-detail-${release.version.replaceAll('.', '-')}`;
                return (
                  <article className="patch-item" key={release.version}>
                    <button className="patch-trigger" type="button" aria-expanded={isOpen} aria-controls={detailId} onClick={() => setOpenRelease(isOpen ? null : release.version)}>
                      <span className="patch-version">{release.version}</span>
                      <time>{release.date}</time>
                      <span className="accordion-symbol" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                    </button>
                    <div className="patch-detail" id={detailId} hidden={!isOpen}>
                      <p>{release.summary}</p>
                      {release.features.length > 0 && <><h3>Features ({release.features.length})</h3><ul>{release.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></>}
                      {release.fixes.length > 0 && <><h3>Fixes ({release.fixes.length})</h3><ul>{release.fixes.map((fix) => <li key={fix}>{fix}</li>)}</ul></>}
                    </div>
                  </article>
                );
              })}
            </div>
            {group.releases.length > 1 && (
              <button
                className="show-more"
                type="button"
                aria-expanded={expanded}
                onClick={() => setExpandedGroups((previous) => {
                  const next = new Set(previous);
                  if (next.has(group.version)) next.delete(group.version);
                  else next.add(group.version);
                  return next;
                })}
              >
                Show {expanded ? 'less' : 'more'} <span aria-hidden="true">{expanded ? '↑' : '↓'}</span>
              </button>
            )}
          </section>
        );
      })}
      <p className="release-note">
        <a href={`${ARC_REPO_URL}/blob/main/CHANGELOG.md`} target="_blank" rel="noopener noreferrer">View the full ARC changelog on GitHub</a>
      </p>
    </div>
  );
}
