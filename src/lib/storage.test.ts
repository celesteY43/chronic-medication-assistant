import { createDemoState } from "./demo-data";
import { loadState, saveState, STORAGE_KEY } from "./storage";

function createMemoryStorage(): Storage {
  const data = new Map<string, string>();

  return {
    get length() {
      return data.size;
    },
    clear() {
      data.clear();
    },
    getItem(key: string) {
      return data.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(data.keys())[index] ?? null;
    },
    removeItem(key: string) {
      data.delete(key);
    },
    setItem(key: string, value: string) {
      data.set(key, value);
    },
  };
}

test("首次读取时会写入示例数据", () => {
  const storage = createMemoryStorage();
  storage.clear();

  const state = loadState(storage);

  expect(state.medicines).toHaveLength(5);
  expect(storage.getItem(STORAGE_KEY)).not.toBeNull();
});

test("保存后再次读取能保留数据", () => {
  const storage = createMemoryStorage();
  storage.clear();
  const state = createDemoState();
  state.profile.nickname = "李叔叔";
  saveState(state, storage);

  const reloaded = loadState(storage);

  expect(reloaded.profile.nickname).toBe("李叔叔");
});

test("旧版本本地数据缺少副作用记录时也能正常迁移", () => {
  const storage = createMemoryStorage();
  const legacy = createDemoState();
  delete (legacy as Partial<typeof legacy>).sideEffectRecords;
  storage.setItem(STORAGE_KEY, JSON.stringify(legacy));

  const reloaded = loadState(storage);

  expect(reloaded.sideEffectRecords).toEqual([]);
  expect(reloaded.medicines).toHaveLength(5);
});
