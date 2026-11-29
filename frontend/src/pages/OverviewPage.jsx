import "./PrincipalOverview.css";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getTimetableApi } from "../api/timetable.api";
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  CreditCard,
  MessageSquare,
  PlayCircle,
  QrCode,
  Trophy,
  UserPlus,
  Users,
} from "lucide-react";
import { useOutletContext } from "react-router-dom";
import {
  Card,
  Child,
  Quick,
  ScheduleRow,
  Stat,
  Attention,
} from "../components/common/UI";
import { children, todayLectures } from "../data/mockData";

function Principal({ go }) {
  const { token } = useAuth();
  const [lectures, setLectures] = useState([]);
  const [scheduleError, setScheduleError] = useState("");
  useEffect(() => {
    if (!token) return;
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date());
    const dateParts = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    const today = dateParts.year + "-" + dateParts.month + "-" + dateParts.day;
    let active = true;
    getTimetableApi(token, today)
      .then((r) => {
        if (active) setLectures(r.entries || []);
      })
      .catch((e) => {
        if (active)
          setScheduleError(e.message || "Unable to load today’s timetable.");
      });
    return () => {
      active = false;
    };
  }, [token]);
  return (
    <>
      <div className="stats">
        <Stat
          icon={Users}
          label="Total students"
          value="248"
          detail="+12 this month"
        />
        <Stat
          icon={BookOpen}
          label="Active teachers"
          value="18"
          detail="16 present today"
        />
        <Stat
          icon={CheckCircle2}
          label="Today's attendance"
          value="94.2%"
          detail="+2.4% vs last week"
        />
        <Stat
          icon={CreditCard}
          label="Fees collected"
          value="₹8.42L"
          detail="₹1.18L pending"
        />
      </div>
      <div className="grid-main">
        <Card
          title="Today's schedule"
          action="View timetable"
          onAction={() => go("timetable")}
        >
          <div className="schedule">
            {scheduleError ? (
              <p className="people-state">{scheduleError}</p>
            ) : lectures.length ? (
              lectures.map((x) => (
                <div className="schedule-row" key={x.id}>
                  <div className="schedule-time">
                    <strong>{x.startTime}</strong>
                    <span>{x.endTime}</span>
                  </div>
                  <div className="schedule-copy">
                    <strong>{x.subject}</strong>
                    <span>
                      {x.className}
                      {x.room ? " · " + x.room : ""}
                    </span>
                    <small>{x.teacher?.name || "Teacher not assigned"}</small>
                  </div>
                </div>
              ))
            ) : (
              <div className="people-state">
                No lectures scheduled for today.{" "}
                <button className="secondary" onClick={() => go("timetable")}>
                  Set timetable
                </button>
              </div>
            )}
          </div>
        </Card>
        <Card title="Needs attention">
          <div className="attention">
            <Attention
              icon={CreditCard}
              title="Fee payments"
              text="23 students have pending fees"
              tone="amber"
            />
            <Attention
              icon={Users}
              title="Attendance"
              text="8 students below 75% attendance"
              tone="red"
            />
            <Attention
              icon={ClipboardList}
              title="Homework"
              text="5 classes have overdue homework"
              tone="green"
            />
          </div>
        </Card>
      </div>
      <div className="quick-grid">
        <Quick
          icon={CalendarDays}
          title="Set timetable"
          text="Plan daily, weekly or monthly lectures"
          onClick={() => go("timetable")}
        />
        <Quick
          icon={UserPlus}
          title="Add people"
          text="Create student, teacher or parent records"
          onClick={() => go("students")}
        />
        <Quick
          icon={CreditCard}
          title="Manage fees"
          text="Track paid and pending fees"
          onClick={() => go("fees")}
        />
        <Quick
          icon={MessageSquare}
          title="Send notice"
          text="Notify parents and students"
          onClick={() => go("notices")}
        />
      </div>
    </>
  );
}
function Teacher({ go }) {
  return (
    <>
      <div className="stats">
        <Stat
          icon={BookOpen}
          label="Active chapters"
          value="7"
          detail="2 in progress today"
        />
        <Stat
          icon={Users}
          label="My students"
          value="86"
          detail="Across 4 classes"
        />
        <Stat
          icon={CheckCircle2}
          label="My attendance"
          value="100%"
          detail="Present this month"
        />
        <Stat
          icon={ClipboardList}
          label="Homework"
          value="12"
          detail="4 awaiting review"
        />
      </div>
      <div className="grid-main">
        <Card
          title="Today's teaching"
          action="Full timetable"
          onAction={() => go("timetable")}
        >
          <div className="schedule">
            {todayLectures.slice(0, 3).map((x) => (
              <ScheduleRow key={x.time} {...x} />
            ))}
          </div>
        </Card>
        <Card title="Chapter in progress">
          <div className="chapter-focus">
            <div className="chapter-icon">
              <PlayCircle size={23} />
            </div>
            <div>
              <span>PHYSICS · CLASS 12</span>
              <h3>Electrostatics</h3>
              <p>Chapter 4 · 62% completed</p>
            </div>
            <button onClick={() => go("chapters")}>Continue</button>
          </div>
        </Card>
      </div>
      <div className="quick-grid three">
        <Quick
          icon={PlayCircle}
          title="Start chapter"
          text="Begin or continue today's chapter"
          onClick={() => go("chapters")}
        />
        <Quick
          icon={ClipboardList}
          title="Give homework"
          text="Send a note or task to students"
          onClick={() => go("homework")}
        />
        <Quick
          icon={CheckCircle2}
          title="Mark attendance"
          text="Record your lecture presence"
          onClick={() => go("attendance")}
        />
      </div>
    </>
  );
}
function Student({ go }) {
  return (
    <>
      <div className="stats">
        <Stat
          icon={CalendarDays}
          label="Today's lectures"
          value="4"
          detail="Next: Physics at 10:00"
        />
        <Stat
          icon={CheckCircle2}
          label="Attendance"
          value="94%"
          detail="Excellent standing"
        />
        <Stat
          icon={ClipboardList}
          label="Homework"
          value="3"
          detail="1 due tomorrow"
        />
        <Stat
          icon={Trophy}
          label="Average score"
          value="88%"
          detail="+4% this month"
        />
      </div>
      <div className="grid-main">
        <Card
          title="Today's lectures"
          action="Full timetable"
          onAction={() => go("timetable")}
        >
          <div className="schedule">
            {todayLectures.map((x) => (
              <ScheduleRow key={x.time} {...x} />
            ))}
          </div>
        </Card>
        <Card title="Quick attendance">
          <div className="qr-card">
            <div className="qr-box">
              <QrCode size={55} />
            </div>
            <div>
              <h3>Mark lecture attendance</h3>
              <p>
                Scan the QR code shown by your teacher when you enter the class.
              </p>
              <button className="primary" onClick={() => go("attendance")}>
                Open scanner <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </Card>
      </div>
      <div className="quick-grid three">
        <Quick
          icon={ClipboardList}
          title="View homework"
          text="3 assignments need your attention"
          onClick={() => go("homework")}
        />
        <Quick
          icon={Trophy}
          title="My results"
          text="See test marks and reports"
          onClick={() => go("results")}
        />
        <Quick
          icon={MessageSquare}
          title="School notices"
          text="2 new messages from the principal"
          onClick={() => go("notices")}
        />
      </div>
    </>
  );
}
function Parent({ go }) {
  return (
    <>
      <div className="stats">
        <Stat icon={Users} label="Children" value="2" detail="Both enrolled" />
        <Stat
          icon={CreditCard}
          label="Fees pending"
          value="₹18,500"
          detail="Due 10 October"
        />
        <Stat
          icon={CheckCircle2}
          label="Attendance"
          value="92%"
          detail="Average across children"
        />
        <Stat
          icon={Trophy}
          label="Latest average"
          value="86%"
          detail="+3% this term"
        />
      </div>
      <div className="grid-main">
        <Card
          title="Children overview"
          action="View children"
          onAction={() => go("children")}
        >
          <div className="child-list">
            {children.map((x) => (
              <Child key={x.name} {...x} />
            ))}
          </div>
        </Card>
        <Card title="Important notice">
          <div className="notice-card">
            <div className="notice-icon">
              <MessageSquare size={19} />
            </div>
            <div>
              <span>FROM PRINCIPAL · TODAY</span>
              <h3>Parent meeting this Saturday</h3>
              <p>
                We will discuss mid-term performance and upcoming test schedule.
              </p>
              <button onClick={() => go("notices")}>
                Read notice <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}
export default function OverviewPage() {
  const { role, go } = useOutletContext();
  return role === "principal" ? (
    <Principal go={go} />
  ) : role === "teacher" ? (
    <Teacher go={go} />
  ) : role === "student" ? (
    <Student go={go} />
  ) : (
    <Parent go={go} />
  );
}
