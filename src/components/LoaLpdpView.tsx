import { FormEvent, useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import {
  CHECKLIST_CATEGORY_LABELS,
  ChecklistCategoryType,
  ChecklistItem,
  UNIVERSITY_STATUS_LABELS,
  UniversityStatusType,
  UniversityTarget,
} from '../types/models';

interface LoaLpdpViewProps {
  universities: UniversityTarget[];
  checklist: ChecklistItem[];
  onAddUniversity: (input: {
    name: string;
    program: string;
    country: string;
    intake: string;
    ieltsRequired: number;
    deadline: string;
    status: UniversityStatusType;
    notes: string;
  }) => Promise<void>;
  onUpdateUniversityStatus: (id: string, status: UniversityStatusType) => void;
  onDeleteUniversity: (id: string) => void;
  onAddChecklist: (input: {
    category: ChecklistCategoryType;
    title: string;
    description: string;
    dueDate: string;
    notes: string;
  }) => Promise<void>;
  onToggleChecklist: (item: ChecklistItem) => void;
  onDeleteChecklist: (id: string) => void;
  onOpenWritingStudio: () => void;
}

const STATUS_OPTIONS: UniversityStatusType[] = [
  'riset',
  'dokumen',
  'submitted',
  'conditional',
  'unconditional',
];

export function LoaLpdpView({
  universities,
  checklist,
  onAddUniversity,
  onUpdateUniversityStatus,
  onDeleteUniversity,
  onAddChecklist,
  onToggleChecklist,
  onDeleteChecklist,
  onOpenWritingStudio,
}: LoaLpdpViewProps) {
  const [activeTab, setActiveTab] = useState<'loa' | 'checklist'>('loa');
  const [showUniForm, setShowUniForm] = useState(false);
  const [showChkForm, setShowChkForm] = useState(false);
  const [chkFilter, setChkFilter] = useState<'all' | ChecklistCategoryType>('all');

  // Uni form state
  const [uniName, setUniName] = useState('');
  const [uniProgram, setUniProgram] = useState('');
  const [uniCountry, setUniCountry] = useState('');
  const [uniIntake, setUniIntake] = useState('September 2027');
  const [uniIelts, setUniIelts] = useState('6.5');
  const [uniDeadline, setUniDeadline] = useState('');
  const [uniStatus, setUniStatus] = useState<UniversityStatusType>('riset');
  const [uniNotes, setUniNotes] = useState('');

  // Checklist form state
  const [chkCategory, setChkCategory] = useState<ChecklistCategoryType>('lpdp_doc');
  const [chkTitle, setChkTitle] = useState('');
  const [chkDesc, setChkDesc] = useState('');
  const [chkDue, setChkDue] = useState('');

  async function handleUniSubmit(e: FormEvent) {
    e.preventDefault();
    if (!uniName.trim() || !uniProgram.trim()) return;
    await onAddUniversity({
      name: uniName.trim(),
      program: uniProgram.trim(),
      country: uniCountry.trim() || 'Luar Negeri',
      intake: uniIntake.trim() || '2027',
      ieltsRequired: Number(uniIelts) || 6.5,
      deadline: uniDeadline,
      status: uniStatus,
      notes: uniNotes.trim(),
    });
    setUniName('');
    setUniProgram('');
    setUniCountry('');
    setUniDeadline('');
    setUniNotes('');
    setShowUniForm(false);
  }

  async function handleChkSubmit(e: FormEvent) {
    e.preventDefault();
    if (!chkTitle.trim()) return;
    await onAddChecklist({
      category: chkCategory,
      title: chkTitle.trim(),
      description: chkDesc.trim(),
      dueDate: chkDue,
      notes: '',
    });
    setChkTitle('');
    setChkDesc('');
    setChkDue('');
    setShowChkForm(false);
  }

  const completedChecklist = checklist.filter((c) => c.completed).length;
  const filteredChecklist = checklist.filter((c) =>
    chkFilter === 'all' ? true : c.category === chkFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
            Jalur LoA & Berkas LPDP
          </h1>
          <p className="text-sm text-[#475569] mt-0.5 tabular-nums">
            {universities.length} kampus dipantau · {completedChecklist}/{checklist.length} checklist selesai
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenWritingStudio}
            className="px-3.5 py-2 text-xs font-medium text-[#1E3A5F] bg-[#EFF6FF] rounded-lg hover:bg-[#DBEAFE] transition-colors whitespace-nowrap"
          >
            Studio Esai LPDP
          </button>
          <button
            type="button"
            onClick={() =>
              activeTab === 'loa'
                ? setShowUniForm((v) => !v)
                : setShowChkForm((v) => !v)
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49] transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{activeTab === 'loa' ? 'Tambah Kampus' : 'Tambah Checklist'}</span>
          </button>
        </div>
      </div>

      {/* Sub-view switcher */}
      <div className="inline-flex items-center gap-1 p-1 bg-[#E2E8F0]/60 rounded-lg">
        <button
          type="button"
          onClick={() => setActiveTab('loa')}
          className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
            activeTab === 'loa'
              ? 'bg-white text-[#0F172A] shadow-sm'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          Pelacak Kampus (LoA)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('checklist')}
          className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
            activeTab === 'checklist'
              ? 'bg-white text-[#0F172A] shadow-sm'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          Checklist Berkas LPDP & IELTS
        </button>
      </div>

      {activeTab === 'loa' && (
        <div className="space-y-4">
          {showUniForm && (
            <form
              onSubmit={handleUniSubmit}
              className="bg-white border border-[#CBD5E1] rounded-xl p-6 space-y-4"
            >
              <h2 className="text-base font-semibold text-[#0F172A]">Tambah Kampus Tujuan</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <label className="block">
                  <span className="text-xs font-medium text-[#334155]">Nama Universitas</span>
                  <input
                    required
                    maxLength={120}
                    value={uniName}
                    onChange={(e) => setUniName(e.target.value)}
                    placeholder="Misal: University of Melbourne"
                    className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[#334155]">Program Studi</span>
                  <input
                    required
                    maxLength={120}
                    value={uniProgram}
                    onChange={(e) => setUniProgram(e.target.value)}
                    placeholder="Misal: Master of Public Policy"
                    className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[#334155]">Negara</span>
                  <input
                    maxLength={60}
                    value={uniCountry}
                    onChange={(e) => setUniCountry(e.target.value)}
                    placeholder="Misal: Australia"
                    className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[#334155]">Intake</span>
                  <input
                    maxLength={40}
                    value={uniIntake}
                    onChange={(e) => setUniIntake(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[#334155]">Syarat IELTS Min.</span>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    max="9"
                    value={uniIelts}
                    onChange={(e) => setUniIelts(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg font-mono tabular-nums"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[#334155]">Deadline Pendaftaran</span>
                  <input
                    type="date"
                    value={uniDeadline}
                    onChange={(e) => setUniDeadline(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg font-mono tabular-nums"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[#334155]">Status Saat Ini</span>
                  <select
                    value={uniStatus}
                    onChange={(e) => setUniStatus(e.target.value as UniversityStatusType)}
                    className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {UNIVERSITY_STATUS_LABELS[s]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-xs font-medium text-[#334155]">Catatan (Opsional)</span>
                  <input
                    maxLength={400}
                    value={uniNotes}
                    onChange={(e) => setUniNotes(e.target.value)}
                    placeholder="Misal: Bisa kirim IELTS menyusul untuk Conditional LoA"
                    className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg"
                  />
                </label>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49]"
                >
                  Simpan Kampus
                </button>
                <button
                  type="button"
                  onClick={() => setShowUniForm(false)}
                  className="px-4 py-2 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
                >
                  Batal
                </button>
              </div>
            </form>
          )}

          <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
            {universities.length === 0 ? (
              <div className="p-10 text-center">
                <p className="text-sm text-[#475569] mb-3">
                  Belum ada kampus tujuan di daftar pelacakmu.
                </p>
                <button
                  type="button"
                  onClick={() => setShowUniForm(true)}
                  className="px-4 py-2 text-xs font-medium text-[#1E3A5F] bg-[#EFF6FF] rounded-lg hover:bg-[#DBEAFE]"
                >
                  Tambah Kampus Pertama
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#E2E8F0]">
                {universities.map((uni) => (
                  <div
                    key={uni.id}
                    className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs text-[#64748B] flex flex-wrap items-center gap-x-2 mb-1">
                        <span>{uni.country}</span>
                        <span aria-hidden="true">·</span>
                        <span>Intake {uni.intake}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          IELTS min. {uni.ieltsRequired.toFixed(1)}
                        </span>
                        {uni.deadline && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              Deadline {uni.deadline}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="text-sm font-semibold text-[#0F172A]">{uni.name}</h3>
                      <p className="text-xs text-[#475569] mt-0.5">{uni.program}</p>
                      {uni.notes && (
                        <p className="text-xs text-[#64748B] mt-1">{uni.notes}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={uni.status}
                        aria-label={`Status LoA ${uni.name}`}
                        onChange={(e) =>
                          onUpdateUniversityStatus(uni.id, e.target.value as UniversityStatusType)
                        }
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border bg-white ${
                          uni.status === 'unconditional'
                            ? 'border-[#047857] text-[#047857]'
                            : uni.status === 'conditional'
                            ? 'border-[#B45309] text-[#B45309]'
                            : 'border-[#CBD5E1] text-[#334155]'
                        }`}
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {UNIVERSITY_STATUS_LABELS[s]}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => onDeleteUniversity(uni.id)}
                        aria-label="Hapus kampus"
                        className="p-1.5 text-[#94A3B8] hover:text-[#B91C1C]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'checklist' && (
        <div className="space-y-4">
          {showChkForm && (
            <form
              onSubmit={handleChkSubmit}
              className="bg-white border border-[#CBD5E1] rounded-xl p-6 space-y-4"
            >
              <h2 className="text-base font-semibold text-[#0F172A]">Tambah Item Checklist</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <label className="block sm:col-span-2">
                  <span className="text-xs font-medium text-[#334155]">Judul Tugas / Dokumen</span>
                  <input
                    required
                    maxLength={120}
                    value={chkTitle}
                    onChange={(e) => setChkTitle(e.target.value)}
                    placeholder="Misal: Legalisasi transkrip nilai bahasa Inggris"
                    className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[#334155]">Kategori</span>
                  <select
                    value={chkCategory}
                    onChange={(e) => setChkCategory(e.target.value as ChecklistCategoryType)}
                    className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
                  >
                    {Object.entries(CHECKLIST_CATEGORY_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-xs font-medium text-[#334155]">Deskripsi Singkat</span>
                  <input
                    maxLength={300}
                    value={chkDesc}
                    onChange={(e) => setChkDesc(e.target.value)}
                    placeholder="Catatan format file atau tautan penting"
                    className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[#334155]">Target Selesai</span>
                  <input
                    type="date"
                    value={chkDue}
                    onChange={(e) => setChkDue(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg font-mono tabular-nums"
                  />
                </label>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49]"
                >
                  Simpan Item
                </button>
                <button
                  type="button"
                  onClick={() => setShowChkForm(false)}
                  className="px-4 py-2 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
                >
                  Batal
                </button>
              </div>
            </form>
          )}

          {/* Category Filter */}
          <div className="flex items-center gap-1 p-1 bg-[#E2E8F0]/60 rounded-lg overflow-x-auto w-fit max-w-full">
            {(
              [
                { id: 'all', label: 'Semua' },
                { id: 'ielts_prep', label: 'IELTS' },
                { id: 'lpdp_doc', label: 'Berkas LPDP' },
                { id: 'lpdp_essay', label: 'Esai & TBS' },
                { id: 'cpns_admin', label: 'CPNS' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setChkFilter(f.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  chkFilter === f.id
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
            {filteredChecklist.length === 0 ? (
              <div className="p-10 text-center">
                <p className="text-sm text-[#475569]">Belum ada item checklist di kategori ini.</p>
              </div>
            ) : (
              <div className="divide-y divide-[#E2E8F0]">
                {filteredChecklist.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 sm:p-5 flex items-start justify-between gap-4 hover:bg-[#F8FAFC] transition-colors"
                  >
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => onToggleChecklist(item)}
                        aria-label={item.completed ? 'Tandai belum selesai' : 'Tandai selesai'}
                        className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          item.completed
                            ? 'bg-[#047857] border-[#047857] text-white'
                            : 'border-[#CBD5E1] hover:border-[#1E3A5F] bg-white'
                        }`}
                      >
                        {item.completed && <Check className="w-3.5 h-3.5" />}
                      </button>
                      <div className="min-w-0">
                        <div className="text-xs text-[#64748B] flex flex-wrap items-center gap-x-2 mb-0.5">
                          <span>{CHECKLIST_CATEGORY_LABELS[item.category]}</span>
                          {item.dueDate && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">
                                Target {item.dueDate}
                              </span>
                            </>
                          )}
                        </div>
                        <p
                          className={`text-sm font-medium ${
                            item.completed ? 'line-through text-[#94A3B8]' : 'text-[#0F172A]'
                          }`}
                        >
                          {item.title}
                        </p>
                        {item.description && (
                          <p className="text-xs text-[#64748B] mt-0.5">{item.description}</p>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteChecklist(item.id)}
                      aria-label="Hapus checklist"
                      className="p-1.5 text-[#94A3B8] hover:text-[#B91C1C] shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
