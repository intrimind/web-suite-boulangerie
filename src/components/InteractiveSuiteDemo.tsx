import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Download,
  ExternalLink,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  AppId,
  LINKS,
  Lang,
  SiteCopy,
  formatCurrency,
} from '../data/translations';

interface InteractiveSuiteDemoProps {
  lang: Lang;
  copy: SiteCopy['previewSection'];
  activeTab: AppId;
  onTabChange: (tab: AppId) => void;
  onOpenVideo: (title: string, videoId: string, url: string) => void;
}

type MovementType =
  | 'ENTREE'
  | 'SORTIE'
  | 'EMPRUNT'
  | 'PRET'
  | 'RETOUR_EMPRUNT'
  | 'RETOUR_PRET';

interface StockItem {
  id: string;
  nameFr: string;
  nameAr: string;
  categoryFr: string;
  categoryAr: string;
  unitFr: string;
  unitAr: string;
  currentStock: number;
  alertThreshold: number;
  borrowedQty: number;
  lentQty: number;
}

const INITIAL_STOCK: StockItem[] = [
  {
    id: 'farine',
    nameFr: 'Farine T55',
    nameAr: 'فرينة T55',
    categoryFr: 'Matières Premières',
    categoryAr: 'مواد أولية',
    unitFr: 'Sac',
    unitAr: 'كيس',
    currentStock: 18,
    alertThreshold: 10,
    borrowedQty: 0,
    lentQty: 2,
  },
  {
    id: 'levure',
    nameFr: 'Levure sèche',
    nameAr: 'خميرة جافة',
    categoryFr: 'Matières Premières',
    categoryAr: 'مواد أولية',
    unitFr: 'Boite',
    unitAr: 'علبة',
    currentStock: 4,
    alertThreshold: 5,
    borrowedQty: 1,
    lentQty: 0,
  },
  {
    id: 'huile',
    nameFr: 'Huile végétale',
    nameAr: 'زيت نباتي',
    categoryFr: 'Matières Premières',
    categoryAr: 'مواد أولية',
    unitFr: 'Bouteille',
    unitAr: 'قارورة',
    currentStock: 12,
    alertThreshold: 6,
    borrowedQty: 0,
    lentQty: 0,
  },
  {
    id: 'sachets',
    nameFr: 'Sachets pain kraft',
    nameAr: 'أكياس خبز كرافت',
    categoryFr: 'Emballages',
    categoryAr: 'تغليف',
    unitFr: 'Fardeau',
    unitAr: 'رزمة',
    currentStock: 6,
    alertThreshold: 8,
    borrowedQty: 0,
    lentQty: 0,
  },
];

interface SupplierDebt {
  id: string;
  supplierFr: string;
  supplierAr: string;
  itemFr: string;
  itemAr: string;
  totalPrice: number;
  amountPaid: number;
}

const INITIAL_DEBTS: SupplierDebt[] = [
  {
    id: 'moulin',
    supplierFr: "Moulin d'Alger",
    supplierAr: 'مطحنة الجزائر',
    itemFr: '20 Sacs Farine T55',
    itemAr: '20 كيس فرينة T55',
    totalPrice: 44000,
    amountPaid: 30000,
  },
  {
    id: 'grossiste',
    supplierFr: 'Grossiste Centre',
    supplierAr: 'بائع الجملة - الوسط',
    itemFr: 'Levure & huile',
    itemAr: 'خميرة وزيت',
    totalPrice: 19800,
    amountPaid: 10000,
  },
  {
    id: 'boul-place',
    supplierFr: 'Emballage Express',
    supplierAr: 'تغليف إكسبرس',
    itemFr: 'Sachets pain',
    itemAr: 'أكياس الخبز',
    totalPrice: 12500,
    amountPaid: 12500,
  },
];

interface DemoEmployee {
  id: string;
  nameFr: string;
  nameAr: string;
  roleFr: string;
  roleAr: string;
  paymentType: 'HOURLY' | 'DAILY' | 'WEEKLY' | 'MONTHLY';
  baseSalary: number;
  events: { id: string; kind: 'ABSENCE' | 'AVANCE' | 'PRIME'; amount: number }[];
}

const INITIAL_EMPLOYEES: DemoEmployee[] = [
  {
    id: 'karim',
    nameFr: 'Karim Benali',
    nameAr: 'كريم بن علي',
    roleFr: 'Boulanger fournil',
    roleAr: 'خباز',
    paymentType: 'MONTHLY',
    baseSalary: 52000,
    events: [
      { id: 'e1', kind: 'AVANCE', amount: -10000 },
      { id: 'e2', kind: 'PRIME', amount: 3000 },
    ],
  },
  {
    id: 'amin',
    nameFr: 'Amin Khelifi',
    nameAr: 'أمين خليفي',
    roleFr: 'Aide-boulanger',
    roleAr: 'مساعد خباز',
    paymentType: 'DAILY',
    baseSalary: 2000,
    events: [{ id: 'e3', kind: 'AVANCE', amount: -500 }],
  },
  {
    id: 'sarah',
    nameFr: 'Sarah Mansouri',
    nameAr: 'سارة منصوري',
    roleFr: 'Vendeuse comptoir',
    roleAr: 'بائعة',
    paymentType: 'WEEKLY',
    baseSalary: 9500,
    events: [],
  },
  {
    id: 'youssef',
    nameFr: 'Youssef Haddad',
    nameAr: 'يوسف حداد',
    roleFr: 'Livreur matinal',
    roleAr: 'موزع',
    paymentType: 'MONTHLY',
    baseSalary: 38000,
    events: [{ id: 'e4', kind: 'ABSENCE', amount: -1267 }],
  },
];

interface MovementLog {
  id: string;
  itemId: string;
  qty: number;
  type: MovementType;
  partner?: string;
}

export function InteractiveSuiteDemo({
  lang,
  copy,
  activeTab,
  onTabChange,
  onOpenVideo,
}: InteractiveSuiteDemoProps) {
  const [stockSubView, setStockSubView] = useState<'inventaire' | 'finances'>(
    'inventaire'
  );
  const [stockItems, setStockItems] = useState<StockItem[]>(INITIAL_STOCK);
  const [selectedItemId, setSelectedItemId] = useState(INITIAL_STOCK[0].id);
  const [movementType, setMovementType] = useState<MovementType>('EMPRUNT');
  const [movementQty, setMovementQty] = useState('2');
  const [partnerName, setPartnerName] = useState('');
  const [movementLogs, setMovementLogs] = useState<MovementLog[]>([
    {
      id: 'm1',
      itemId: 'farine',
      qty: 2,
      type: 'PRET',
    },
    {
      id: 'm2',
      itemId: 'levure',
      qty: 1,
      type: 'EMPRUNT',
    },
  ]);

  const [debts, setDebts] = useState<SupplierDebt[]>(INITIAL_DEBTS);
  const [paymentFeedback, setPaymentFeedback] = useState<{
    amount: string;
    supplier: string;
  } | null>(null);

  const selectedItem =
    stockItems.find((i) => i.id === selectedItemId) || stockItems[0];

  const handleApplyMovement = () => {
    const qty = Number(movementQty);
    if (!Number.isFinite(qty) || qty <= 0) return;

    setStockItems((prev) =>
      prev.map((item) => {
        if (item.id !== selectedItemId) return item;
        switch (movementType) {
          case 'ENTREE':
            return { ...item, currentStock: item.currentStock + qty };
          case 'SORTIE':
            return {
              ...item,
              currentStock: Math.max(0, item.currentStock - qty),
            };
          case 'EMPRUNT':
            return {
              ...item,
              currentStock: item.currentStock + qty,
              borrowedQty: item.borrowedQty + qty,
            };
          case 'PRET':
            return {
              ...item,
              currentStock: Math.max(0, item.currentStock - qty),
              lentQty: item.lentQty + qty,
            };
          case 'RETOUR_EMPRUNT':
            return {
              ...item,
              currentStock: Math.max(0, item.currentStock - qty),
              borrowedQty: Math.max(0, item.borrowedQty - qty),
            };
          case 'RETOUR_PRET':
            return {
              ...item,
              currentStock: item.currentStock + qty,
              lentQty: Math.max(0, item.lentQty - qty),
            };
          default:
            return item;
        }
      })
    );

    setMovementLogs((prev) => [
      {
        id: `m-${Date.now()}`,
        itemId: selectedItem.id,
        qty,
        type: movementType,
        partner: partnerName.trim() || undefined,
      },
      ...prev.slice(0, 3),
    ]);
  };

  const resetStock = () => {
    setStockItems(INITIAL_STOCK);
    setDebts(INITIAL_DEBTS);
    setPaymentFeedback(null);
  };

  const financeTotals = useMemo(() => {
    const purchased = debts.reduce((s, d) => s + d.totalPrice, 0);
    const paid = debts.reduce((s, d) => s + d.amountPaid, 0);
    return { purchased, paid, debt: purchased - paid };
  }, [debts]);

  const handlePayDebt = (debtId: string, amount: number) => {
    setDebts((prev) =>
      prev.map((d) => {
        if (d.id !== debtId) return d;
        const remaining = d.totalPrice - d.amountPaid;
        const pay = Math.min(remaining, amount);
        if (pay <= 0) return d;
        setPaymentFeedback({
          amount: formatCurrency(pay, lang),
          supplier: lang === 'ar' ? d.supplierAr : d.supplierFr,
        });
        return { ...d, amountPaid: d.amountPaid + pay };
      })
    );
  };

  // Salaire state
  const [employees, setEmployees] =
    useState<DemoEmployee[]>(INITIAL_EMPLOYEES);
  const [selectedEmpId, setSelectedEmpId] = useState(INITIAL_EMPLOYEES[0].id);
  const [actionAmount, setActionAmount] = useState('2000');

  const selectedEmp =
    employees.find((e) => e.id === selectedEmpId) || employees[0];

  const getNet = (emp: DemoEmployee) =>
    emp.baseSalary + emp.events.reduce((s, ev) => s + ev.amount, 0);

  const totalPayroll = useMemo(
    () => employees.reduce((s, e) => s + getNet(e), 0),
    [employees]
  );

  const handleSalaryAction = (kind: 'ABSENCE' | 'AVANCE' | 'PRIME') => {
    const num = Number(actionAmount);
    if (kind !== 'ABSENCE' && (!Number.isFinite(num) || num <= 0)) return;
    const daily =
      selectedEmp.paymentType === 'MONTHLY'
        ? Math.round(selectedEmp.baseSalary / 30)
        : selectedEmp.paymentType === 'WEEKLY'
          ? Math.round(selectedEmp.baseSalary / 6)
          : selectedEmp.baseSalary;

    const amount =
      kind === 'ABSENCE' ? -daily : kind === 'AVANCE' ? -num : num;

    setEmployees((prev) =>
      prev.map((e) =>
        e.id === selectedEmpId
          ? {
              ...e,
              events: [{ id: `ev-${Date.now()}`, kind, amount }, ...e.events],
            }
          : e
      )
    );
  };

  const resetSalaire = () => {
    setEmployees(INITIAL_EMPLOYEES);
  };

  return (
    <section
      id="apercu"
      className="py-20 md:py-24 border-t border-[#E4E2DC] bg-[#F2F1ED]/60 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#52525B] mb-2">
              {copy.kicker}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#18181B] text-balance">
              {copy.title}
            </h2>
            <p className="text-sm md:text-base text-[#52525B] mt-3">
              {copy.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.kicker}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E8E6E0] rounded-lg self-start lg:self-auto"
          >
            {copy.tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => onTabChange(tab.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                    active
                      ? 'bg-white text-[#18181B] shadow-sm'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white border border-[#E4E2DC] rounded-xl overflow-hidden">
          {activeTab === 'stock' && (
            <div className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E4E2DC]">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#18181B]">
                    {copy.stock.title}
                  </h3>
                  <p className="text-sm text-[#52525B] mt-1">
                    {copy.stock.desc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-1 p-1 bg-[#F2F1ED] rounded-lg">
                    <button
                      type="button"
                      onClick={() => setStockSubView('inventaire')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        stockSubView === 'inventaire'
                          ? 'bg-white text-[#18181B] shadow-sm'
                          : 'text-[#52525B] hover:text-[#18181B]'
                      }`}
                    >
                      {copy.stock.subInventory}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStockSubView('finances')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        stockSubView === 'finances'
                          ? 'bg-white text-[#18181B] shadow-sm'
                          : 'text-[#52525B] hover:text-[#18181B]'
                      }`}
                    >
                      {copy.stock.subFinances}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={resetStock}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52525B] hover:text-[#18181B] whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
                    {copy.reset}
                  </button>
                </div>
              </div>

              {stockSubView === 'inventaire' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
                  <div className="lg:col-span-8 overflow-x-auto">
                    <table className="w-full text-start border-collapse min-w-[540px]">
                      <thead>
                        <tr className="border-b border-[#E4E2DC] text-xs font-medium text-[#71717A]">
                          <th className="py-3 pe-4 text-start">
                            {copy.stock.colProduct}
                          </th>
                          <th className="py-3 px-3 text-end">
                            {copy.stock.colStock}
                          </th>
                          <th className="py-3 px-3 text-end">
                            {copy.stock.colThreshold}
                          </th>
                          <th className="py-3 px-3 text-end">
                            {copy.stock.colBorrowed}
                          </th>
                          <th className="py-3 px-3 text-end">
                            {copy.stock.colLent}
                          </th>
                          <th className="py-3 ps-3 text-end">
                            {copy.stock.colStatus}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E4E2DC] text-sm">
                        {stockItems.map((item) => {
                          const isCritical =
                            item.currentStock <= item.alertThreshold;
                          const isWarn =
                            !isCritical &&
                            item.currentStock <= item.alertThreshold * 1.5;
                          return (
                            <tr key={item.id}>
                              <td className="py-3.5 pe-4">
                                <div className="font-medium text-[#18181B]">
                                  {lang === 'ar' ? item.nameAr : item.nameFr}
                                </div>
                                <div className="text-xs text-[#71717A]">
                                  {lang === 'ar'
                                    ? item.categoryAr
                                    : item.categoryFr}{' '}
                                  ·{' '}
                                  {lang === 'ar' ? item.unitAr : item.unitFr}
                                </div>
                              </td>
                              <td className="py-3.5 px-3 text-end font-mono tabular-nums font-medium text-[#18181B]">
                                {item.currentStock}
                              </td>
                              <td className="py-3.5 px-3 text-end font-mono tabular-nums text-[#71717A]">
                                {item.alertThreshold}
                              </td>
                              <td className="py-3.5 px-3 text-end font-mono tabular-nums text-[#7A541C]">
                                {item.borrowedQty > 0 ? item.borrowedQty : '—'}
                              </td>
                              <td className="py-3.5 px-3 text-end font-mono tabular-nums text-[#1F3A32]">
                                {item.lentQty > 0 ? item.lentQty : '—'}
                              </td>
                              <td className="py-3.5 ps-3 text-end whitespace-nowrap">
                                {isCritical ? (
                                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#991B1B]">
                                    <AlertCircle className="w-3.5 h-3.5" />
                                    {copy.stock.statusCritical}
                                  </span>
                                ) : isWarn ? (
                                  <span className="text-xs font-medium text-[#7A541C]">
                                    {copy.stock.statusWarn}
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1F3A32]">
                                    <Check className="w-3.5 h-3.5" />
                                    {copy.stock.statusOk}
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  <div className="lg:col-span-4 space-y-5 lg:border-s lg:border-[#E4E2DC] lg:ps-6">
                    <div>
                      <h4 className="font-display text-base font-semibold text-[#18181B] mb-3">
                        {copy.stock.formTitle}
                      </h4>
                      <div className="space-y-3">
                        <div>
                          <label
                            htmlFor="stockItemSelect"
                            className="block text-xs text-[#52525B] mb-1"
                          >
                            {copy.stock.labelItem}
                          </label>
                          <select
                            id="stockItemSelect"
                            value={selectedItemId}
                            onChange={(e) => setSelectedItemId(e.target.value)}
                            className="w-full px-3 py-2 text-sm bg-[#FAFAF8] border border-[#E4E2DC] rounded-lg"
                          >
                            {stockItems.map((it) => (
                              <option key={it.id} value={it.id}>
                                {lang === 'ar' ? it.nameAr : it.nameFr} (
                                {lang === 'ar' ? it.unitAr : it.unitFr})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          <div>
                            <label
                              htmlFor="mvType"
                              className="block text-xs text-[#52525B] mb-1"
                            >
                              {copy.stock.labelType}
                            </label>
                            <select
                              id="mvType"
                              value={movementType}
                              onChange={(e) =>
                                setMovementType(e.target.value as MovementType)
                              }
                              className="w-full px-2.5 py-2 text-sm bg-[#FAFAF8] border border-[#E4E2DC] rounded-lg"
                            >
                              {(
                                Object.keys(
                                  copy.stock.movementLabels
                                ) as MovementType[]
                              ).map((t) => (
                                <option key={t} value={t}>
                                  {copy.stock.movementLabels[t]}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label
                              htmlFor="mvQty"
                              className="block text-xs text-[#52525B] mb-1"
                            >
                              {copy.stock.labelQty}
                            </label>
                            <input
                              id="mvQty"
                              type="number"
                              min={1}
                              value={movementQty}
                              onChange={(e) => setMovementQty(e.target.value)}
                              className="w-full px-3 py-2 text-sm bg-[#FAFAF8] border border-[#E4E2DC] rounded-lg font-mono tabular-nums"
                            />
                          </div>
                        </div>

                        {movementType !== 'ENTREE' &&
                          movementType !== 'SORTIE' && (
                            <div>
                              <label
                                htmlFor="partnerInput"
                                className="block text-xs text-[#52525B] mb-1"
                              >
                                {copy.stock.labelPartner}
                              </label>
                              <input
                                id="partnerInput"
                                type="text"
                                value={partnerName}
                                onChange={(e) => setPartnerName(e.target.value)}
                                placeholder={
                                  lang === 'ar'
                                    ? 'مخبزة النور'
                                    : 'Boulangerie de la Place'
                                }
                                className="w-full px-3 py-2 text-sm bg-[#FAFAF8] border border-[#E4E2DC] rounded-lg"
                              />
                            </div>
                          )}

                        <button
                          type="button"
                          onClick={handleApplyMovement}
                          className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors min-h-[42px]"
                        >
                          {copy.stock.validateBtn} (
                          {copy.stock.movementLabels[movementType]})
                        </button>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E4E2DC]">
                      <div className="text-xs font-medium text-[#71717A] mb-2">
                        {copy.stock.recentTitle}
                      </div>
                      <ul className="space-y-2 text-xs">
                        {movementLogs.map((log) => {
                          const item =
                            stockItems.find((i) => i.id === log.itemId) ||
                            stockItems[0];
                          const localizedName =
                            lang === 'ar' ? item.nameAr : item.nameFr;
                          const localizedUnit =
                            lang === 'ar' ? item.unitAr : item.unitFr;
                          const isPlus =
                            log.type === 'ENTREE' ||
                            log.type === 'EMPRUNT' ||
                            log.type === 'RETOUR_PRET';
                          return (
                            <li
                              key={log.id}
                              className="flex items-start justify-between gap-2 text-[#52525B]"
                            >
                              <span className="truncate">
                                {copy.stock.movementLabels[log.type]} ·{' '}
                                {localizedName}
                                {log.partner ? ` (${log.partner})` : ''}
                              </span>
                              <span
                                dir="ltr"
                                className={`font-mono tabular-nums font-medium shrink-0 ${
                                  isPlus ? 'text-[#1F3A32]' : 'text-[#7A541C]'
                                }`}
                              >
                                {isPlus ? '+' : '−'}
                                {log.qty} {localizedUnit}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 border-b border-[#E4E2DC]">
                    <div>
                      <div className="text-xs text-[#71717A]">
                        {copy.stock.totalPurchased}
                      </div>
                      <div className="font-display text-2xl font-semibold tabular-nums text-[#18181B] mt-0.5">
                        {formatCurrency(financeTotals.purchased, lang)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#71717A]">
                        {copy.stock.totalPaid}
                      </div>
                      <div className="font-display text-2xl font-semibold tabular-nums text-[#1F3A32] mt-0.5">
                        {formatCurrency(financeTotals.paid, lang)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#71717A]">
                        {copy.stock.totalDebt}
                      </div>
                      <div className="font-display text-2xl font-semibold tabular-nums text-[#991B1B] mt-0.5">
                        {formatCurrency(financeTotals.debt, lang)}
                      </div>
                    </div>
                  </div>

                  {paymentFeedback && (
                    <div className="p-3.5 rounded-lg bg-[#E9EEEB] text-[#1F3A32] text-sm flex items-center gap-2">
                      <Check className="w-4 h-4 shrink-0" strokeWidth={2} />
                      <span>
                        {copy.stock.paymentMsg(
                          paymentFeedback.amount,
                          paymentFeedback.supplier
                        )}
                      </span>
                    </div>
                  )}

                  <div className="overflow-x-auto">
                    <table className="w-full text-start border-collapse min-w-[600px]">
                      <thead>
                        <tr className="border-b border-[#E4E2DC] text-xs font-medium text-[#71717A]">
                          <th className="py-3 pe-4 text-start">
                            {copy.stock.colSupplier}
                          </th>
                          <th className="py-3 px-4 text-end">
                            {copy.stock.colPurchase}
                          </th>
                          <th className="py-3 px-4 text-end">
                            {copy.stock.colPaid}
                          </th>
                          <th className="py-3 px-4 text-end">
                            {copy.stock.colDebt}
                          </th>
                          <th className="py-3 ps-4 text-end">
                            {copy.stock.colAction}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E4E2DC] text-sm">
                        {debts.map((d) => {
                          const remaining = d.totalPrice - d.amountPaid;
                          return (
                            <tr key={d.id}>
                              <td className="py-4 pe-4">
                                <div className="font-medium text-[#18181B]">
                                  {lang === 'ar' ? d.supplierAr : d.supplierFr}
                                </div>
                                <div className="text-xs text-[#71717A]">
                                  {lang === 'ar' ? d.itemAr : d.itemFr}
                                </div>
                              </td>
                              <td className="py-4 px-4 text-end font-mono tabular-nums text-[#18181B]">
                                {formatCurrency(d.totalPrice, lang)}
                              </td>
                              <td className="py-4 px-4 text-end font-mono tabular-nums text-[#1F3A32]">
                                {formatCurrency(d.amountPaid, lang)}
                              </td>
                              <td className="py-4 px-4 text-end font-mono tabular-nums font-medium text-[#18181B]">
                                {remaining > 0
                                  ? formatCurrency(remaining, lang)
                                  : copy.stock.settled}
                              </td>
                              <td className="py-4 ps-4 text-end">
                                {remaining > 0 ? (
                                  <button
                                    type="button"
                                    onClick={() => handlePayDebt(d.id, 5000)}
                                    className="px-3 py-1.5 text-xs font-medium text-[#1F3A32] bg-[#E9EEEB] hover:bg-[#dce5df] rounded-md transition-colors whitespace-nowrap shrink-0"
                                  >
                                    {copy.stock.payBtnPrefix}{' '}
                                    {formatCurrency(
                                      Math.min(remaining, 5000),
                                      lang
                                    )}
                                  </button>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1F3A32]">
                                    <Check className="w-3.5 h-3.5" />
                                    {copy.stock.paidBadge}
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'salaire' && (
            <div className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E4E2DC]">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#18181B]">
                    {copy.salaire.title}
                  </h3>
                  <p className="text-sm text-[#52525B] mt-1">
                    {copy.salaire.desc}
                  </p>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-end">
                    <div className="text-xs text-[#71717A]">
                      {copy.salaire.totalPayroll}
                    </div>
                    <div className="font-display text-2xl font-semibold tabular-nums text-[#1F3A32]">
                      {formatCurrency(totalPayroll, lang)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={resetSalaire}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52525B] hover:text-[#18181B] whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
                    {copy.reset}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
                <div className="lg:col-span-7 overflow-x-auto">
                  <table className="w-full text-start border-collapse min-w-[480px]">
                    <thead>
                      <tr className="border-b border-[#E4E2DC] text-xs font-medium text-[#71717A]">
                        <th className="py-3 pe-4 text-start">
                          {copy.salaire.colEmployee}
                        </th>
                        <th className="py-3 px-3 text-start">
                          {copy.salaire.colType}
                        </th>
                        <th className="py-3 px-3 text-end">
                          {copy.salaire.colBase}
                        </th>
                        <th className="py-3 ps-3 text-end">
                          {copy.salaire.colNet}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E4E2DC] text-sm">
                      {employees.map((emp) => {
                        const isSelected = emp.id === selectedEmpId;
                        return (
                          <tr
                            key={emp.id}
                            onClick={() => setSelectedEmpId(emp.id)}
                            className={`cursor-pointer transition-colors ${
                              isSelected ? 'bg-[#E9EEEB]/60' : 'hover:bg-[#FAFAF8]'
                            }`}
                          >
                            <td className="py-3.5 pe-4">
                              <div className="font-medium text-[#18181B]">
                                {lang === 'ar' ? emp.nameAr : emp.nameFr}
                              </div>
                              <div className="text-xs text-[#71717A]">
                                {lang === 'ar' ? emp.roleAr : emp.roleFr}
                              </div>
                            </td>
                            <td className="py-3.5 px-3 text-xs text-[#52525B]">
                              {copy.salaire.paymentTypes[emp.paymentType]}
                            </td>
                            <td className="py-3.5 px-3 text-end font-mono tabular-nums text-[#52525B]">
                              {formatCurrency(emp.baseSalary, lang)}
                            </td>
                            <td className="py-3.5 ps-3 text-end font-mono tabular-nums font-semibold text-[#18181B]">
                              {formatCurrency(getNet(emp), lang)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="lg:col-span-5 lg:border-s lg:border-[#E4E2DC] lg:ps-6 space-y-5">
                  <div>
                    <div className="text-xs text-[#71717A]">
                      {copy.salaire.selectedLabel}
                    </div>
                    <h4 className="font-display text-lg font-semibold text-[#18181B] mt-0.5">
                      {lang === 'ar' ? selectedEmp.nameAr : selectedEmp.nameFr}
                    </h4>
                    <p className="text-xs text-[#52525B]">
                      {lang === 'ar' ? selectedEmp.roleAr : selectedEmp.roleFr} ·{' '}
                      {copy.salaire.paymentTypes[selectedEmp.paymentType]} ·{' '}
                      {formatCurrency(selectedEmp.baseSalary, lang)}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="salaryAmount"
                      className="block text-xs text-[#52525B] mb-1.5"
                    >
                      {copy.salaire.amountLabel}
                    </label>
                    <input
                      id="salaryAmount"
                      type="number"
                      min={100}
                      step={500}
                      value={actionAmount}
                      onChange={(e) => setActionAmount(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-[#FAFAF8] border border-[#E4E2DC] rounded-lg font-mono tabular-nums"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => handleSalaryAction('ABSENCE')}
                      className="py-2.5 px-2 text-xs font-medium text-[#991B1B] bg-[#FEF2F2] hover:bg-[#fee2e2] border border-[#991B1B]/20 rounded-lg transition-colors min-h-[42px]"
                    >
                      {copy.salaire.btnAbsence}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSalaryAction('AVANCE')}
                      className="py-2.5 px-2 text-xs font-medium text-[#7A541C] bg-[#FBF6EC] hover:bg-[#f6ecd7] border border-[#9A6F2E]/25 rounded-lg transition-colors min-h-[42px]"
                    >
                      {copy.salaire.btnAdvance}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSalaryAction('PRIME')}
                      className="py-2.5 px-2 text-xs font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors min-h-[42px]"
                    >
                      {copy.salaire.btnBonus}
                    </button>
                  </div>

                  <div className="pt-4 border-t border-[#E4E2DC]">
                    <div className="text-xs font-medium text-[#71717A] mb-2">
                      {copy.salaire.historyTitle} ({selectedEmp.events.length})
                    </div>
                    {selectedEmp.events.length === 0 ? (
                      <p className="text-xs text-[#71717A]">
                        {copy.salaire.emptyHistory}
                      </p>
                    ) : (
                      <ul className="space-y-2 text-xs max-h-40 overflow-y-auto pe-1">
                        {selectedEmp.events.map((ev) => {
                          const label =
                            ev.kind === 'ABSENCE'
                              ? copy.salaire.evAbsence
                              : ev.kind === 'AVANCE'
                                ? copy.salaire.evAdvance
                                : copy.salaire.evBonus;
                          return (
                            <li
                              key={ev.id}
                              className="flex items-center justify-between gap-2"
                            >
                              <span className="text-[#52525B]">{label}</span>
                              <span
                                dir="ltr"
                                className={`font-mono tabular-nums font-medium ${
                                  ev.amount >= 0
                                    ? 'text-[#1F3A32]'
                                    : 'text-[#991B1B]'
                                }`}
                              >
                                {ev.amount >= 0 ? '+' : '−'}
                                {formatCurrency(Math.abs(ev.amount), lang)}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ventes' && (
            <div className="p-8 md:p-12 flex flex-col items-start gap-5 max-w-2xl">
              <h3 className="font-display text-2xl font-semibold text-[#18181B]">
                {copy.ventes.title}
              </h3>
              <p className="text-sm md:text-base text-[#52525B] leading-relaxed">
                {copy.ventes.desc}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={LINKS.apps.ventes.shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors min-h-[44px]"
                >
                  {lang === 'ar' ? 'فتح الفيديو على يوتيوب' : 'Voir sur YouTube'}
                  <ExternalLink className="w-4 h-4" strokeWidth={1.75} />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onOpenVideo(
                      copy.ventes.title,
                      LINKS.apps.ventes.shortId,
                      LINKS.apps.ventes.shortUrl
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#18181B] bg-[#FAFAF8] border border-[#E4E2DC] hover:bg-[#F2F1ED] rounded-lg transition-colors min-h-[44px]"
                >
                  <Play className="w-4 h-4" strokeWidth={1.75} />
                  {copy.ventes.btnDemo}
                </button>
                <a
                  href={LINKS.apps.ventes.apkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#18181B] bg-[#FAFAF8] border border-[#E4E2DC] hover:bg-[#F2F1ED] rounded-lg transition-colors min-h-[44px]"
                >
                  <Download className="w-4 h-4" strokeWidth={1.75} />
                  {copy.ventes.btnDownload}
                </a>
              </div>
              <p className="text-xs text-[#71717A]">{copy.ventes.note}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
