import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  ChecklistCategoryType,
  ChecklistItem,
  clampStr,
  FIELD_LIMITS,
  PracticeLinkType,
  PracticeTrackType,
  PriorityType,
  safeIsoDate,
  StudyModeType,
  TimeSlotType,
  TrackType,
  UniversityStatusType,
  UserProfile,
  WritingKindType,
} from '../types/models';
import {
  buildRecommendedChecklist,
  buildRecommendedSchedule,
  buildRecommendedUniversities,
  defaultProfileDates,
} from '../data/starterData';

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

export async function ensureUserProfile(
  uid: string,
  displayName: string
): Promise<void> {
  const path = `users/${uid}`;
  const dates = defaultProfileDates();
  const payload = {
    ownerId: uid,
    displayName: clampStr(displayName || 'Pejuang Beasiswa', FIELD_LIMITS.displayName) || 'Pejuang Beasiswa',
    ieltsTargetDate: dates.ieltsTargetDate,
    lpdpTargetDate: dates.lpdpTargetDate,
    loaTargetDate: dates.loaTargetDate,
    cpnsTargetDate: dates.cpnsTargetDate,
    dailyHours: 3.5,
    targetIeltsBand: 6.5,
    studyMode: 'seimbang' as StudyModeType,
    initialized: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'users', uid), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateUserProfile(
  uid: string,
  updates: Pick<
    UserProfile,
    | 'displayName'
    | 'ieltsTargetDate'
    | 'lpdpTargetDate'
    | 'loaTargetDate'
    | 'cpnsTargetDate'
    | 'dailyHours'
    | 'targetIeltsBand'
    | 'studyMode'
    | 'initialized'
  >
): Promise<void> {
  const path = `users/${uid}`;
  const dates = defaultProfileDates();
  const payload = {
    displayName: clampStr(updates.displayName || 'Pejuang Beasiswa', FIELD_LIMITS.displayName) || 'Pejuang Beasiswa',
    ieltsTargetDate: safeIsoDate(updates.ieltsTargetDate, dates.ieltsTargetDate),
    lpdpTargetDate: safeIsoDate(updates.lpdpTargetDate, dates.lpdpTargetDate),
    loaTargetDate: safeIsoDate(updates.loaTargetDate, dates.loaTargetDate),
    cpnsTargetDate: safeIsoDate(updates.cpnsTargetDate, dates.cpnsTargetDate),
    dailyHours: Math.min(12, Math.max(0.5, Number(updates.dailyHours) || 3.5)),
    targetIeltsBand: Math.min(9.0, Math.max(4.0, Number(updates.targetIeltsBand) || 6.5)),
    studyMode: updates.studyMode,
    initialized: Boolean(updates.initialized),
    updatedAt: serverTimestamp(),
  };
  try {
    await updateDoc(doc(db, 'users', uid), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function seedStarterWorkspace(
  uid: string,
  profile: UserProfile,
  options: { replaceScheduleOnly?: boolean } = {}
): Promise<void> {
  const path = `users/${uid}`;
  try {
    const batch = writeBatch(db);

    if (options.replaceScheduleOnly) {
      const existingSnap = await getDocs(
        query(
          collection(db, 'users', uid, 'tasks'),
          where('ownerId', '==', uid),
          limit(100)
        )
      );
      existingSnap.forEach((docSnap) => {
        batch.delete(docSnap.ref);
      });
    }

    // Always ensure parent profile exists with initialized=true
    const profileRef = doc(db, 'users', uid);
    if (!profile.createdAt) {
      batch.set(profileRef, {
        ownerId: uid,
        displayName: clampStr(profile.displayName || 'Pejuang Beasiswa', FIELD_LIMITS.displayName) || 'Pejuang Beasiswa',
        ieltsTargetDate: safeIsoDate(profile.ieltsTargetDate, defaultProfileDates().ieltsTargetDate),
        lpdpTargetDate: safeIsoDate(profile.lpdpTargetDate, defaultProfileDates().lpdpTargetDate),
        loaTargetDate: safeIsoDate(profile.loaTargetDate, defaultProfileDates().loaTargetDate),
        cpnsTargetDate: safeIsoDate(profile.cpnsTargetDate, defaultProfileDates().cpnsTargetDate),
        dailyHours: Math.min(12, Math.max(0.5, Number(profile.dailyHours) || 3.5)),
        targetIeltsBand: Math.min(9.0, Math.max(4.0, Number(profile.targetIeltsBand) || 6.5)),
        studyMode: profile.studyMode,
        initialized: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      batch.update(profileRef, {
        studyMode: profile.studyMode,
        dailyHours: Math.min(12, Math.max(0.5, Number(profile.dailyHours) || 3.5)),
        targetIeltsBand: Math.min(9.0, Math.max(4.0, Number(profile.targetIeltsBand) || 6.5)),
        ieltsTargetDate: safeIsoDate(profile.ieltsTargetDate, defaultProfileDates().ieltsTargetDate),
        lpdpTargetDate: safeIsoDate(profile.lpdpTargetDate, defaultProfileDates().lpdpTargetDate),
        loaTargetDate: safeIsoDate(profile.loaTargetDate, defaultProfileDates().loaTargetDate),
        cpnsTargetDate: safeIsoDate(profile.cpnsTargetDate, defaultProfileDates().cpnsTargetDate),
        initialized: true,
        updatedAt: serverTimestamp(),
      });
    }

    const scheduleTemplates = buildRecommendedSchedule(profile.studyMode);
    scheduleTemplates.forEach((task) => {
      const taskId = makeDocId('task');
      batch.set(doc(db, 'users', uid, 'tasks', taskId), {
        ownerId: uid,
        title: clampStr(task.title, FIELD_LIMITS.title),
        track: task.track,
        dayOfWeek: task.dayOfWeek,
        timeSlot: task.timeSlot,
        durationMinutes: task.durationMinutes,
        priority: task.priority,
        notes: clampStr(task.notes, FIELD_LIMITS.notes),
        completed: false,
        weekNumber: 1,
        practiceTrack: task.practiceTrack,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    if (!options.replaceScheduleOnly) {
      const uniTemplates = buildRecommendedUniversities(profile.loaTargetDate);
      uniTemplates.forEach((uni) => {
        const uniId = makeDocId('uni');
        batch.set(doc(db, 'users', uid, 'universities', uniId), {
          ownerId: uid,
          name: clampStr(uni.name, FIELD_LIMITS.title),
          program: clampStr(uni.program, FIELD_LIMITS.title),
          country: clampStr(uni.country, FIELD_LIMITS.country),
          intake: clampStr(uni.intake, FIELD_LIMITS.intake),
          ieltsRequired: uni.ieltsRequired,
          deadline: safeIsoDate(uni.deadline, ''),
          status: uni.status,
          notes: clampStr(uni.notes, FIELD_LIMITS.notes),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });

      const checklistTemplates = buildRecommendedChecklist(
        profile.ieltsTargetDate,
        profile.lpdpTargetDate
      );
      checklistTemplates.forEach((item) => {
        const itemId = makeDocId('chk');
        batch.set(doc(db, 'users', uid, 'checklist', itemId), {
          ownerId: uid,
          category: item.category,
          title: clampStr(item.title, FIELD_LIMITS.title),
          description: clampStr(item.description, FIELD_LIMITS.description),
          completed: false,
          dueDate: safeIsoDate(item.dueDate, ''),
          notes: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function createScheduleTask(
  uid: string,
  input: {
    title: string;
    track: TrackType;
    dayOfWeek: number;
    timeSlot: TimeSlotType;
    durationMinutes: number;
    priority: PriorityType;
    notes: string;
    weekNumber?: number;
    practiceTrack?: PracticeLinkType;
  }
): Promise<void> {
  const id = makeDocId('task');
  const path = `users/${uid}/tasks/${id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'tasks', id), {
      ownerId: uid,
      title: clampStr(input.title, FIELD_LIMITS.title) || 'Sesi Belajar',
      track: input.track,
      dayOfWeek: Math.min(7, Math.max(1, Math.round(input.dayOfWeek))),
      timeSlot: input.timeSlot,
      durationMinutes: Math.min(360, Math.max(5, Math.round(input.durationMinutes))),
      priority: input.priority,
      notes: clampStr(input.notes, FIELD_LIMITS.notes),
      completed: false,
      weekNumber: Math.min(52, Math.max(1, Math.round(input.weekNumber ?? 1))),
      practiceTrack: input.practiceTrack ?? 'none',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function toggleTaskCompleted(
  uid: string,
  taskId: string,
  completed: boolean
): Promise<void> {
  const path = `users/${uid}/tasks/${taskId}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'tasks', taskId), {
      completed,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteScheduleTask(uid: string, taskId: string): Promise<void> {
  const path = `users/${uid}/tasks/${taskId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'tasks', taskId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createUniversityTarget(
  uid: string,
  input: {
    name: string;
    program: string;
    country: string;
    intake: string;
    ieltsRequired: number;
    deadline: string;
    status: UniversityStatusType;
    notes: string;
  }
): Promise<void> {
  const id = makeDocId('uni');
  const path = `users/${uid}/universities/${id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'universities', id), {
      ownerId: uid,
      name: clampStr(input.name, FIELD_LIMITS.title) || 'Universitas Target',
      program: clampStr(input.program, FIELD_LIMITS.title) || 'Program Magister',
      country: clampStr(input.country, FIELD_LIMITS.country) || 'Luar Negeri',
      intake: clampStr(input.intake, FIELD_LIMITS.intake) || '2027',
      ieltsRequired: Math.min(9.0, Math.max(0, Number(input.ieltsRequired) || 6.5)),
      deadline: safeIsoDate(input.deadline, ''),
      status: input.status,
      notes: clampStr(input.notes, FIELD_LIMITS.notes),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateUniversityStatus(
  uid: string,
  universityId: string,
  status: UniversityStatusType
): Promise<void> {
  const path = `users/${uid}/universities/${universityId}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'universities', universityId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteUniversityTarget(
  uid: string,
  universityId: string
): Promise<void> {
  const path = `users/${uid}/universities/${universityId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'universities', universityId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createChecklistItem(
  uid: string,
  input: {
    category: ChecklistCategoryType;
    title: string;
    description: string;
    dueDate: string;
    notes: string;
  }
): Promise<void> {
  const id = makeDocId('chk');
  const path = `users/${uid}/checklist/${id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'checklist', id), {
      ownerId: uid,
      category: input.category,
      title: clampStr(input.title, FIELD_LIMITS.title) || 'Item Checklist',
      description: clampStr(input.description, FIELD_LIMITS.description),
      completed: false,
      dueDate: safeIsoDate(input.dueDate, ''),
      notes: clampStr(input.notes, FIELD_LIMITS.notes),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function toggleChecklistCompleted(
  uid: string,
  item: ChecklistItem
): Promise<void> {
  const path = `users/${uid}/checklist/${item.id}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'checklist', item.id), {
      completed: !item.completed,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteChecklistItem(
  uid: string,
  itemId: string
): Promise<void> {
  const path = `users/${uid}/checklist/${itemId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'checklist', itemId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function recordPracticeSession(
  uid: string,
  input: {
    track: PracticeTrackType;
    category: string;
    score: number;
    maxScore: number;
    correctCount: number;
    totalCount: number;
    durationSeconds: number;
  }
): Promise<void> {
  const id = makeDocId('ses');
  const path = `users/${uid}/sessions/${id}`;
  const totalCount = Math.min(200, Math.max(1, Math.round(input.totalCount)));
  const correctCount = Math.min(totalCount, Math.max(0, Math.round(input.correctCount)));
  const maxScore = Math.min(1000, Math.max(1, Math.round(input.maxScore)));
  const score = Math.min(maxScore, Math.max(0, Math.round(input.score)));
  try {
    await setDoc(doc(db, 'users', uid, 'sessions', id), {
      ownerId: uid,
      track: input.track,
      category: clampStr(input.category, FIELD_LIMITS.category) || 'Latihan',
      score,
      maxScore,
      correctCount,
      totalCount,
      durationSeconds: Math.min(18000, Math.max(0, Math.round(input.durationSeconds))),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deletePracticeSession(
  uid: string,
  sessionId: string
): Promise<void> {
  const path = `users/${uid}/sessions/${sessionId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'sessions', sessionId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveWritingDraft(
  uid: string,
  input: {
    id?: string;
    kind: WritingKindType;
    promptTitle: string;
    content: string;
    wordCount: number;
    rubricChecks: number;
    estimatedBand: number;
  }
): Promise<string> {
  const isUpdate = Boolean(input.id);
  const id = input.id || makeDocId('wri');
  const path = `users/${uid}/writings/${id}`;
  try {
    if (isUpdate) {
      await updateDoc(doc(db, 'users', uid, 'writings', id), {
        promptTitle: clampStr(input.promptTitle, FIELD_LIMITS.promptTitle) || 'Draf Tulisan',
        content: input.content.slice(0, FIELD_LIMITS.content),
        wordCount: Math.min(5000, Math.max(0, Math.round(input.wordCount))),
        rubricChecks: Math.min(20, Math.max(0, Math.round(input.rubricChecks))),
        estimatedBand: Math.min(9.0, Math.max(0, Number(input.estimatedBand) || 0)),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'users', uid, 'writings', id), {
        ownerId: uid,
        kind: input.kind,
        promptTitle: clampStr(input.promptTitle, FIELD_LIMITS.promptTitle) || 'Draf Tulisan',
        content: input.content.slice(0, FIELD_LIMITS.content),
        wordCount: Math.min(5000, Math.max(0, Math.round(input.wordCount))),
        rubricChecks: Math.min(20, Math.max(0, Math.round(input.rubricChecks))),
        estimatedBand: Math.min(9.0, Math.max(0, Number(input.estimatedBand) || 0)),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(
      error,
      isUpdate ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function deleteWritingDraft(uid: string, writingId: string): Promise<void> {
  const path = `users/${uid}/writings/${writingId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'writings', writingId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
