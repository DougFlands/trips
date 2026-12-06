import { useEffect, useId, useMemo, useState } from "react";
import { LockKeyhole, RefreshCw } from "lucide-react";
import { EditableTable, isTableData } from "./editable-table";
import type { TableData } from "./editable-table";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Field, FieldGroup, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { useEditAccess } from "../hooks/use-edit-access";
import { useSyncedDocument } from "../hooks/use-synced-document";
import { createTableTransport } from "../lib/table-transport";
import type { SyncStatus } from "../lib/synced-document";

const initialTable: TableData = {
  schemaVersion: 2,
  columns: [{ id: "name", name: "名称", type: "text" }, { id: "date", name: "日期", type: "date" }, { id: "notes", name: "备注", type: "multiline" }],
  rows: [],
};
const statuses: Record<SyncStatus, string> = {
  loading: "读取中", synced: "已同步", pending: "待保存", saving: "保存中", error: "同步失败", conflict: "版本冲突",
};

export function SyncedTable({ id, title, hideWhenLocked = false }: { id: string; title?: string; hideWhenLocked?: boolean }) {
  const passwordId = useId();
  const access = useEditAccess();
  const [password, setPassword] = useState("");
  const [queryPassword] = useState(() => new URLSearchParams(window.location.search).get("pwd"));
  const [showAccessError, setShowAccessError] = useState(!queryPassword);
  useEffect(() => { if (queryPassword) void access.unlock(queryPassword); }, [queryPassword, access.unlock]);
  const transport = useMemo(() => createTableTransport(access.getPassword), [access.getPassword]);
  const document = useSyncedDocument({ id: `tables:${id}`, initialValue: initialTable, validate: isTableData,
    transport, canEdit: access.canEdit });
  useEffect(() => { if (document.unauthorized) access.lock(); }, [document.unauthorized, access.lock]);
  const readOnly = !access.canEdit || !document.ready;
  return <div className="flex min-w-0 flex-col gap-4">
      <section aria-label="编辑权限" className="rounded-lg border bg-card p-4 sm:p-5">
        {access.canEdit ? <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3"><Badge>可编辑</Badge><span className="text-sm">已在此浏览器记住密码。</span></div>
          <Button variant="outline" size="sm" onClick={access.lock}><LockKeyhole data-icon="inline-start" />{hideWhenLocked ? "锁定表格" : "锁定编辑"}</Button>
        </div> : <form className="flex flex-wrap items-end gap-3" onSubmit={event => {
          event.preventDefault(); setShowAccessError(true); void access.unlock(password).then(() => setPassword(""));
        }}>
          <FieldGroup className="max-w-xs"><Field>
            <FieldLabel htmlFor={passwordId}>编辑密码 <Badge variant="outline">{hideWhenLocked ? "已锁定" : "当前只读"}</Badge></FieldLabel>
            <Input id={passwordId} type="password" autoComplete="current-password" value={password}
              onChange={event => setPassword(event.target.value)} placeholder={hideWhenLocked ? "输入密码后可查看和编辑" : "输入密码后可编辑"} required disabled={access.checking} />
          </Field></FieldGroup>
          <Button type="submit" disabled={access.checking || !password}>{access.checking ? "核对中…" : hideWhenLocked ? "解锁表格" : "解锁编辑"}</Button>
        </form>}
        {(showAccessError || access.canEdit) && access.error && <p role="alert" className="mt-3 text-sm text-destructive">{access.error}</p>}
      </section>
      {(!hideWhenLocked || access.canEdit) && <section aria-label="记录内容" className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3"><p className="text-lg font-semibold">{title ?? (id === "notes" ? "通用记录" : id)}</p>
            <Badge variant={document.status === "error" || document.status === "conflict" ? "destructive" : "outline"}>
              <span role="status">{document.status === "synced" && document.revision === 0 ? "尚无记录" : statuses[document.status]}</span>
            </Badge></div>
          <div className="flex flex-wrap items-center gap-3">
            {document.updatedAt && <time className="text-xs text-muted-foreground" dateTime={document.updatedAt}>
              最近保存 {new Date(document.updatedAt).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </time>}
            <Button variant="ghost" size="sm" onClick={() => void document.retry()}><RefreshCw data-icon="inline-start" />刷新</Button>
          </div>
        </div>
        {document.error && <Alert variant="destructive"><AlertTitle>暂未完成同步</AlertTitle><AlertDescription>{document.error} {document.dirty && "修改仅保留在当前页面，请同步成功后再关闭。"}</AlertDescription></Alert>}
        {document.remote && <Alert><AlertTitle>其他页面也修改了这份记录</AlertTitle><AlertDescription>
          <p>云端已有更新。选择保存当前页面内容，或使用云端版本。</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button size="sm" disabled={!access.canEdit} onClick={() => document.resolveConflict("local")}>保存当前内容</Button>
            <Button variant="outline" size="sm" onClick={() => document.resolveConflict("remote")}>使用云端版本</Button>
          </div>
        </AlertDescription></Alert>}
        {document.ready || document.dirty ? <EditableTable value={document.data} onChange={document.update}
          readOnly={readOnly} onEditingChange={document.setEditing} />
          : <p className="rounded-lg border p-10 text-center text-sm text-muted-foreground">
            {document.status === "loading" ? "正在读取记录…" : "记录暂时无法读取，请稍后重试。"}
          </p>}
        <p className="text-xs leading-6 text-muted-foreground">{readOnly ? "所有人都可以查看，输入密码后可编辑。" : "选中后输入 · 双击编辑原值 · Tab 保存并移格 · Esc 取消 · 多行 Enter 换行，Ctrl/⌘+Enter 保存 · 拖手柄排序，右键单元格删除整行，拖表头边界调列宽"} 更新约每 15 秒自动读取。</p>
      </section>}
  </div>;
}
