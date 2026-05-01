import { useMemo, useState } from "react";

type TaskFrequency = "日频" | "周频" | "事件";
type TaskTab = "my" | "recommended";
type ScheduleView = "calendar" | "list";

interface TaskItem {
  id: number;
  title: string;
  description: string;
  frequency: TaskFrequency;
  assignee: string;
}

interface TaskNotification {
  id: number;
  message: string;
  time: string;
}

interface ScheduleEntry {
  id: string;
  taskId: number;
  dateKey: string;
  time: string;
  tag: string;
}

const initialTasks: TaskItem[] = [
  {
    id: 1,
    title: "美股收盘市场简报",
    description: "在美股收盘后，快速提炼隔夜市场主线，并判断其对当日 A 股盘前的影响。",
    frequency: "日频",
    assignee: "王晨",
  },
  {
    id: 2,
    title: "盘前机会挖掘",
    description: "盘前整理 AI 股的投资机会，梳理市场关注话题、题材及潜在有投资价值的个股。",
    frequency: "日频",
    assignee: "赵林",
  },
  {
    id: 3,
    title: "午间复盘",
    description: "整理早盘市场表现，归纳热门概念、板块和上午新闻，形成简明综述。",
    frequency: "日频",
    assignee: "刘洋",
  },
  {
    id: 4,
    title: "盘后市场解读",
    description: "当日重要主线确认与市场情绪判断，形成当日观察框架。",
    frequency: "日频",
    assignee: "陈韵",
  },
];

const memberOptions = ["王晨", "赵林", "刘洋", "陈韵", "产品群组", "研究群组"];

/** 演示用农历日序文案（非真实历法换算） */
const LUNAR_DAY_LABELS = [
  "初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十",
  "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十",
  "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十",
];

const HOLIDAY_HINTS: Record<string, string> = {
  "2026-05-01": "劳动节",
};

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function dateKeyFromParts(y: number, m: number, d: number): string {
  return `${y}-${pad2(m)}-${pad2(d)}`;
}

function dateKeyFromDate(d: Date): string {
  return dateKeyFromParts(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

function parseDateKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function pseudoLunarDay(day: number, month: number): string {
  return LUNAR_DAY_LABELS[(day + month - 1) % 30];
}

function nowLabel() {
  return new Date().toLocaleString("zh-CN", { hour12: false });
}

function weekdayCn(d: Date): string {
  const labels = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  return labels[d.getDay()];
}

function monthTitle(cursor: Date): string {
  return `${cursor.getFullYear()}年${pad2(cursor.getMonth() + 1)}月`;
}

export function TasksPage() {
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);
  const [taskTab, setTaskTab] = useState<TaskTab>("my");
  const [scheduleView, setScheduleView] = useState<ScheduleView>("calendar");
  const [calendarMonth, setCalendarMonth] = useState(() => new Date(2026, 4, 1));
  const [selectedDateKey, setSelectedDateKey] = useState("2026-05-01");
  const [showCreate, setShowCreate] = useState(false);
  const [joinedIds, setJoinedIds] = useState<number[]>([2, 3, 4]);
  const [scheduleEntries, setScheduleEntries] = useState<ScheduleEntry[]>([
    { id: "s1", taskId: 2, dateKey: "2026-05-01", time: "08:32", tag: "工作日任务" },
    { id: "s2", taskId: 3, dateKey: "2026-05-01", time: "11:30", tag: "工作日任务" },
    { id: "s3", taskId: 4, dateKey: "2026-05-01", time: "15:00", tag: "工作日任务" },
  ]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState<TaskFrequency>("日频");
  const [assignee, setAssignee] = useState(memberOptions[0]);
  const [notifications, setNotifications] = useState<TaskNotification[]>([]);

  const countsByDate = useMemo(() => {
    const joinedSet = new Set(joinedIds);
    const map = new Map<string, number>();
    for (const e of scheduleEntries) {
      if (!joinedSet.has(e.taskId)) continue;
      map.set(e.dateKey, (map.get(e.dateKey) ?? 0) + 1);
    }
    return map;
  }, [scheduleEntries, joinedIds]);

  const calendarCells = useMemo(() => {
    const y = calendarMonth.getFullYear();
    const m = calendarMonth.getMonth();
    const first = new Date(y, m, 1);
    const lastDay = new Date(y, m + 1, 0).getDate();
    const startWeekdayMon0 = (first.getDay() + 6) % 7;
    const cells: Array<{ day: number | null; dateKey?: string }> = [];
    for (let i = 0; i < startWeekdayMon0; i++) cells.push({ day: null });
    for (let d = 1; d <= lastDay; d++) {
      cells.push({ day: d, dateKey: dateKeyFromParts(y, m + 1, d) });
    }
    return cells;
  }, [calendarMonth]);

  const selectedDate = useMemo(() => parseDateKey(selectedDateKey), [selectedDateKey]);

  const dayEntries = useMemo(() => {
    const joinedSet = new Set(joinedIds);
    const list = scheduleEntries
      .filter((e) => e.dateKey === selectedDateKey && joinedSet.has(e.taskId))
      .map((e) => ({
        ...e,
        task: tasks.find((t) => t.id === e.taskId),
      }))
      .sort((a, b) => a.time.localeCompare(b.time));
    return list;
  }, [scheduleEntries, selectedDateKey, tasks, joinedIds]);

  const listGrouped = useMemo(() => {
    const joinedSet = new Set(joinedIds);
    const filtered = scheduleEntries.filter((e) => joinedSet.has(e.taskId));
    const byDate = new Map<string, ScheduleEntry[]>();
    for (const e of filtered) {
      const arr = byDate.get(e.dateKey) ?? [];
      arr.push(e);
      byDate.set(e.dateKey, arr);
    }
    const keys = [...byDate.keys()].sort();
    return keys.map((key) => ({
      dateKey: key,
      entries: (byDate.get(key) ?? []).sort((a, b) => a.time.localeCompare(b.time)),
    }));
  }, [scheduleEntries, joinedIds]);

  const handleJoinSchedule = (task: TaskItem) => {
    const dk = taskTab === "my" ? selectedDateKey : dateKeyFromDate(new Date());
    setJoinedIds((prev) => {
      if (prev.includes(task.id)) return prev;
      setScheduleEntries((se) => [
        ...se,
        {
          id: `join-${task.id}-${Date.now()}`,
          taskId: task.id,
          dateKey: dk,
          time: "09:00",
          tag: "工作日任务",
        },
      ]);
      return [...prev, task.id];
    });
  };

  const handleCreateTask = () => {
    const cleanTitle = title.trim();
    const cleanDescription = description.trim();
    if (!cleanTitle || !cleanDescription) return;

    const id = Date.now();
    const newTask: TaskItem = {
      id,
      title: cleanTitle,
      description: cleanDescription,
      frequency,
      assignee,
    };

    setTasks((prev) => [newTask, ...prev]);
    setJoinedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setScheduleEntries((prev) => [
      {
        id: `create-${id}`,
        taskId: id,
        dateKey: selectedDateKey,
        time: "09:00",
        tag: "工作日任务",
      },
      ...prev,
    ]);
    setNotifications((prev) => [
      {
        id: Date.now() + 1,
        message: `已创建任务「${cleanTitle}」，并通知 ${assignee}`,
        time: nowLabel(),
      },
      ...prev,
    ]);
    setShowCreate(false);
    setTaskTab("my");
    setScheduleView("calendar");
    setTitle("");
    setDescription("");
    setFrequency("日频");
    setAssignee(memberOptions[0]);
  };

  const goPrevMonth = () => {
    setCalendarMonth((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  };

  const goNextMonth = () => {
    setCalendarMonth((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1));
  };

  const goToday = () => {
    const t = new Date();
    setCalendarMonth(new Date(t.getFullYear(), t.getMonth(), 1));
    setSelectedDateKey(dateKeyFromDate(t));
  };

  const todayKey = dateKeyFromDate(new Date());

  return (
    <div className="tasks-page">
      <section className="tasks-board">
        <header className="tasks-board-header">
          <div className="tasks-tabs">
            <button
              type="button"
              className={taskTab === "my" ? "active" : ""}
              onClick={() => setTaskTab("my")}
            >
              我的日程
            </button>
            <button
              type="button"
              className={taskTab === "recommended" ? "active" : ""}
              onClick={() => setTaskTab("recommended")}
            >
              推荐任务
            </button>
          </div>
          <button type="button" className="new-task-btn" onClick={() => setShowCreate((v) => !v)}>
            + 新建任务
          </button>
        </header>

        {showCreate ? (
          <div className="task-create-panel">
            <div className="task-create-row">
              <label htmlFor="task-title">任务名称</label>
              <input
                id="task-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="例如：早盘热点 10 分钟速览"
              />
            </div>
            <div className="task-create-row">
              <label htmlFor="task-desc">任务说明</label>
              <textarea
                id="task-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="描述任务目标、输出格式和时效要求..."
                rows={3}
              />
            </div>
            <div className="task-create-grid">
              <div className="task-create-row">
                <label htmlFor="task-frequency">频率</label>
                <select
                  id="task-frequency"
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value as TaskFrequency)}
                >
                  <option value="日频">日频</option>
                  <option value="周频">周频</option>
                  <option value="事件">事件</option>
                </select>
              </div>
              <div className="task-create-row">
                <label htmlFor="task-assignee">通知对象</label>
                <select
                  id="task-assignee"
                  value={assignee}
                  onChange={(e) => setAssignee(e.target.value)}
                >
                  {memberOptions.map((member) => (
                    <option key={member} value={member}>
                      {member}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="task-create-actions">
              <button type="button" className="btn-secondary" onClick={() => setShowCreate(false)}>
                取消
              </button>
              <button type="button" className="btn-primary" onClick={handleCreateTask}>
                创建并通知
              </button>
            </div>
          </div>
        ) : null}

        {taskTab === "my" ? (
          <div className="schedule-shell">
            <div className="schedule-main-card">
              <div className="schedule-subtabs">
                <button
                  type="button"
                  className={scheduleView === "calendar" ? "active" : ""}
                  onClick={() => setScheduleView("calendar")}
                >
                  日程
                </button>
                <button
                  type="button"
                  className={scheduleView === "list" ? "active" : ""}
                  onClick={() => setScheduleView("list")}
                >
                  列表
                </button>
              </div>

              {scheduleView === "calendar" ? (
                <div className="schedule-calendar-layout">
                  <div className="schedule-calendar-pane">
                    <div className="schedule-cal-toolbar">
                      <button type="button" className="schedule-cal-nav" onClick={goPrevMonth} aria-label="上月">
                        ‹
                      </button>
                      <span className="schedule-cal-title">{monthTitle(calendarMonth)}</span>
                      <button type="button" className="schedule-cal-nav" onClick={goNextMonth} aria-label="下月">
                        ›
                      </button>
                      <button type="button" className="schedule-cal-today" onClick={goToday}>
                        今天
                      </button>
                    </div>
                    <div className="schedule-weekdays">
                      {["周一", "周二", "周三", "周四", "周五", "周六", "周日"].map((w) => (
                        <span key={w}>{w}</span>
                      ))}
                    </div>
                    <div className="schedule-grid">
                      {calendarCells.map((cell, idx) => {
                        if (cell.day === null || !cell.dateKey) {
                          return <div key={`e-${idx}`} className="schedule-cell schedule-cell--empty" />;
                        }
                        const count = countsByDate.get(cell.dateKey) ?? 0;
                        const selected = cell.dateKey === selectedDateKey;
                        const isTodayCell = cell.dateKey === todayKey;
                        const m = calendarMonth.getMonth() + 1;
                        const lunar = pseudoLunarDay(cell.day, m);
                        const extra = count > 3 ? count - 3 : 0;
                        return (
                          <button
                            key={cell.dateKey}
                            type="button"
                            className={[
                              "schedule-cell",
                              selected ? "schedule-cell--selected" : "",
                              isTodayCell && !selected ? "schedule-cell--today" : "",
                            ]
                              .filter(Boolean)
                              .join(" ")}
                            onClick={() => setSelectedDateKey(cell.dateKey!)}
                          >
                            <span className="schedule-cell-day">{cell.day}</span>
                            <span className="schedule-cell-lunar">{lunar}</span>
                            {count > 0 ? (
                              <span className="schedule-cell-dots" aria-hidden="true">
                                {Array.from({ length: Math.min(count, 3) }).map((_, i) => (
                                  <i key={i} />
                                ))}
                                {extra > 0 ? <em className="schedule-cell-more">+{extra}</em> : null}
                              </span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <aside className="schedule-day-panel">
                    <header className="schedule-day-head">
                      <div className="schedule-day-date">
                        {pad2(selectedDate.getMonth() + 1)}月{pad2(selectedDate.getDate())}日
                      </div>
                      <div className="schedule-day-meta">
                        {weekdayCn(selectedDate)}
                        {HOLIDAY_HINTS[selectedDateKey] ? ` ${HOLIDAY_HINTS[selectedDateKey]}` : ""}
                      </div>
                      <div className="schedule-day-count">共 {dayEntries.length} 个任务</div>
                    </header>
                    <div className="schedule-day-list">
                      {dayEntries.length === 0 ? (
                        <p className="schedule-day-empty">当日暂无日程，可在「推荐任务」加入或新建任务。</p>
                      ) : (
                        dayEntries.map((row) => (
                          <article className="schedule-task-card" key={row.id}>
                            <time>{row.time}</time>
                            <h4>{row.task?.title ?? "任务"}</h4>
                            <div className="schedule-task-tag">
                              <i aria-hidden="true" />
                              <span>{row.tag}</span>
                            </div>
                          </article>
                        ))
                      )}
                    </div>
                  </aside>
                </div>
              ) : (
                <div className="schedule-list-view">
                  {listGrouped.length === 0 ? (
                    <div className="task-empty">还没有已排期的任务。</div>
                  ) : (
                    listGrouped.map((group) => (
                      <section className="schedule-list-group" key={group.dateKey}>
                        <h3 className="schedule-list-date">{group.dateKey}</h3>
                        <ul>
                          {group.entries.map((e) => {
                            const task = tasks.find((t) => t.id === e.taskId);
                            return (
                              <li key={e.id}>
                                <span className="schedule-list-time">{e.time}</span>
                                <span className="schedule-list-title">{task?.title ?? "任务"}</span>
                                <span className="schedule-list-tag">{e.tag}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </section>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="task-cards-grid">
            {tasks.length === 0 ? (
              <div className="task-empty">暂无推荐任务。</div>
            ) : (
              tasks.map((task) => (
                <article className="task-card" key={task.id}>
                  <div className="task-card-head">
                    <h3>{task.title}</h3>
                    <span>{task.frequency}</span>
                  </div>
                  <p>{task.description}</p>
                  <div className="task-card-actions">
                    <button type="button" className="btn-primary" onClick={() => handleJoinSchedule(task)}>
                      {joinedIds.includes(task.id) ? "已加入日程" : "加入日程"}
                    </button>
                    <button type="button" className="btn-secondary">
                      查看详情
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </section>

      <aside className="task-notify-board">
        <h4>通知记录</h4>
        {notifications.length === 0 ? (
          <p className="task-notify-empty">创建任务后，这里会显示已通知到人。</p>
        ) : (
          <ul>
            {notifications.map((notice) => (
              <li key={notice.id}>
                <p>{notice.message}</p>
                <span>{notice.time}</span>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}
