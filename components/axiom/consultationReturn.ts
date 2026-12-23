import { useSyncExternalStore } from 'react';
import Router from 'next/router';
import { NBL_CONSULTATION_CASE_V2_READER_PRODUCTION as cases } from '@/lib/fchma/core/nblConsultationCaseV2ReaderProduction';
import { consultationCaseEntry, matchesConsultationEntry } from './consultationCaseEntryViews';

import { replyFor } from './consultationReplies';

export type ReadingOrigin = string | { id: string; branchId?: string } | null;
export function withConsultationOrigin(href: string, reading?: ReadingOrigin) {
  const id = typeof reading === 'string' ? reading : reading?.id;
  const branch = typeof reading === 'object' ? reading?.branchId : '';
  if (!id) return href;
  const [path, fragment] = href.split('#', 2);
  return path + (path.includes('?') ? '&' : '?') + 'fromCase=' + encodeURIComponent(id) + (branch ? '&fromBranch=' + encodeURIComponent(branch) : '') + (fragment ? '#' + fragment : '');
}

function subscribe(listener: () => void) {
  Router.events?.on('routeChangeComplete', listener);
  window.addEventListener('popstate', listener);
  return () => {
    Router.events?.off('routeChangeComplete', listener);
    window.removeEventListener('popstate', listener);
  };
}
const readOrigin = () => window.location.search;
const serverOrigin = () => undefined;
const ownReplyParam = 'fromConsultation';
const ownReplyValue = 'own';
export const ownDecisionNoteHref = '#own-decision-note';

export function ownConsultationReplyHref(path: string) {
  return `${path}?${ownReplyParam}=${ownReplyValue}${ownDecisionNoteHref}`;
}

const readOwnReply = () => new URLSearchParams(window.location.search).get(ownReplyParam) === ownReplyValue;
const serverOwnReply = () => null;

export function useOwnConsultationReply() {
  return useSyncExternalStore<boolean | null>(subscribe, readOwnReply, serverOwnReply);
}

// A public reading can accompany a link. Private answers stay in the originating form.
export function useConsultationReturn() {
  const search = useSyncExternalStore<string | undefined>(subscribe, readOrigin, serverOrigin);
  if (search === undefined) return undefined;
  const params = new URLSearchParams(search);
  const id = params.get('fromCase');
  if (!id) return null;
  const item = cases.cases.find((entry) => matchesConsultationEntry(entry, id));
  if (!item) return null;
  const entry = consultationCaseEntry(item, id);
  const branch = entry.branches.find(b => b.branchId === params.get('fromBranch'));
  const reply = replyFor(entry.entryId, branch?.branchId);
  if (!reply) return null;
  const condition = branch ? '仮の条件　' + branch.conditionJa : '確かめたいこと　' + entry.turningQuestionJa;
  const move = branch?.nextMoveJa ?? entry.doNotConcludeJa;
  const reference = ['架空の相談「' + entry.titleJa + '」', condition, move,
    '本人の選択　' + entry.personControlJa, '決める人　' + entry.authorityBoundaryJa,
    '中止・見直しの条件　' + entry.stopConditionsJa].join('\n');
  return {
    id: entry.entryId, branchId: branch?.branchId, title: entry.titleJa, reply, condition, move, reference,
    key: entry.entryId + (branch ? ':' + branch.branchId : ''),
    entry, branch,
    href: '/preview/axiom-next-nbl-v2/case-readings?case=' + encodeURIComponent(entry.entryId) + '#decision-note',
  };
}
