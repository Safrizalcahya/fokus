import { useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  limit,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from './lib/firebase';
import {
  createChecklistItem,
  createScheduleTask,
  createUniversityTarget,
  deleteChecklistItem,
  deletePracticeSession,
  deleteScheduleTask,
  deleteUniversityTarget,
  deleteWritingDraft,
  ensureUserProfile,
  recordPracticeSession,
  saveWritingDraft,
  seedStarterWorkspace,
  toggleChecklistCompleted,
  toggleTaskCompleted,
  updateUniversityStatus,
  updateUserProfile,
} from './lib/firestoreService';
import {
  ChecklistItem,
  PracticeLinkType,
  PracticeSession,
  ScheduleTask,
  UniversityTarget,
  UserProfile,
  WritingDraft,
} from './types/models';
import { defaultProfileDates } from './data/starterData';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LandingAuthView } from './components/LandingAuthView';
import { ActiveTimerTask, FocusTimerBar } from './components/FocusTimerBar';
import { NavSection, OverviewView } from './components/OverviewView';
import { ScheduleView } from './components/ScheduleView';
import { LoaLpdpView } from './components/LoaLpdpView';
import { PracticeLabView } from './components/PracticeLabView';
import { ProgressHistoryView } from './components/ProgressHistoryView';

const NAV_ITEMS: { id: NavSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard },
  { id: 'schedule', label: 'Jadwal & Target', icon: CalendarDays },
  { id: 'loa', label: 'LoA & LPDP', icon: GraduationCap },
  { id: 'practice', label: 'Lab Latihan', icon: BookOpen },
  { id: 'history', label: 'Riwayat Skor', icon: BarChart3 },
];

function WorkspaceApp() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [section, setSection] = useState<NavSection>('overview');
  const [practiceTabLink, setPracticeTabLink] = useState<PracticeLinkType>('none');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTimerTask, setActiveTimerTask] = useState<ActiveTimerTask | null>(null);

  // Synced Firestore data
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [tasks, setTasks] = useState<ScheduleTask[]>([]);
  const [universities, setUniversities] = useState<UniversityTarget[]>([]);
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [sessions, setSessions] = useState<PracticeSession[]>([]);
  const [writings, setWritings] = useState<WritingDraft[]>([]);
  const [initializing, setInitializing] = useState(false);
  const [runtimeNotice, setRuntimeNotice] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (!nextUser) {
        setProfile(null);
        setTasks([]);
        setUniversities([]);
        setChecklist([]);
        setSessions([]);
        setWritings([]);
      }
    });
    return unsubscribe;
  }, []);

  const uid = user?.uid;

  useEffect(() => {
    if (!authReady || !uid) return;

    const userRef = doc(db, 'users', uid);
    const unsubProfile = onSnapshot(
      userRef,
      (snap) => {
        if (snap.exists()) {
          setProfile(snap.data() as UserProfile);
        } else {
          const fallbackDates = defaultProfileDates();
          setProfile({
            ownerId: uid,
            displayName: user?.displayName || 'Pejuang Beasiswa',
            ...fallbackDates,
            dailyHours: 3.5,
            targetIeltsBand: 6.5,
            studyMode: 'seimbang',
            initialized: false,
          });
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, `users/${uid}`);
      }
    );

    const tasksQ = query(
      collection(db, 'users', uid, 'tasks'),
      where('ownerId', '==', uid),
      limit(100)
    );
    const unsubTasks = onSnapshot(
      tasksQ,
      (snap) => {
        const list: ScheduleTask[] = [];
        snap.forEach((d) => list.push({ id: d.id, ...(d.data() as Omit<ScheduleTask, 'id'>) }));
        setTasks(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, `users/${uid}/tasks`);
      }
    );

    const uniQ = query(
      collection(db, 'users', uid, 'universities'),
      where('ownerId', '==', uid),
      limit(50)
    );
    const unsubUni = onSnapshot(
      uniQ,
      (snap) => {
        const list: UniversityTarget[] = [];
        snap.forEach((d) =>
          list.push({ id: d.id, ...(d.data() as Omit<UniversityTarget, 'id'>) })
        );
        setUniversities(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, `users/${uid}/universities`);
      }
    );

    const chkQ = query(
      collection(db, 'users', uid, 'checklist'),
      where('ownerId', '==', uid),
      limit(80)
    );
    const unsubChk = onSnapshot(
      chkQ,
      (snap) => {
        const list: ChecklistItem[] = [];
        snap.forEach((d) =>
          list.push({ id: d.id, ...(d.data() as Omit<ChecklistItem, 'id'>) })
        );
        setChecklist(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, `users/${uid}/checklist`);
      }
    );

    const sesQ = query(
      collection(db, 'users', uid, 'sessions'),
      where('ownerId', '==', uid),
      limit(100)
    );
    const unsubSes = onSnapshot(
      sesQ,
      (snap) => {
        const list: PracticeSession[] = [];
        snap.forEach((d) =>
          list.push({ id: d.id, ...(d.data() as Omit<PracticeSession, 'id'>) })
        );
        list.sort((a, b) => {
          const ta = a.createdAt?.toMillis() ?? 0;
          const tb = b.createdAt?.toMillis() ?? 0;
          return tb - ta;
        });
        setSessions(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, `users/${uid}/sessions`);
      }
    );

    const wriQ = query(
      collection(db, 'users', uid, 'writings'),
      where('ownerId', '==', uid),
      limit(50)
    );
    const unsubWri = onSnapshot(
      wriQ,
      (snap) => {
        const list: WritingDraft[] = [];
        snap.forEach((d) =>
          list.push({ id: d.id, ...(d.data() as Omit<WritingDraft, 'id'>) })
        );
        setWritings(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, `users/${uid}/writings`);
      }
    );

    return () => {
      unsubProfile();
      unsubTasks();
      unsubUni();
      unsubChk();
      unsubSes();
      unsubWri();
    };
  }, [authReady, uid]);

  async function handleSignIn() {
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthError('Gagal masuk dengan Google. Pastikan pop-up diizinkan lalu coba lagi.');
    } finally {
      setSigningIn(false);
    }
  }

  async function handleSignOut() {
    await signOut(auth);
  }

  function showNotice(msg: string) {
    setRuntimeNotice(msg);
    window.setTimeout(() => setRuntimeNotice(null), 3000);
  }

  async function ensureParentProfileExists(): Promise<void> {
    if (!uid || !profile) return;
    if (!profile.createdAt) {
      await ensureUserProfile(uid, profile.displayName);
    }
  }

  function handleNavigate(next: NavSection, practiceLink?: PracticeLinkType) {
    setSection(next);
    if (practiceLink) {
      setPracticeTabLink(practiceLink);
    } else if (next !== 'practice') {
      setPracticeTabLink('none');
    }
    setMobileMenuOpen(false);
  }

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#F6F8FA] flex items-center justify-center">
        <p className="text-sm text-[#475569]">Memuat ruang belajar...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <LandingAuthView
        onSignIn={() => void handleSignIn()}
        signingIn={signingIn}
        authError={authError}
      />
    );
  }

  const activeProfile: UserProfile = profile || {
    ownerId: user.uid,
    displayName: user.displayName || 'Pejuang Beasiswa',
    ...defaultProfileDates(),
    dailyHours: 3.5,
    targetIeltsBand: 6.5,
    studyMode: 'seimbang',
    initialized: false,
  };

  const currentNavLabel = NAV_ITEMS.find((n) => n.id === section)?.label ?? 'Ringkasan';

  return (
    <div className="min-h-screen bg-[#F6F8FA] text-[#0F172A] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-[240px] shrink-0 flex-col bg-white border-r border-[#E2E8F0] sticky top-0 h-screen">
        <div className="h-16 px-6 flex items-center border-b border-[#E2E8F0]">
          <span className="text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap">
            JalurFokus
          </span>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#EFF6FF] text-[#1E3A5F]'
                    : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#E2E8F0] space-y-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#1E3A5F] text-white flex items-center justify-center text-xs font-semibold shrink-0">
              {(activeProfile.displayName || 'U').slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#0F172A] truncate">
                {activeProfile.displayName}
              </p>
              <p className="text-[11px] text-[#64748B] truncate">Akun tersinkron</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#475569] rounded-lg hover:bg-[#F1F5F9] hover:text-[#0F172A] transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0F172A]/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-64 max-w-[80vw] bg-white h-full border-r border-[#E2E8F0] flex flex-col z-10">
            <div className="h-16 px-5 flex items-center justify-between border-b border-[#E2E8F0]">
              <span className="text-lg font-bold text-[#0F172A]">JalurFokus</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Tutup menu"
                className="p-2 text-[#475569]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                      active
                        ? 'bg-[#EFF6FF] text-[#1E3A5F]'
                        : 'text-[#475569] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-4 border-t border-[#E2E8F0]">
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#475569] rounded-lg hover:bg-[#F1F5F9]"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="h-14 sm:h-16 bg-white border-b border-[#E2E8F0] px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka navigasi"
              className="lg:hidden p-2 -ml-2 text-[#475569] hover:text-[#0F172A]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-sm text-[#64748B] truncate whitespace-nowrap">
              <span className="hidden sm:inline">JalurFokus / </span>
              <span className="font-semibold text-[#0F172A]">{currentNavLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {runtimeNotice && (
              <span className="hidden md:inline text-xs font-medium text-[#047857]">
                {runtimeNotice}
              </span>
            )}
            <button
              type="button"
              onClick={() => handleNavigate('practice', 'ielts')}
              className="px-3.5 py-2 text-xs font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49] transition-colors whitespace-nowrap shrink-0"
            >
              Latihan Cepat
            </button>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8 pb-24">
          {section === 'overview' && (
            <OverviewView
              profile={activeProfile}
              tasks={tasks}
              universities={universities}
              checklist={checklist}
              sessions={sessions}
              initializing={initializing}
              onInitializeStarter={async () => {
                setInitializing(true);
                try {
                  await seedStarterWorkspace(user.uid, activeProfile);
                  showNotice('Jadwal & checklist rekomendasi dimuat');
                } finally {
                  setInitializing(false);
                }
              }}
              onToggleTask={(task) => void toggleTaskCompleted(user.uid, task.id, !task.completed)}
              onStartTimer={(t) => setActiveTimerTask(t)}
              onNavigate={handleNavigate}
            />
          )}

          {section === 'schedule' && (
            <ScheduleView
              profile={activeProfile}
              tasks={tasks}
              onSaveProfile={async (next) => {
                if (!profile?.createdAt) {
                  await ensureUserProfile(user.uid, next.displayName);
                }
                await updateUserProfile(user.uid, next);
                showNotice('Target tanggal disimpan');
              }}
              onRegenerateSchedule={async (next) => {
                await seedStarterWorkspace(user.uid, next, { replaceScheduleOnly: true });
                showNotice('Jadwal disusun ulang');
              }}
              onAddTask={async (input) => {
                await ensureParentProfileExists();
                await createScheduleTask(user.uid, input);
                showNotice('Blok jadwal ditambahkan');
              }}
              onToggleTask={(task) => void toggleTaskCompleted(user.uid, task.id, !task.completed)}
              onDeleteTask={(taskId) => void deleteScheduleTask(user.uid, taskId)}
              onStartTimer={(t) => setActiveTimerTask(t)}
              onOpenPractice={(link) => handleNavigate('practice', link)}
            />
          )}

          {section === 'loa' && (
            <LoaLpdpView
              universities={universities}
              checklist={checklist}
              onAddUniversity={async (input) => {
                await ensureParentProfileExists();
                await createUniversityTarget(user.uid, input);
                showNotice('Kampus target ditambahkan');
              }}
              onUpdateUniversityStatus={(id, status) =>
                void updateUniversityStatus(user.uid, id, status)
              }
              onDeleteUniversity={(id) => void deleteUniversityTarget(user.uid, id)}
              onAddChecklist={async (input) => {
                await ensureParentProfileExists();
                await createChecklistItem(user.uid, input);
                showNotice('Item checklist ditambahkan');
              }}
              onToggleChecklist={(item) => void toggleChecklistCompleted(user.uid, item)}
              onDeleteChecklist={(id) => void deleteChecklistItem(user.uid, id)}
              onOpenWritingStudio={() => handleNavigate('practice', 'writing')}
            />
          )}

          {section === 'practice' && (
            <PracticeLabView
              initialTab={practiceTabLink}
              writings={writings}
              onRecordSession={async (input) => {
                await ensureParentProfileExists();
                await recordPracticeSession(user.uid, input);
                showNotice('Hasil latihan tersimpan');
              }}
              onSaveWriting={async (input) => {
                await ensureParentProfileExists();
                const id = await saveWritingDraft(user.uid, input);
                showNotice('Draf tulisan tersimpan');
                return id;
              }}
              onDeleteWriting={(id) => void deleteWritingDraft(user.uid, id)}
            />
          )}

          {section === 'history' && (
            <ProgressHistoryView
              sessions={sessions}
              onDeleteSession={(id) => void deletePracticeSession(user.uid, id)}
              onStartPractice={() => handleNavigate('practice', 'ielts')}
            />
          )}
        </main>
      </div>

      {/* Persistent Focus Timer */}
      <FocusTimerBar task={activeTimerTask} onClose={() => setActiveTimerTask(null)} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <WorkspaceApp />
    </ErrorBoundary>
  );
}
