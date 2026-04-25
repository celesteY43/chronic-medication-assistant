import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ConfirmModal } from "../components/common/ConfirmModal";
import { EmptyState } from "../components/common/EmptyState";
import { useToast } from "../components/feedback/ToastProvider";
import { LargeButton } from "../components/common/LargeButton";
import { PageHeader } from "../components/layout/PageHeader";
import { MedicineCard } from "../components/medicine/MedicineCard";
import { PurchaseCheckPanel } from "../components/purchase/PurchaseCheckPanel";
import { TextInput } from "../components/form/TextInput";
import { checkPurchaseDuplicate, type PurchaseCheckResult } from "../lib/purchase-check";
import { useAppStore } from "../store/app-store";

export function MedicineBoxPage() {
  const navigate = useNavigate();
  const { showSuccess } = useToast();
  const { state, adjustInventory, archiveMedicine, deleteMedicine } = useAppStore();
  const [keyword, setKeyword] = useState("");
  const [selectedMedicineId, setSelectedMedicineId] = useState("");
  const [purchaseResult, setPurchaseResult] = useState<PurchaseCheckResult>();
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const medicines = state.medicines.filter((item) => item.name.includes(keyword));

  return (
    <div className="space-y-6">
      <PageHeader description="看看家里每种药还剩多少，顺手就能添加、停用或删除。" title="我的药箱" />
      <div className="rounded-[32px] border border-stone-200 bg-white p-5 shadow-[0_20px_50px_rgba(15,23,42,0.10)]">
        <div className="flex flex-col gap-4">
          <TextInput label="搜索药品名称 / 购药核对" onChange={setKeyword} placeholder="输入药品名称，也可以直接用于购药核对" value={keyword} />
          <label className="block">
            <span className="mb-2 block text-base font-semibold text-stone-700">或者直接从药箱中选择</span>
            <select
              className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-lg outline-none transition focus:border-[#114b43]"
              onChange={(event) => {
                const value = event.target.value;
                setSelectedMedicineId(value);
                const medicine = state.medicines.find((item) => item.id === value);
                if (medicine) {
                  setKeyword(medicine.name);
                }
              }}
              value={selectedMedicineId}
            >
              <option value="">请选择药箱中的药品</option>
              {state.medicines.filter((item) => item.active).map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <div className="flex flex-wrap gap-3">
            <LargeButton
              onClick={() =>
                setPurchaseResult(
                  checkPurchaseDuplicate(state, {
                    name: keyword,
                  }),
                )
              }
            >
              开始核对
            </LargeButton>
            <LargeButton
              variant="secondary"
              onClick={() => {
                setKeyword("");
                setSelectedMedicineId("");
                setPurchaseResult(undefined);
              }}
            >
              清空核对
            </LargeButton>
          </div>
        </div>
      </div>

      <PurchaseCheckPanel result={purchaseResult} />

      {medicines.length === 0 ? (
        <EmptyState
          actionLabel="添加药品"
          description="添加第一个药品后，我可以提醒你按时吃药，并帮你计算还剩多少天。"
          onAction={() => navigate("/medicines/new")}
          title="还没有添加药品"
        />
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {medicines.map((medicine) => (
            <MedicineCard
              key={medicine.id}
              medicine={medicine}
              onAdjustInventory={() => {
                const result = window.prompt("请输入新的库存数量", `${medicine.inventory.current}`);
                if (result !== null) {
                  adjustInventory(medicine.id, Number(result));
                  showSuccess();
                }
              }}
              onArchive={() => {
                archiveMedicine(medicine.id);
                showSuccess();
              }}
              onDelete={() => setPendingDeleteId(medicine.id)}
              onEdit={() => navigate(`/medicines/${medicine.id}/edit`)}
            />
          ))}
        </div>
      )}

      <ConfirmModal
        confirmLabel="确认删除"
        description="删除后将移除该药相关计划和提醒，请确认是否继续。"
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={() => {
          if (pendingDeleteId) {
            deleteMedicine(pendingDeleteId);
            showSuccess();
          }
          setPendingDeleteId(null);
        }}
        open={Boolean(pendingDeleteId)}
        title="确定删除这项药品吗？"
      />
    </div>
  );
}
