import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useToast } from "../components/feedback/ToastProvider";
import { EntryFormLayout } from "../components/layout/EntryFormLayout";
import { MedicineFormWizard } from "../components/medicine/MedicineFormWizard";
import type { MedicineDraft } from "../store/app-store";
import { useAppStore } from "../store/app-store";

const defaultDraft: MedicineDraft = {
  name: "",
  specification: "",
  shape: undefined,
  color: undefined,
  dosage: "1 片",
  frequencyPerDay: 1,
  times: ["08:00"],
  unit: "片",
  inventoryCurrent: 30,
  mealTiming: "饭后",
};

export function MedicineFormPage() {
  const navigate = useNavigate();
  const { showSuccess } = useToast();
  const params = useParams();
  const { state, addMedicine, updateMedicine } = useAppStore();
  const editingMedicine = state.medicines.find((item) => item.id === params.medicineId);
  const schedule = state.schedules.find((item) => item.medicineId === editingMedicine?.id);

  const initialValue = useMemo<MedicineDraft>(() => {
    if (!editingMedicine || !schedule) {
      return defaultDraft;
    }

    return {
      name: editingMedicine.name,
      genericName: editingMedicine.genericName,
      specification: editingMedicine.specification,
      condition: editingMedicine.condition,
      image: editingMedicine.image,
      shape: editingMedicine.shape,
      color: editingMedicine.color,
      dosage: editingMedicine.dosage,
      frequencyPerDay: editingMedicine.frequencyPerDay,
      times: schedule.times,
      unit: editingMedicine.inventory.unit,
      inventoryCurrent: editingMedicine.inventory.current,
      mealTiming: editingMedicine.mealTiming,
    };
  }, [editingMedicine, schedule]);

  return (
    <EntryFormLayout
      aside={null}
      description="按照药盒信息一步步录入，保存后就能加入今日提醒和药箱管理。"
      title={editingMedicine ? "编辑药品" : "添加药品"}
    >
      <MedicineFormWizard
        initialValue={initialValue}
        onSubmit={(draft) => {
          if (editingMedicine) {
            updateMedicine(editingMedicine.id, draft);
          } else {
            addMedicine(draft);
          }
          showSuccess();
          navigate("/medicines");
        }}
      />
    </EntryFormLayout>
  );
}
