import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AspectRatio,
  BlindBoxMode,
  composePrompt,
  ENGINES,
  findItem,
  getCompatiblePoses,
  MadnessLevel,
  PromptCardData,
  QUICK_PROP_IDS,
  rerollCardEngine,
  rollMultiStyleBatch,
  rollSelection,
  SLOT_META,
  SlotKey,
  SlotSelection,
  VOCAB_MAP,
} from './data/vocab';
import { GalleryItem, groupUnboxBatches, PAIR_GROUP, SAMPLE_ITEMS, UnboxBatch } from './data/samples';
import {
  ApiSettings,
  loadFavorites,
  loadGeneratedItems,
  loadSettings,
  loadTheme,
  putGeneratedItems,
  saveFavorites,
  saveSettings,
  saveTheme,
} from './utils/storage';
import { copyToClipboard } from './utils/clipboard';
import { BounceCards } from './components/BounceCards';
import { MasonryGallery } from './components/MasonryGallery';
import { StackDeck } from './components/StackDeck';
import { ApiDrawer, QueueJob } from './components/ApiDrawer';
import { LightboxModal } from './components/LightboxModal';
import {
  IconCheck,
  IconClose,
  IconCopy,
  IconDice,
  IconGrid,
  IconLayers,
  IconLock,
  IconSliders,
  IconSpark,
  IconStack,
  IconTheme,
} from './components/Icons';

const INITIAL_SELECTION: SlotSelection = SAMPLE_ITEMS[0].selection;

const EMPTY_LOCKS: Record<SlotKey, boolean> = {
  engine: false,
  prop: false,
  mutation: false,
  camera: false,
  pose: false,
  palette: false,
};

interface PendingRequest {
  jobId: string;
  titleZh: string;
  prompt: string;
  selection: SlotSelection;
  tags: string[];
  cardId?: string;
  multiGroupId?: string;
  multiGroupLabel?: string;
  engineLabel?: string;
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [settings, setSettings] = useState<ApiSettings>(() => loadSettings());
  const [selection, setSelection] = useState<SlotSelection>(INITIAL_SELECTION);
  const [locks, setLocks] = useState<Record<SlotKey, boolean>>(EMPTY_LOCKS);
  const [manualPrompt, setManualPrompt] = useState<string | null>(SAMPLE_ITEMS[0].prompt);
  const [openPickerSlot, setOpenPickerSlot] = useState<SlotKey | null>(null);
  const [pickerCategory, setPickerCategory] = useState<string>('all');
  const [pickerQuery, setPickerQuery] = useState<string>('');

  const [blindMode, setBlindMode] = useState<BlindBoxMode>('same-prop');
  const [blindCards, setBlindCards] = useState<PromptCardData[]>([]);
  const [selectedBlindIds, setSelectedBlindIds] = useState<Set<string>>(new Set());
  const [cardJobMap, setCardJobMap] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [generatedItems, setGeneratedItems] = useState<GalleryItem[]>([]);
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set(loadFavorites()));
  const [activeBatchId, setActiveBatchId] = useState<string>(PAIR_GROUP);
  const [galleryView, setGalleryView] = useState<'masonry' | 'stack'>('masonry');
  const [galleryFilter, setGalleryFilter] = useState<string>(() =>
    window.location.hash === '#pairs' ? PAIR_GROUP : window.location.hash === '#catpacks' ? 'astro-cat' : 'all'
  );

  useEffect(() => {
    let frame = 0;
    const openCollection = () => {
      const { hash } = window.location;
      if (hash !== '#catpacks' && hash !== '#pairs') return;
      setActiveBatchId(hash === '#pairs' ? PAIR_GROUP : 'sample-multi-catpacks');
      setGalleryFilter(hash === '#pairs' ? PAIR_GROUP : 'astro-cat');
      setGalleryView('masonry');
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => document.getElementById('gallery')?.scrollIntoView());
    };
    openCollection();
    window.addEventListener('hashchange', openCollection);
    window.addEventListener('pageshow', openCollection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pageshow', openCollection);
      window.removeEventListener('hashchange', openCollection);
    };
  }, []);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [jobs, setJobs] = useState<QueueJob[]>([]);
  const [nowTick, setNowTick] = useState<number>(() => Date.now());

  const pendingQueueRef = useRef<PendingRequest[]>([]);
  const runningCountRef = useRef(0);
  const settingsRef = useRef(settings);
  const jobPayloadMapRef = useRef<Map<string, PendingRequest>>(new Map());
  const multiGroupDoneCountRef = useRef<Map<string, number>>(new Map());
  const apiBtnRef = useRef<HTMLButtonElement>(null);
  const blindSectionRef = useRef<HTMLDivElement>(null);
  const bounceAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    loadGeneratedItems().then((list) => {
      if (list.length) {
        setGeneratedItems(list);
      }
    });
  }, []);

  useEffect(() => {
    const hasRunning = jobs.some((j) => j.status === 'running');
    if (!hasRunning) return;
    const timer = window.setInterval(() => setNowTick(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [jobs]);

  useEffect(() => {
    setPickerCategory('all');
    setPickerQuery('');
  }, [openPickerSlot]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const built = useMemo(() => composePrompt(selection), [selection]);
  const activePrompt = manualPrompt !== null ? manualPrompt : built.prompt;

  const allItems = useMemo(() => [...generatedItems, ...SAMPLE_ITEMS], [generatedItems]);
  const unboxBatches = useMemo(() => groupUnboxBatches(allItems), [allItems]);

  const jobsById = useMemo(() => {
    const map = new Map<string, QueueJob>();
    for (const j of jobs) map.set(j.id, j);
    return map;
  }, [jobs]);

  const engineCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of allItems) {
      const id = item.selection.engine;
      counts.set(id, (counts.get(id) || 0) + 1);
    }
    return counts;
  }, [allItems]);

  const filteredItems = useMemo(() => {
    if (galleryFilter === PAIR_GROUP) return allItems.filter(i => i.multiGroupId === PAIR_GROUP);
    if (galleryFilter === 'all') return allItems;
    if (galleryFilter === 'astro-cat') {
      return allItems.filter((i) => i.selection.prop === 'astro-cat' && !i.selection.customProp.trim());
    }
    if (galleryFilter === 'fav') return allItems.filter((i) => favorites.has(i.id));
    if (galleryFilter === 'generated') return allItems.filter((i) => i.source === 'generated');
    return allItems.filter((i) => i.selection.engine === galleryFilter);
  }, [allItems, favorites, galleryFilter]);

  const toggleFav = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveFavorites(Array.from(next));
      return next;
    });
  }, []);

  const markFav = useCallback((id: string, fav: boolean) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (fav) next.add(id);
      else next.delete(id);
      saveFavorites(Array.from(next));
      return next;
    });
  }, []);

  const applyBlindBatch = useCallback((batch: PromptCardData[], toastMsg?: string) => {
    setBlindCards(batch);
    setSelectedBlindIds(new Set(batch.map((c) => c.id)));
    setCardJobMap({});
    if (toastMsg) showToast(toastMsg);
  }, [showToast]);

  const handleRollAll = () => {
    setSelection((cur) => rollSelection(cur, locks, cur.madness));
    setManualPrompt(null);
  };

  const handleRollOneSlot = (key: SlotKey) => {
    const tempLocks: Record<SlotKey, boolean> = {
      engine: true,
      prop: true,
      mutation: true,
      camera: true,
      pose: true,
      palette: true,
      [key]: false,
    };
    if (key === 'camera') tempLocks.pose = false;
    setSelection((cur) => {
      const clearedCustom = key === 'prop' ? { ...cur, customProp: '' } : cur;
      return rollSelection(clearedCustom, tempLocks, cur.madness);
    });
    setManualPrompt(null);
  };

  const handleSelectSlotOption = (key: SlotKey, id: string) => {
    setSelection((cur) => {
      const next = { ...cur, [key]: id };
      if (key === 'prop') next.customProp = '';
      if (key === 'camera') {
        const compat = getCompatiblePoses(id);
        if (!compat.some((p) => p.id === next.pose)) {
          next.pose = compat[0].id;
        }
      }
      return next;
    });
    setManualPrompt(null);
    setOpenPickerSlot(null);
  };

  const handleQuickPickProp = (propId: string) => {
    const nextSel: SlotSelection = { ...selection, prop: propId, customProp: '' };
    setSelection(nextSel);
    setManualPrompt(null);
    const propItem = findItem('prop', propId);
    if (blindCards.length > 0 && blindMode === 'same-prop') {
      const nextBatch = rollMultiStyleBatch(nextSel, locks, 'same-prop', 6);
      applyBlindBatch(nextBatch, `已切换「${propItem.label}」并刷新 6 种不同风格`);
    } else {
      showToast(`已装入灵感物件「${propItem.label}」`);
    }
  };

  const handleRollBlindBox = (overrideMode?: BlindBoxMode, scrollToPanel = false) => {
    const mode = overrideMode ?? blindMode;
    if (overrideMode) setBlindMode(overrideMode);
    const batch = rollMultiStyleBatch(selection, locks, mode, 6);
    const propLabel = selection.customProp.trim() || findItem('prop', selection.prop).label;
    applyBlindBatch(
      batch,
      mode === 'same-prop'
        ? `已为「${propLabel}」分配 6 种互不重复画风`
        : '已摇出 6 组不同物件 × 6 种不同画风'
    );
    if (scrollToPanel) {
      window.setTimeout(() => {
        blindSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }
  };

  const handleToggleBlindSelect = (cardId: string) => {
    setSelectedBlindIds((prev) => {
      const next = new Set(prev);
      if (next.has(cardId)) next.delete(cardId);
      else next.add(cardId);
      return next;
    });
  };

  const handleSwapBlindCardEngine = (cardId: string) => {
    setBlindCards((prev) => {
      const others = new Set(prev.filter((c) => c.id !== cardId).map((c) => c.selection.engine));
      return prev.map((c) => (c.id === cardId ? rerollCardEngine(c, others, locks) : c));
    });
    setCardJobMap((prev) => {
      if (!prev[cardId]) return prev;
      const copy = { ...prev };
      delete copy[cardId];
      return copy;
    });
  };

  const handleCopyText = async (text: string, id: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1600);
      showToast('已复制完整 Niji 8 Prompt');
    } else {
      showToast('复制失败，请手动选中文本框复制');
    }
  };

  const handleLoadSelection = useCallback(
    (sel: SlotSelection, label?: string, prompt?: string) => {
      setSelection({ ...sel });
      setManualPrompt(prompt ?? null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(label ? `已装入「${label}」词槽` : '已装回摇词器，可锁槽继续变体');
    },
    [showToast]
  );

  // Real BBLABU direct generation queue (<= 3 concurrency, 300s timeout, zero automatic loop retry)
  const pumpQueue = useCallback(() => {
    const cfg = settingsRef.current;
    while (runningCountRef.current < cfg.maxConcurrency && pendingQueueRef.current.length > 0) {
      const req = pendingQueueRef.current.shift()!;
      runningCountRef.current += 1;
      const startedAt = Date.now();

      setJobs((prev) =>
        prev.map((j) => (j.id === req.jobId ? { ...j, status: 'running', startedAt, error: undefined } : j))
      );

      (async () => {
        const ctrl = new AbortController();
        const timeoutId = window.setTimeout(() => ctrl.abort(), 300_000);
        try {
          const resp = await fetch(cfg.baseUrl, {
            method: 'POST',
            signal: ctrl.signal,
            headers: {
              Authorization: `Bearer ${cfg.apiKey}`,
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              model: cfg.model,
              prompt: req.prompt,
              n: 1,
              response_format: cfg.responseFormat,
            }),
          });
          window.clearTimeout(timeoutId);
          if (!resp.ok) {
            const errTxt = await resp.text().catch(() => '');
            throw new Error(`HTTP ${resp.status} ${errTxt.slice(0, 140)}`);
          }
          const json = await resp.json();
          const dataArr: { url?: string; b64_json?: string }[] = Array.isArray(json.data) ? json.data : [];
          if (!dataArr.length) {
            throw new Error('接口返回成功但未包含图片数据');
          }

          const batchId = `gen-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
          const engineLabel = req.engineLabel || findItem('engine', req.selection.engine).label;
          const shortLabel = req.multiGroupId
            ? engineLabel.slice(0, 10)
            : req.titleZh.split('×')[0].trim().slice(0, 10) || '新出图';
          const created = Date.now();
          const newItems: GalleryItem[] = dataArr
            .map((entry, idx) => {
              const imgSrc = entry.b64_json
                ? `data:image/png;base64,${entry.b64_json}`
                : entry.url || '';
              if (!imgSrc) return null;
              return {
                id: `${batchId}-${idx + 1}`,
                batchId,
                batchLabel: shortLabel,
                multiGroupId: req.multiGroupId,
                multiGroupLabel: req.multiGroupLabel,
                engineLabel,
                titleZh: `${req.titleZh} #${idx + 1}`,
                imageUrl: imgSrc,
                prompt: req.prompt,
                selection: req.selection,
                tags: req.tags,
                source: 'generated' as const,
                createdAt: created + idx,
              };
            })
            .filter(Boolean) as GalleryItem[];

          if (!newItems.length) {
            throw new Error('未解析出有效图片地址或 Base64');
          }

          await putGeneratedItems(newItems);
          setGeneratedItems((prev) => [...newItems, ...prev]);

          if (req.multiGroupId) {
            const prevDone = multiGroupDoneCountRef.current.get(req.multiGroupId) || 0;
            const nextDone = prevDone + 1;
            multiGroupDoneCountRef.current.set(req.multiGroupId, nextDone);
            setActiveBatchId(nextDone >= 2 ? req.multiGroupId : batchId);
          } else {
            setActiveBatchId(batchId);
          }

          const elapsedSec = Math.round((Date.now() - startedAt) / 1000);
          setJobs((prev) =>
            prev.map((j) =>
              j.id === req.jobId
                ? {
                    ...j,
                    status: 'done',
                    elapsedSec,
                    imageCount: newItems.length,
                    coverUrl: newItems[0].imageUrl,
                    resultBatchId: batchId,
                  }
                : j
            )
          );
          showToast(
            req.multiGroupId
              ? `「${engineLabel}」完成，已汇入多风格同屏开盒台！`
              : `「${shortLabel}」4 连出图完成，已送入开盒台！`
          );
        } catch (err: unknown) {
          window.clearTimeout(timeoutId);
          const elapsedSec = Math.round((Date.now() - startedAt) / 1000);
          const message =
            err instanceof DOMException && err.name === 'AbortError'
              ? '等待超过 300 秒主动中止（上游扣费需以平台账单为准）'
              : err instanceof Error
                ? err.message
                : '网络中断或跨域失败';
          setJobs((prev) =>
            prev.map((j) => (j.id === req.jobId ? { ...j, status: 'error', elapsedSec, error: message } : j))
          );
        } finally {
          runningCountRef.current = Math.max(0, runningCountRef.current - 1);
          pumpQueue();
        }
      })();
    }
  }, [showToast]);

  const enqueueGeneration = useCallback(
    (payload: {
      titleZh: string;
      prompt: string;
      selection: SlotSelection;
      tags: string[];
      cardId?: string;
      engineLabel?: string;
    }) => {
      if (!settingsRef.current.apiKey.trim()) {
        setDrawerOpen(true);
        showToast('请先在右侧抽屉填入你的 BBLABU API Key');
        return;
      }
      const jobId = `job-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const req: PendingRequest = { jobId, ...payload };
      jobPayloadMapRef.current.set(jobId, req);
      pendingQueueRef.current.push(req);
      setJobs((prev) => [
        {
          id: jobId,
          titleZh: payload.titleZh,
          prompt: payload.prompt,
          status: 'queued',
          cardId: payload.cardId,
          engineLabel: payload.engineLabel,
        },
        ...prev,
      ]);
      if (payload.cardId) {
        setCardJobMap((prev) => ({ ...prev, [payload.cardId!]: jobId }));
      }
      showToast(`已加入生图队列（并发上限 ${settingsRef.current.maxConcurrency}）`);
      pumpQueue();
    },
    [pumpQueue, showToast]
  );

  const enqueueMultiStyleBatch = useCallback(
    (cards: PromptCardData[]) => {
      if (!cards.length) {
        showToast('请先至少勾选 1 张风格卡');
        return;
      }
      if (!settingsRef.current.apiKey.trim()) {
        setDrawerOpen(true);
        showToast('请先在右侧抽屉填入你的 BBLABU API Key（已保留当前风格选择）');
        return;
      }
      const multiGroupId = `multi-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const firstProp = cards[0].propLabel.slice(0, 8);
      const multiGroupLabel = blindMode === 'same-prop' ? `多风 · ${firstProp}` : `多风 · ${cards.length}盲盒`;

      const newQueueJobs: QueueJob[] = [];
      const newCardMap: Record<string, string> = {};

      cards.forEach((card, idx) => {
        const jobId = `job-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`;
        const req: PendingRequest = {
          jobId,
          titleZh: card.titleZh,
          prompt: card.prompt,
          selection: { ...card.selection },
          tags: card.tags,
          cardId: card.id,
          multiGroupId,
          multiGroupLabel,
          engineLabel: card.engineLabel,
        };
        jobPayloadMapRef.current.set(jobId, req);
        pendingQueueRef.current.push(req);
        newQueueJobs.push({
          id: jobId,
          titleZh: card.titleZh,
          prompt: card.prompt,
          status: 'queued',
          cardId: card.id,
          multiGroupId,
          engineLabel: card.engineLabel,
        });
        newCardMap[card.id] = jobId;
      });

      setJobs((prev) => [...newQueueJobs, ...prev]);
      setCardJobMap((prev) => ({ ...prev, ...newCardMap }));
      showToast(`已一键加入 ${cards.length} 种不同风格生图任务（并发上限 ${settingsRef.current.maxConcurrency}）`);
      pumpQueue();
    },
    [blindMode, pumpQueue, showToast]
  );

  const handleRetryJob = useCallback(
    (jobId: string) => {
      const orig = jobPayloadMapRef.current.get(jobId);
      if (!orig) return;
      setJobs((prev) =>
        prev.map((j) => (j.id === jobId ? { ...j, status: 'queued', error: undefined, retried: true } : j))
      );
      pendingQueueRef.current.push(orig);
      pumpQueue();
    },
    [pumpQueue]
  );

  const activeJobsCount = jobs.filter((j) => j.status === 'queued' || j.status === 'running').length;

  const selectedBlindCards = useMemo(
    () => blindCards.filter((c) => selectedBlindIds.has(c.id)),
    [blindCards, selectedBlindIds]
  );

  const blindProgress = useMemo(() => {
    const linked = blindCards.map((c) => jobsById.get(cardJobMap[c.id] || '')).filter(Boolean) as QueueJob[];
    if (!linked.length) return null;
    const done = linked.filter((j) => j.status === 'done').length;
    const running = linked.filter((j) => j.status === 'running' || j.status === 'queued').length;
    const failed = linked.filter((j) => j.status === 'error').length;
    return { total: linked.length, done, running, failed };
  }, [blindCards, cardJobMap, jobsById]);

  const pickerRawOptions = useMemo(() => {
    if (!openPickerSlot) return [];
    return openPickerSlot === 'pose' ? getCompatiblePoses(selection.camera) : VOCAB_MAP[openPickerSlot];
  }, [openPickerSlot, selection.camera]);

  const pickerCategories = useMemo(() => {
    const map = new Map<string, number>();
    for (const opt of pickerRawOptions) {
      if (opt.category) {
        map.set(opt.category, (map.get(opt.category) || 0) + 1);
      }
    }
    return Array.from(map.entries());
  }, [pickerRawOptions]);

  const pickerFilteredOptions = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    return pickerRawOptions.filter((opt) => {
      if (pickerCategory !== 'all' && opt.category !== pickerCategory) return false;
      if (!q) return true;
      return (
        opt.label.toLowerCase().includes(q) ||
        (opt.sublabel || '').toLowerCase().includes(q) ||
        (opt.category || '').toLowerCase().includes(q) ||
        opt.prompt.toLowerCase().includes(q)
      );
    });
  }, [pickerRawOptions, pickerCategory, pickerQuery]);

  const quickProps = useMemo(() => QUICK_PROP_IDS.map((id) => findItem('prop', id)), []);

  useEffect(() => {
    if (!openPickerSlot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPickerSlot(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openPickerSlot]);

  const currentPropLabel = selection.customProp.trim() || findItem('prop', selection.prop).label;
  const estWaves = Math.max(1, Math.ceil(selectedBlindCards.length / settings.maxConcurrency));

  return (
    <div className="app-shell">
      {/* 顶栏 */}
      <header className="top-bar">
        <div className="top-bar-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              N8
            </span>
            <div>
              <div className="brand-name">NIJI ALCHEMY</div>
              <div className="brand-sub">12 跨界画风 × 100 脑洞物件 · 视觉炼金抽卡台</div>
            </div>
          </div>

          <div className="top-actions">
            <button
              ref={apiBtnRef}
              type="button"
              className={`pill-btn ${settings.apiKey ? 'is-ready' : ''}`}
              onClick={() => setDrawerOpen(true)}
            >
              <span className={`status-dot ${settings.apiKey ? 'online' : ''}`} />
              <IconSliders size={14} />
              <span>
                {activeJobsCount > 0
                  ? `队列 ${activeJobsCount}/${settings.maxConcurrency}`
                  : settings.apiKey
                    ? 'API 已就绪'
                    : 'API 设置'}
              </span>
            </button>

            <button
              type="button"
              className="icon-circle"
              aria-label={theme === 'dark' ? '切换浅色画廊主题' : '切换深色实验室主题'}
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            >
              <IconTheme size={16} dark={theme === 'dark'} />
            </button>
          </div>
        </div>
      </header>

      <main className="main-wrap">
        {/* 第一屏：6 维想词抽卡台 */}
        <section className="panel slot-machine" aria-label="6 维想词抽卡台">
          <div className="slot-toolbar">
            <div className="slot-primary-btns">
              <button type="button" className="btn-primary btn-lg" onClick={handleRollAll}>
                <IconDice size={17} />
                摇一摇组合
              </button>
              <button
                type="button"
                className="btn-secondary btn-lg"
                onClick={() => handleRollBlindBox(undefined, true)}
              >
                <IconLayers size={16} />
                摇 6 种不同风格
              </button>
              <button type="button" className="btn-ghost" onClick={() => {
                setGalleryFilter(PAIR_GROUP);
                setGalleryView('masonry');
                setActiveBatchId(PAIR_GROUP);
                document.getElementById('gallery')?.scrollIntoView();
              }}>
                <IconGrid size={16} />看双图精选
              </button>
            </div>

            <div className="slot-tuning">
              <div className="seg-group" role="radiogroup" aria-label="脑洞疯狂度">
                {(
                  [
                    ['editorial', '克制大片'],
                    ['high-contrast', '高能反差'],
                    ['absurd', '极致荒诞'],
                  ] as [MadnessLevel, string][]
                ).map(([lvl, label]) => (
                  <button
                    key={lvl}
                    type="button"
                    role="radio"
                    aria-checked={selection.madness === lvl}
                    className={`seg-btn ${selection.madness === lvl ? 'active' : ''}`}
                    onClick={() => {
                      setSelection((s) => ({ ...s, madness: lvl }));
                      setManualPrompt(null);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="seg-group" role="radiogroup" aria-label="输出画幅">
                {(['3:4', '2:3', '1:1', '16:9'] as AspectRatio[]).map((ar) => (
                  <button
                    key={ar}
                    type="button"
                    role="radio"
                    aria-checked={selection.aspect === ar}
                    className={`seg-btn ${selection.aspect === ar ? 'active' : ''}`}
                    onClick={() => {
                      setSelection((s) => ({ ...s, aspect: ar }));
                      setManualPrompt(null);
                    }}
                  >
                    {ar}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 随时手输自定义物件 + 热门脑洞词速点 */}
          <div className="custom-prop-row">
            <label htmlFor="customPropInput" className="custom-prop-label">
              随时注入新物件
            </label>
            <input
              id="customPropInput"
              type="text"
              className="custom-prop-input"
              value={selection.customProp}
              onChange={(e) => {
                setSelection((s) => ({ ...s, customProp: e.target.value }));
                setManualPrompt(null);
              }}
              placeholder="输入任意脑洞物体（如：宇航猫包 / 珍珠奶茶反应釜 / 悬浮麻将桌 / 柯基机甲），留空则使用 100 词池…"
            />
            {selection.customProp && (
              <button
                type="button"
                className="btn-ghost btn-sm"
                onClick={() => {
                  setSelection((s) => ({ ...s, customProp: '' }));
                  setManualPrompt(null);
                }}
              >
                清除
              </button>
            )}
          </div>

          <div className="quick-props-row" aria-label="热门脑洞灵感物件快捷挑选">
            <span className="quick-props-label">热门脑洞</span>
            <div className="quick-props-list">
              {quickProps.map((item) => {
                const isActive = !selection.customProp.trim() && selection.prop === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`quick-prop-chip ${isActive ? 'active' : ''}`}
                    onClick={() => handleQuickPickProp(item.id)}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                className="quick-prop-chip is-more"
                onClick={() => setOpenPickerSlot('prop')}
              >
                浏览全部 100 个物件
              </button>
            </div>
          </div>

          {/* 6 维词槽网格 */}
          <div className="slot-grid">
            {SLOT_META.map(({ key, title, badge }) => {
              const item = findItem(key, selection[key]);
              const isLocked = locks[key];
              const isCustomOverride = key === 'prop' && selection.customProp.trim().length > 0;
              return (
                <div key={key} className={`slot-card ${isLocked ? 'is-locked' : ''}`}>
                  <div className="slot-card-top">
                    <span className="slot-card-label">
                      {title}
                      <span className="slot-badge">{badge}</span>
                    </span>
                    <div className="slot-card-btns">
                      <button
                        type="button"
                        className={`slot-mini-btn ${isLocked ? 'is-locked' : ''}`}
                        aria-label={isLocked ? `解锁${title}` : `锁定${title}`}
                        aria-pressed={isLocked}
                        onClick={() => setLocks((l) => ({ ...l, [key]: !l[key] }))}
                      >
                        <IconLock size={14} locked={isLocked} />
                      </button>
                      <button
                        type="button"
                        className="slot-mini-btn"
                        aria-label={`仅重摇${title}`}
                        onClick={() => handleRollOneSlot(key)}
                      >
                        <IconDice size={14} />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="slot-value-btn"
                    onClick={() => setOpenPickerSlot(key)}
                    aria-label={`手动挑选${title}候选词，当前为 ${isCustomOverride ? selection.customProp : item.label}`}
                  >
                    <div className="slot-value-main">
                      {key === 'engine' && item.accent && (
                        <span className="style-dot" style={{ background: item.accent }} aria-hidden="true" />
                      )}
                      <span>{isCustomOverride ? `自定义：${selection.customProp}` : item.label}</span>
                    </div>
                    {item.swatches ? (
                      <div className="swatch-row" aria-hidden="true">
                        {item.swatches.map((hex) => (
                          <span key={hex} className="swatch-dot" style={{ background: hex }} />
                        ))}
                      </div>
                    ) : (
                      <div className="slot-value-sub">
                        {isCustomOverride
                          ? '已覆盖内置物件池 · 点此切回预设'
                          : item.sublabel || item.category || '点此展开手选'}
                      </div>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* 实时组装 Prompt 输出台 */}
          <div className="output-deck">
            <div className="output-head">
              <div>
                <span className="eyebrow">LIVE ALCHEMY RECIPE</span>
                <div className="output-title">{built.titleZh}</div>
              </div>
              <div className="output-actions">
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => handleCopyText(activePrompt, 'main-prompt')}
                >
                  {copiedId === 'main-prompt' ? <IconCheck size={15} /> : <IconCopy size={15} />}
                  {copiedId === 'main-prompt' ? '已复制' : '复制 Prompt'}
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() =>
                    enqueueGeneration({
                      titleZh: built.titleZh,
                      prompt: activePrompt,
                      selection: { ...selection },
                      tags: built.tags,
                      engineLabel: built.engineLabel,
                    })
                  }
                >
                  <IconSpark size={15} />
                  立即生成 4 连图
                </button>
              </div>
            </div>

            <textarea
              className="prompt-editor"
              aria-label="完整英文 Niji 8 Prompt（可直接微调）"
              rows={4}
              value={activePrompt}
              onChange={(e) => setManualPrompt(e.target.value)}
            />
          </div>

          {/* 按需展开：多风格并发盲盒池（强制 6 种不同风格，支持勾选 + 一键并发抽） */}
          {blindCards.length > 0 && (
            <div className="blind-box-wrap" ref={blindSectionRef}>
              <div className="blind-head">
                <div>
                  <span className="eyebrow">MULTI-STYLE BLIND BOX · 6 种互不重复画风</span>
                  <h3>
                    {blindMode === 'same-prop'
                      ? `「${currentPropLabel}」× 6 种跨界画风同时抽`
                      : '6 个不同脑洞物件 × 6 种跨界画风同时抽'}
                  </h3>
                </div>

                <div className="blind-head-actions">
                  <div className="seg-group" role="radiogroup" aria-label="多风格盲盒模式">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={blindMode === 'same-prop'}
                      className={`seg-btn ${blindMode === 'same-prop' ? 'active' : ''}`}
                      onClick={() => handleRollBlindBox('same-prop')}
                    >
                      同物撞 6 风
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={blindMode === 'full-random'}
                      className={`seg-btn ${blindMode === 'full-random' ? 'active' : ''}`}
                      onClick={() => handleRollBlindBox('full-random')}
                    >
                      6 盲盒全随机
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn-ghost btn-sm"
                    onClick={() => setSelectedBlindIds(new Set(blindCards.map((c) => c.id)))}
                  >
                    全选 6
                  </button>
                  <button
                    type="button"
                    className="btn-ghost btn-sm"
                    onClick={() => setSelectedBlindIds(new Set(blindCards.slice(0, 3).map((c) => c.id)))}
                  >
                    只选前 3
                  </button>
                  <button type="button" className="btn-secondary btn-sm" onClick={() => handleRollBlindBox()}>
                    <IconDice size={14} />
                    换 6 种风格
                  </button>
                  <button
                    type="button"
                    className="btn-primary btn-sm"
                    disabled={selectedBlindCards.length === 0}
                    onClick={() => enqueueMultiStyleBatch(selectedBlindCards)}
                  >
                    <IconSpark size={14} />
                    一键并发抽 {selectedBlindCards.length} 种风格
                  </button>
                  <button type="button" className="btn-ghost btn-sm" onClick={() => setBlindCards([])}>
                    收起
                  </button>
                </div>
              </div>

              <div className="blind-toolbar-meta">
                <span>
                  已选 <strong>{selectedBlindCards.length}</strong> 种风格 · 发起{' '}
                  <strong>{selectedBlindCards.length}</strong> 次 MJ 生图（按并发上限 {settings.maxConcurrency}{' '}
                  约分 {estWaves} 批，约 {estWaves * 2} 分钟）· 出图后主开盒台自动汇总为多风同屏封面
                </span>
                {blindProgress && (
                  <span className="blind-progress-pill">
                    本批进度：完成 {blindProgress.done}/{blindProgress.total}
                    {blindProgress.running > 0 ? ` · 进行中 ${blindProgress.running}` : ''}
                    {blindProgress.failed > 0 ? ` · 中断 ${blindProgress.failed}` : ''}
                  </span>
                )}
              </div>

              <div className="blind-grid">
                {blindCards.map((card) => {
                  const isChecked = selectedBlindIds.has(card.id);
                  const linkedJobId = cardJobMap[card.id];
                  const job = linkedJobId ? jobsById.get(linkedJobId) : undefined;
                  const liveSec =
                    job?.status === 'running' && job.startedAt
                      ? Math.max(0, Math.round((nowTick - job.startedAt) / 1000))
                      : job?.elapsedSec || 0;

                  return (
                    <article
                      key={card.id}
                      className={`blind-card ${isChecked ? 'is-selected' : 'is-unselected'}`}
                    >
                      <div className="blind-card-top">
                        <button
                          type="button"
                          className={`blind-check-btn ${isChecked ? 'checked' : ''}`}
                          aria-pressed={isChecked}
                          aria-label={isChecked ? `取消勾选 ${card.engineLabel}` : `勾选 ${card.engineLabel}`}
                          onClick={() => handleToggleBlindSelect(card.id)}
                        >
                          <span className="blind-check-box" aria-hidden="true">
                            {isChecked && <IconCheck size={11} />}
                          </span>
                          <span
                            className="style-dot"
                            style={{ background: card.engineAccent || 'var(--accent)' }}
                            aria-hidden="true"
                          />
                          <span className="blind-engine-name">{card.engineLabel}</span>
                        </button>

                        <button
                          type="button"
                          className="slot-mini-btn"
                          title="仅换这张卡的画风（不与其他 5 张重复）"
                          aria-label={`更换 ${card.titleZh} 的画风`}
                          onClick={() => handleSwapBlindCardEngine(card.id)}
                        >
                          <IconDice size={13} />
                        </button>
                      </div>

                      <div className="blind-card-title">{card.titleZh}</div>

                      {job && (
                        <div className="blind-job-row">
                          <span className={`status-badge is-${job.status}`}>
                            {job.status === 'queued' && '排队中'}
                            {job.status === 'running' && `生成中 ${liveSec}s`}
                            {job.status === 'done' && `完成 · ${job.imageCount || 4} 张 (${liveSec}s)`}
                            {job.status === 'error' && '请求中断'}
                          </span>
                          {job.status === 'error' && !job.retried && (
                            <button
                              type="button"
                              className="btn-ghost btn-sm"
                              onClick={() => handleRetryJob(job.id)}
                            >
                              重试
                            </button>
                          )}
                          {job.status === 'done' && job.resultBatchId && (
                            <button
                              type="button"
                              className="btn-ghost btn-sm"
                              onClick={() => {
                                setActiveBatchId(job.resultBatchId!);
                                bounceAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                              }}
                            >
                              看 4 变体
                            </button>
                          )}
                        </div>
                      )}

                      {job?.status === 'done' && job.coverUrl && (
                        <button
                          type="button"
                          className="blind-cover-btn"
                          onClick={() => {
                            const found = allItems.find((it) => it.batchId === job.resultBatchId);
                            if (found) setLightboxItem(found);
                          }}
                        >
                          <img src={job.coverUrl} alt={card.titleZh} />
                          <span className="blind-cover-badge">封面 #1 · 点击放大</span>
                        </button>
                      )}

                      <div className="tag-strip">
                        {card.tags.slice(1).map((t) => (
                          <span key={t} className="mini-tag">
                            {t}
                          </span>
                        ))}
                      </div>
                      <p className="blind-prompt-preview">{card.prompt}</p>
                      <div className="blind-card-actions">
                        <button
                          type="button"
                          className="btn-ghost btn-sm"
                          onClick={() => handleLoadSelection(card.selection, card.titleZh, card.prompt)}
                        >
                          装入槽位
                        </button>
                        <button
                          type="button"
                          className="btn-ghost btn-sm"
                          onClick={() => handleCopyText(card.prompt, card.id)}
                        >
                          {copiedId === card.id ? '已复制' : '复制'}
                        </button>
                        <button
                          type="button"
                          className="btn-primary btn-sm"
                          onClick={() =>
                            enqueueGeneration({
                              titleZh: card.titleZh,
                              prompt: card.prompt,
                              selection: card.selection,
                              tags: card.tags,
                              cardId: card.id,
                              engineLabel: card.engineLabel,
                            })
                          }
                        >
                          单抽
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* 第二屏 A：React Bits Bounce Cards 开盒台（支持 4 连变体 + 多风格封面同屏对比） */}
        <div ref={bounceAnchorRef}>
          <BounceCards
            batches={unboxBatches}
            activeBatchId={activeBatchId}
            onSelectBatch={setActiveBatchId}
            favorites={favorites}
            onToggleFav={toggleFav}
            onOpenLightbox={setLightboxItem}
            onRemixBatch={(b: UnboxBatch) => handleLoadSelection(b.selection, b.titleZh, b.prompt)}
          />
        </div>

        {/* 第二屏 B：总画廊（Masonry 瀑布流 + Tilted 3D 翻面 / Stack 甩卡快筛） */}
        <section id="gallery" className="panel gallery-section" aria-label="灵感与作品画廊">
          <div className="section-head">
            <div className="section-title-group">
              {galleryFilter === PAIR_GROUP ? (
                <>
                  <span className="eyebrow">NIJI 8 · STYLE PAIRS</span>
                  <h2>双图精选</h2>
                  <span className="section-sub">
                    六种画风，每组两张
                    <a className="btn-link" href="./niji-style-pairs.zip" download>下载原图和提示词</a>
                  </span>
                </>
              ) : (
                <>
                  <span className="eyebrow">REACT BITS · MASONRY + TILTED CARD + STACK</span>
                  <h2>作品画廊与甩卡快筛</h2>
                  <span className="section-sub">
                    正面 3D 倾斜赏图 · 点「翻面」看词槽并一键装回摇词器 · 切「甩卡快筛」快速挑片
                  </span>
                </>
              )}
            </div>

            <div className="seg-group" role="tablist" aria-label="画廊视图模式">
              <button
                type="button"
                role="tab"
                aria-selected={galleryView === 'masonry'}
                className={`seg-btn ${galleryView === 'masonry' ? 'active' : ''}`}
                onClick={() => setGalleryView('masonry')}
              >
                <IconGrid size={14} />
                瀑布流
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={galleryView === 'stack'}
                className={`seg-btn ${galleryView === 'stack' ? 'active' : ''}`}
                onClick={() => setGalleryView('stack')}
              >
                <IconStack size={14} />
                甩卡快筛
              </button>
            </div>
          </div>

          <div className="filter-bar" role="tablist" aria-label="作品筛选">
            {[
              ['all', `全部 (${allItems.length})`],
              [PAIR_GROUP, `双图精选 (${SAMPLE_ITEMS.filter(i => i.multiGroupId === PAIR_GROUP).length})`],
              ['astro-cat', '太空舱猫包'],
              ['fav', `已收藏 (${favorites.size})`],
              ['generated', `我的生成 (${generatedItems.length})`],
              ...ENGINES.filter((e) => (engineCounts.get(e.id) || 0) > 0).map((e) => [
                e.id,
                `${e.label} (${engineCounts.get(e.id)})`,
              ]),
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={galleryFilter === key}
                className={`pill-btn ${galleryFilter === key ? 'active' : ''}`}
                onClick={() => setGalleryFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {galleryView === 'masonry' ? (
            <MasonryGallery
              keepPairs={galleryFilter === PAIR_GROUP}
              items={filteredItems}
              favorites={favorites}
              onToggleFav={toggleFav}
              onOpenLightbox={setLightboxItem}
              onLoadToSlots={(it) => handleLoadSelection(it.selection, it.titleZh, it.prompt)}
            />
          ) : (
            <StackDeck
              items={filteredItems}
              favorites={favorites}
              onMarkFavorite={markFav}
              onLoadToSlots={(it) => handleLoadSelection(it.selection, it.titleZh, it.prompt)}
              onOpenLightbox={setLightboxItem}
            />
          )}
        </section>
      </main>

      {/* 自定义候选词选择弹层（支持分类筛选 + 即时搜索，替代裸原生 select） */}
      {openPickerSlot && (
        <div className="modal-backdrop" role="presentation" onClick={() => setOpenPickerSlot(null)}>
          <div
            className="picker-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`选择${SLOT_META.find((m) => m.key === openPickerSlot)?.title}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="picker-head">
              <div>
                <span className="eyebrow">词槽手选面板 · 共 {pickerRawOptions.length} 项</span>
                <h3>{SLOT_META.find((m) => m.key === openPickerSlot)?.title}</h3>
              </div>
              <button
                type="button"
                className="icon-circle"
                aria-label="关闭词槽手选面板"
                onClick={() => setOpenPickerSlot(null)}
              >
                <IconClose size={16} />
              </button>
            </div>

            {(pickerRawOptions.length > 14 || pickerCategories.length > 0) && (
              <div className="picker-controls">
                {pickerRawOptions.length > 14 && (
                  <input
                    type="search"
                    className="picker-search"
                    value={pickerQuery}
                    onChange={(e) => setPickerQuery(e.target.value)}
                    placeholder="搜索关键词（如：猫包、奶茶、麻将、水母、扫地机、水彩…）"
                    autoFocus
                  />
                )}
                {pickerCategories.length > 0 && (
                  <div className="picker-cats" role="tablist" aria-label="按分类筛选候选词">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={pickerCategory === 'all'}
                      className={`pill-btn btn-sm ${pickerCategory === 'all' ? 'active' : ''}`}
                      onClick={() => setPickerCategory('all')}
                    >
                      全部 ({pickerRawOptions.length})
                    </button>
                    {pickerCategories.map(([cat, count]) => (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={pickerCategory === cat}
                        className={`pill-btn btn-sm ${pickerCategory === cat ? 'active' : ''}`}
                        onClick={() => setPickerCategory(cat)}
                      >
                        {cat} ({count})
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="picker-grid">
              {pickerFilteredOptions.length === 0 ? (
                <div className="empty-box" style={{ gridColumn: '1 / -1' }}>
                  没有匹配「{pickerQuery}」的词条，可以直接在主界面「随时注入新物件」里输入自定义词！
                </div>
              ) : (
                pickerFilteredOptions.map((opt) => {
                  const active = selection[openPickerSlot] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`picker-option ${active ? 'active' : ''}`}
                      onClick={() => handleSelectSlotOption(openPickerSlot, opt.id)}
                    >
                      <div className="picker-opt-top">
                        <span className="picker-opt-name">
                          {opt.accent && (
                            <span className="style-dot" style={{ background: opt.accent }} aria-hidden="true" />
                          )}
                          {opt.label}
                        </span>
                        {opt.category && <span className="slot-badge">{opt.category}</span>}
                      </div>
                      {opt.swatches ? (
                        <div className="swatch-row">
                          {opt.swatches.map((hex) => (
                            <span key={hex} className="swatch-dot" style={{ background: hex }} />
                          ))}
                        </div>
                      ) : (
                        opt.sublabel && <div className="picker-opt-sub">{opt.sublabel}</div>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* API 设置与生图队列抽屉 */}
      <ApiDrawer
        open={drawerOpen}
        settings={settings}
        jobs={jobs}
        onClose={() => {
          setDrawerOpen(false);
          apiBtnRef.current?.focus();
        }}
        onSaveSettings={(next) => {
          setSettings(next);
          saveSettings(next);
          showToast(next.apiKey ? 'API 配置已保存到当前浏览器' : '已清空本机 API Key');
        }}
        onRetryJob={handleRetryJob}
      />

      {/* 高清灯箱 */}
      <LightboxModal
        item={lightboxItem}
        isFavorite={lightboxItem ? favorites.has(lightboxItem.id) : false}
        onClose={() => setLightboxItem(null)}
        onToggleFav={toggleFav}
        onLoadToSlots={(it) => handleLoadSelection(it.selection, it.titleZh, it.prompt)}
      />

      {/* 非阻断反馈 Toast */}
      {toast && (
        <div className="toast-bar" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
