const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Sim3D-DzNlWKED.js","./icons-DTiv6EBW.js","./index-C1SPMTkn.js","./pinia-K8hiFLf7.js","./index-CU2JdPxH.css"])))=>i.map(i=>d[i]);
import{p as e}from"./usePyodide-CMFYJ2Lp.js";import{E as t,W as n,c as r,ct as i,f as a,j as o,l as s,lt as c,m as l,o as u,p as d,r as f,s as p,u as m,ut as h,w as g,x as ee,z as _}from"./icons-DTiv6EBW.js";import{G as v,W as te,h as y,t as ne}from"./index-C1SPMTkn.js";import{c as re,n as ie,o as b,r as ae}from"./pyWorker-AIJy1V0x.js";function oe(e){let t=[],n=[];for(let r of String(e).split(`
`))if(r.startsWith(`@@PYLSIM `))try{t.push(JSON.parse(r.slice(9)))}catch{n.push(r)}else n.push(r);return{events:t,lines:n}}function se(e){let t={layout:null,end:0,poses:{},waits:[],log:[],pieceEv:[]};for(let n of e)t.end=Math.max(t.end,n.t||0,n.t1||0),n.k===`layout`?t.layout=n:n.k===`pose`?(t.poses[n.arm]=t.poses[n.arm]||[]).push({t:n.t,p:n.p,vac:!!n.vac,held:n.held??null}):n.k===`wait`?t.waits.push(n):n.k===`vac`&&t.pieceEv.push(n),n.k!==`pose`&&n.k!==`layout`&&t.log.push(n);return t}function x(e,t,n){let r=!1;for(let i of e.pieceEv){if(i.t>n)break;i.arm===t&&(r=!!i.on)}return r}function S(e,t,n){let r=e.poses[t];if(!r||!r.length)return null;let i={...r[r.length-1]};if(n<=r[0].t)i={...r[0]};else for(let e=1;e<r.length;e++){let t=r[e-1],a=r[e];if(n<=a.t){let e=a.t>t.t?(n-t.t)/(a.t-t.t):1;i={t:n,p:t.p.map((t,n)=>t+(a.p[n]-t)*e),held:t.held};break}}return i.vac=x(e,t,n),i}function ce(e,t){return e.waits.filter(e=>e.t0<=t&&t<e.t1)}function C(e,t){if(!e.layout)return[];let n=e.layout.pieces.map(e=>({...e})),r=new Map(n.map(e=>[e.id,e]));for(let n of e.pieceEv){if(n.t>t)break;n.on&&n.held!=null&&(r.get(n.held).by=n.arm),!n.on&&n.piece&&Object.assign(r.get(n.piece.id),n.piece)}for(let r of n){if(!r.by)continue;let n=S(e,r.by,t);if(n){let[t,i]=w(e.layout,r.by,n.p[0],n.p[1]);r.x=t,r.y=i}}return n}function w(e,t,n,r){let[i,a,o]=e.bases[t],s=Math.cos(o*Math.PI/180),c=Math.sin(o*Math.PI/180);return[i+s*n-c*r,a+c*n+s*r]}function le(e){let t=e.t.toFixed(3).padStart(7);return e.k===`cmd`?`${t}  程式 → ${e.arm}:${e.ch}  ${e.text}`:e.k===`reply`?`${t}  ${e.arm}:${e.ch} → 程式  ${e.text}`:e.k===`feed`?`${t}  ${e.arm}:${e.ch} → 程式  回饋 ${e.n} 筆,${e.text}`:e.k===`wait`?`${t}  程式 等 ${e.on} ${(e.t1-e.t0).toFixed(2)} 秒(${e.why})`:e.k===`alarm`?`${t}  ${e.arm} 報警 ${e.code}:${e.text}`:e.k===`vac`?`${t}  ${e.arm} 真空${e.on?`開,吸住棋子`:`關,放下棋子`}`:e.k===`mode`?`${t}  ${e.arm} ${e.text}`:e.k===`log`?`${t}  ${e.who}:${e.text}`:`${t}  ${e.k}`}var ue=`"""pylsim:OOXX 井字棋機器人的教學模擬器(P0 試做)

比照 ooxx(github.com/friencdking0000/ooxx,commit 51b71ad)的真實流程:
  程式送指令(30003)→ 手臂回覆 "ErrorID,{},指令();" → 程式讀回饋(30004)等到位 → 下一個指令
用的是「虛擬時鐘」:手臂動 0.6 秒,模擬只把時鐘往前撥 0.6 秒,不用真的等,所以一盤 1 秒內就算完,
網頁再照時間軸慢慢播放。每件事都用 emit() 記成一筆事件(印出 "@@PYLSIM " + JSON,網頁拿去畫圖)。

介面名稱沿用 ooxx 數位孿生的寫法(Twin、Arm.move_l / grip / release / pose);只用標準庫。
數字來源:
  動作時間 0.25 s 加減速 + 距離 ÷ (5 mm/s × 速度%)     Arena/robot_sim.py(估計值)
  到位:位置 0.3 s 內不動才算                           Calib/common.py sync_move
  搆得到的半徑 220~420 mm                              Arena/robot_sim.py SimHandArm.ik
  直線路徑中段出界 → 報警 23                           MG400/README.md
  真空碰到棋子才開、開了停 2.5 s                        Arena/mover.py touch / VAC_DWELL
  偏著吸最多 25 mm                                     Arena/carrier.py GRIP_OFF_MAX
"""
import json
import math

R_MIN, R_MAX = 220.0, 420.0       # 搆得到的半徑(mm,手臂自己的座標)
Z_HOVER = -40.0                    # 移動高度
Z_SURF = -158.0                    # 桌面 / 棋盤面高度
PIECE_H = 8.0                      # 棋子厚度
GRIP_R = 25.0                      # 吸盤離棋子中心多遠還吸得到
ACCEL_S = 0.25                     # 每段動作的加減速時間
MM_PER_S_PER_PCT = 5.0             # 速度 1% 約 5 mm/s
SETTLE_S = 0.3                     # 位置不動多久才算到位
FEED_DT = 0.008                    # 30004 回饋約 8 ms 一筆
VAC_DWELL = 2.5                    # 開真空後停多久
TOUCH_SPEED = 5                    # 往下探的速度(%)
LATENCY = 0.001                    # 網路單程延遲(秒)
MODES = {4: "未使能", 5: "空閒", 7: "運行", 9: "報警"}
PARK = {"A": (0.0, -240.0), "B": (0.0, 240.0)}   # 各自座標的停放點(轉離棋盤)


class ReachError(Exception):
    """目標搆不到:程式自己先檢查,指令不會送出去"""


class AlarmError(Exception):
    """手臂報警(mode 9):要 clear_error() 才能繼續"""
    def __init__(self, code, msg):
        super().__init__("報警 %d:%s" % (code, msg))
        self.code = code


class InterferenceError(Exception):
    """兩支手臂太近(P1 才檢查)"""


def _r(v, n=1):
    return round(float(v), n)


class Twin:
    """整個場地:時鐘、擺位、棋子,和事件紀錄"""

    def __init__(self, scenario=None, echo=True):
        sc = scenario or {}
        self.now = 0.0
        self.echo = echo
        self.events = []
        # 世界座標 = A 的座標。B 的底座在 A 前方 380 mm、轉 180°(面對面)
        self.bases = {"A": (0.0, 0.0, 0.0), "B": (380.0, 0.0, 180.0)}
        self.board = tuple(sc.get("board", (190.0, 230.0)))    # 棋盤中心(世界座標)
        self.cell = float(sc.get("cell", 90.0))                # 一格多大
        self.piles = {"X": tuple(sc.get("pile_x", (-80.0, 280.0))), "O": tuple(sc.get("pile_o", (460.0, 280.0)))}
        self.pieces = []
        for kind, (x, y) in self.piles.items():
            for k in range(int(sc.get("stack", 5))):
                self.pieces.append({"id": len(self.pieces), "kind": kind, "x": x, "y": y, "z": Z_SURF + PIECE_H * (k + 1), "by": None})
        self.arms = {}
        self.emit("layout", bases=self.bases, board=self.board, cell=self.cell, piles=self.piles,
                  r=[R_MIN, R_MAX], parks={k: list(v) + [Z_HOVER, 0.0] for k, v in PARK.items()}, z_surf=Z_SURF,
                  pieces=[dict(p) for p in self.pieces])

    # ---- 事件 ----
    def emit(self, k, t=None, **kw):
        ev = {"k": k, "t": _r(self.now if t is None else t, 3)}
        ev.update(kw)
        self.events.append(ev)
        if self.echo:
            print("@@PYLSIM " + json.dumps(ev, ensure_ascii=False, separators=(",", ":")))
        return ev

    def log(self, text):
        """寫一筆到「學生程式」泳道"""
        self.emit("log", who="程式", text=str(text))

    # ---- 座標 ----
    def to_local(self, arm, x, y):
        bx, by, yaw = self.bases[arm]
        c, s = math.cos(math.radians(yaw)), math.sin(math.radians(yaw))
        dx, dy = x - bx, y - by
        return c * dx + s * dy, -s * dx + c * dy

    def to_world(self, arm, x, y):
        bx, by, yaw = self.bases[arm]
        c, s = math.cos(math.radians(yaw)), math.sin(math.radians(yaw))
        return bx + c * x - s * y, by + s * x + c * y

    def cell_xy(self, cell, arm=None):
        """第 cell 格(0~8)的中心;給 arm 就換成那支手臂的座標"""
        r, c = divmod(int(cell), 3)
        x, y = self.board[0] + (c - 1) * self.cell, self.board[1] + (1 - r) * self.cell
        return self.to_local(arm, x, y) if arm else (x, y)

    def pile_xy(self, kind, arm=None):
        x, y = self.piles[kind]
        return self.to_local(arm, x, y) if arm else (x, y)

    def parts(self):
        return [dict(p) for p in self.pieces]

    def read_board(self):
        """「已經做好的讀盤」:每格是 X、O 或空格"""
        b = [" "] * 9
        for p in self.pieces:
            if p["by"]:
                continue
            for i in range(9):
                cx, cy = self.cell_xy(i)
                if abs(p["x"] - cx) < self.cell / 2 and abs(p["y"] - cy) < self.cell / 2:
                    b[i] = p["kind"]
        return b


class Arm:
    """一支 MG400。座標是它自己的:底座在原點,單位 mm"""

    def __init__(self, twin, name="A"):
        self.t, self.name = twin, name
        self.p = list(PARK[name]) + [Z_HOVER, 0.0]      # 停放點:背對棋盤
        self.mode_ = 5
        self.held = None
        self.vac = False
        twin.arms[name] = self
        twin.emit("pose", arm=name, p=[_r(v) for v in self.p], vac=False)

    # ---- 讀狀態 ----
    def pose(self):
        x, y, z, r = self.p
        return {"x": x, "y": y, "z": z, "r": r}

    def mode(self):
        return self.mode_

    # ---- 底層:送一個指令、等回覆 ----
    def _send(self, ch, text, err=0):
        t = self.t
        t.emit("cmd", arm=self.name, ch=ch, text=text)
        t.now += 2 * LATENCY
        t.emit("reply", arm=self.name, ch=ch, text="%d,{},%s;" % (err, text))
        return err

    def _check_alarm(self):
        if self.mode_ == 9:
            raise AlarmError(self.alarm, "還沒清除報警(先呼叫 clear_error())")

    def _move(self, target, speed, cmd="MovL"):
        """送一個運動指令,等到位(比照 sync_move:回饋看到 mode 7 → 5、位置 0.3 s 不動)"""
        t = self.t
        x, y, z, r = target
        text = "%s(%.1f,%.1f,%.1f,%.1f)" % (cmd, x, y, z, r)
        self._send("30003", text)
        t0, start = t.now, list(self.p)
        dist = math.dist(start[:3], target[:3])
        dur = ACCEL_S + dist / (MM_PER_S_PER_PCT * max(1, min(100, speed)))
        t.emit("pose", arm=self.name, p=[_r(v) for v in start], vac=self.vac, held=self._held_id())
        t.now += dur
        self.p = list(target)
        t.emit("pose", arm=self.name, p=[_r(v) for v in self.p], vac=self.vac, held=self._held_id())
        t.now += SETTLE_S
        t.emit("feed", arm=self.name, ch="30004", n=int((t.now - t0) / FEED_DT),
               text="mode 7→5,位置 %.1f s 不動 → 到位" % SETTLE_S)
        t.emit("wait", who="程式", on=self.name, t0=_r(t0, 3), t1=_r(t.now, 3), why="等 %s 到位" % self.name)

    def _held_id(self):
        return self.held["id"] if self.held else None

    # ---- 學生用的介面 ----
    def move_l(self, x=None, y=None, z=None, r=None, rx=None, ry=None, rz=None, speed=40):
        """直線運動到 (x, y, z, r);沒給的維持現在的值。rx、ry 是孿生六軸的寫法,MG400 四軸用不到,忽略;rz 當 r"""
        self._check_alarm()
        p = self.p
        if r is None and rz is not None:
            r = rz
        target = [p[0] if x is None else float(x), p[1] if y is None else float(y),
                  p[2] if z is None else float(z), p[3] if r is None else float(r)]
        rad = math.hypot(target[0], target[1])
        if not (R_MIN <= rad <= R_MAX):
            raise ReachError("%s 搆不到 (%.0f, %.0f):半徑 %.0f mm,要在 %.0f~%.0f mm 之間" % (self.name, target[0], target[1], rad, R_MIN, R_MAX))
        # 直線路徑中段出界:控制器規劃時就拒絕(真實的報警 23)
        for k in range(1, 25):
            q = [p[i] + (target[i] - p[i]) * k / 25 for i in range(2)]
            if not (R_MIN - 1 <= math.hypot(*q) <= R_MAX + 1):
                text = "MovL(%.1f,%.1f,%.1f,%.1f)" % tuple(target)
                self._send("30003", text, err=-1)
                self.mode_, self.alarm = 9, 23
                self.t.emit("alarm", arm=self.name, code=23, text="直線運動的路徑中段超出工作範圍")
                raise AlarmError(23, "直線運動的路徑中段超出工作範圍(先縮回、轉向,再伸出)")
        self._move(target, speed)

    def clear_error(self):
        self._send("29999", "ClearError()")
        self.mode_ = 5
        self.t.emit("mode", arm=self.name, mode=5, text="報警已清除")

    def _top_piece(self):
        wx, wy = self.t.to_world(self.name, self.p[0], self.p[1])
        best = None
        for q in self.t.pieces:
            if q["by"] is None and math.hypot(q["x"] - wx, q["y"] - wy) <= GRIP_R:
                if best is None or q["z"] > best["z"]:
                    best = q
        return best

    def _surface(self):
        """吸盤正下方最高的東西(棋子頂面或桌面)"""
        wx, wy = self.t.to_world(self.name, self.p[0], self.p[1])
        tops = [q["z"] for q in self.t.pieces if q["by"] is None and math.hypot(q["x"] - wx, q["y"] - wy) <= 41]
        return max(tops + [Z_SURF])

    def grip(self):
        """往下探到「碰到」;碰到的是棋子才開真空(碰到才開),吸住後抬起。回傳有沒有吸到"""
        self._check_alarm()
        if self.held:
            return True
        q = self._top_piece()
        surf = q["z"] if q else self._surface()
        x, y, z0, r = self.p
        self._move([x, y, surf + 6, r], 40)
        self._move([x, y, surf, r], TOUCH_SPEED)
        if q is None:
            self.t.emit("log", who=self.name, text="碰到的是桌面或棋子邊緣,不開真空")
            self._move([x, y, z0, r], 40)
            return False
        self._send("29999", "DOExecute(1,1)")
        self.vac, self.held = True, q
        q["by"] = self.name
        self.t.emit("vac", arm=self.name, on=True, held=q["id"])      # 送出 DOExecute 的當下真空就開了
        t0 = self.t.now
        self.t.now += VAC_DWELL
        self.t.emit("wait", who="程式", on=self.name, t0=_r(t0, 3), t1=_r(self.t.now, 3), why="停 %.1f 秒讓真空吸穩" % VAC_DWELL)
        self._move([x, y, z0, r], 40)
        return True

    def release(self):
        """往下放到正下方的表面上,關真空,抬起"""
        self._check_alarm()
        x, y, z0, r = self.p
        q = self.held
        if q is None:
            self._send("29999", "DOExecute(1,0)")
            return
        surf = self._surface()
        self._move([x, y, surf + PIECE_H + 2, r], 40)
        self._send("29999", "DOExecute(1,0)")
        wx, wy = self.t.to_world(self.name, x, y)
        q.update(x=wx, y=wy, z=surf + PIECE_H, by=None)
        self.vac, self.held = False, None
        self.t.emit("vac", arm=self.name, on=False, held=None, piece=dict(q))
        self._move([x, y, z0, r], 40)

    def move_j(self, joints, speed=60):
        raise NotImplementedError("P0 試做還沒有關節運動,請用 move_l")
`,de=`# 模擬視窗 P0 試做:B 從 O 疊拿一顆,放到中間格(格 4)
# 先故意直接走直線,看手臂為什麼報警;再改成「縮回 → 轉向 → 伸出」
import math
from pylsim import Twin, Arm, AlarmError, ReachError

t = Twin()
b = Arm(t, "B")


def goto(arm, x, y, r_in=260, step=30):
    """縮回到半徑 r_in → 沿圓弧轉向(每段 step 度)→ 伸出到 (x, y)(真實專題 mover.Arm.goto 的做法)"""
    p = arm.pose()
    a0, a1 = math.atan2(p["y"], p["x"]), math.atan2(y, x)
    d = (a1 - a0 + math.pi) % (2 * math.pi) - math.pi      # 轉最短的那一邊
    arm.move_l(x=r_in * math.cos(a0), y=r_in * math.sin(a0))
    n = max(1, int(abs(math.degrees(d)) // step) + 1)
    for k in range(1, n + 1):
        a = a0 + d * k / n
        arm.move_l(x=r_in * math.cos(a), y=r_in * math.sin(a))
    arm.move_l(x=x, y=y)


try:
    b.move_l(*t.cell_xy(4, "B"))          # 直接走直線:路徑會經過底座旁邊
except AlarmError as e:
    print("出事了:", e)
    b.clear_error()

try:
    b.move_l(*t.cell_xy(0, "B"))          # 格 0 離 B 太遠
except ReachError as e:
    print("沒送出:", e)

goto(b, *t.pile_xy("O", "B"))
print("吸到了嗎?", b.grip())
goto(b, *t.cell_xy(4, "B"))
b.release()
goto(b, 0, 240)                            # 回停放點
print("盤面:", t.read_board())
print("總共 %.1f 秒" % t.now)
`,T=e({default:()=>O}),fe={class:`probs-wrap sim-page`},pe={class:`sp-h`},me={class:`sim-bar`},he={key:2,class:`muted`},ge={key:3,class:`sim-err`},_e={id:`sim-metrics`,class:`sim-metrics`},ve={key:0},ye={class:`sim-grid`},be={class:`sim-view`},xe={class:`sim-tabs`,role:`group`,"aria-label":`視圖`},Se=[`aria-pressed`],Ce=[`aria-pressed`],we=[`viewBox`],Te=[`cx`,`cy`,`r`],Ee=[`cx`,`cy`,`r`],De=[`x`,`y`,`width`,`height`],Oe=[`x`,`y`],ke=[`cx`,`cy`],Ae=[`x`,`y`],je=[`points`],Me=[`cx`,`cy`],Ne=[`x`,`y`],Pe=[`cx`,`cy`],Fe={class:`sim-z`},Ie={class:`sim-zbar`},Le={class:`sim-time`},Re=[`aria-label`,`disabled`],ze=[`max`],Be={class:`sim-t`},Ve={class:`sim-lanes`,"aria-label":`泳道:程式在等誰、手臂什麼時候在動`},He={class:`lane-n`},Ue=[`viewBox`],We=[`x`,`y`,`width`],Ge=[`x1`,`x2`],Ke={class:`sim-now muted`},qe={class:`sim-side`},Je={id:`sim-log`,class:`sim-log`},Ye={class:`sim-out`},Xe={class:`sim-code`},Ze=5e6,E=230,D=1e3,O={__name:`SimPage`,setup(e){let x=l(()=>ne(()=>import(`./Sim3D-DzNlWKED.js`),__vite__mapDeps([0,1,2,3,4]),import.meta.url)),T=_(de),O=_(!1),k=_([]),A=_([]),j=u(()=>se(A.value)),M=_(0),N=_(!1),P=_(2),F=_({load:null,run:null,events:0,fps:null,heap:null}),I=_(``),L=_(!1);async function Qe(){W(),O.value=!0,I.value=``,k.value=[],A.value=[],M.value=0;let e=``,t=performance.now();try{await ae()}catch(e){I.value=e.message,O.value=!1;return}let n=performance.now();F.value={load:b.value===`ready`&&n-t<50?0:(n-t)/1e3,run:null,events:0,fps:null,heap:null};let r=null,i=await ie({code:T.value,files:{"pylsim.py":ue},stdin:[],maxLines:2e6,maxOut:Ze},{started(){r=performance.now()},out(t){e+=t+`
`}},3e4),a=performance.now(),o=oe(e);A.value=o.events,k.value=o.lines.filter((e,t,n)=>e||t<n.length-1),i.error&&k.value.push(i.error.text||i.error.type+`: `+i.error.msg);let s=i.stopped?i.stopped===`timeout`?`超過 30 秒還沒跑完,已停止`:`已停止`:``,c=i.outCut?`輸出超過上限,只收到前 ${o.events.length} 筆事件,後面的沒有播放`:``;(s||c)&&(I.value=s&&c?s+`;而且`+c+`(程式是不是停不下來?)`:s||c+`(程式是不是停不下來?)`),(i.fatal||i.crashed)&&(I.value=i.fatal||`Python 當掉了,請再按一次執行`),F.value.run=r?a-r:null,F.value.events=o.events.length,F.value.heap=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):null,O.value=!1,o.events.length&&U()}function $e(){re(`user`)}let R=0,z=0,B=0,V=0;function H(e){if(!N.value)return;let t=z?(e-z)/1e3:0;z=e,B++,e-V>=1e3&&(F.value.fps=Math.round(B*1e3/(e-V)),B=0,V=e),M.value=Math.min(j.value.end,M.value+t*P.value),M.value>=j.value.end?N.value=!1:R=requestAnimationFrame(H)}function U(){M.value>=j.value.end&&(M.value=0),N.value=!0,z=0,B=0,V=performance.now(),R=requestAnimationFrame(H)}function W(){N.value=!1,cancelAnimationFrame(R)}ee(W);let G={x0:-170,x1:550,y0:-300,y1:420},K=e=>e-G.x0,q=e=>G.y1-e,J=u(()=>j.value.layout);function et(e){let t=S(j.value,e,M.value);if(!t||!J.value)return null;let[n,r]=J.value.bases[e],[i,a]=w(J.value,e,t.p[0],t.p[1]),o=i-n,s=a-r,c=Math.atan2(s,o)+Math.acos(Math.min(1,Math.hypot(o,s)/460)),l=n+E*Math.cos(c),u=r+E*Math.sin(c);return{name:e,bx:K(n),by:q(r),ex:K(l),ey:q(u),x:K(i),y:q(a),z:t.p[2],vac:t.vac,busy:tt(e)}}function tt(e){let t=j.value.poses[e]||[];for(let e=1;e<t.length;e++)if(t[e-1].t<=M.value&&M.value<t[e].t)return t[e-1].p.some((n,r)=>n!==t[e].p[r]);return!1}let Y=u(()=>[`A`,`B`].map(et).filter(Boolean)),nt=u(()=>C(j.value,M.value)),X=u(()=>{if(!J.value)return[];let[e,t]=J.value.board,n=J.value.cell;return Array.from({length:9},(r,i)=>({i,x:K(e+(i%3-1)*n-n/2),y:q(t+(1-Math.floor(i/3))*n+n/2),s:n}))}),rt=e=>Math.max(0,Math.min(100,(e+170)/170*100)),Z=[`程式`,`A`,`B`],Q=e=>j.value.end?e/j.value.end*D:0,it=u(()=>{let e=[];for(let t of j.value.waits)e.push({lane:0,x:Q(t.t0),w:Math.max(1,Q(t.t1)-Q(t.t0)),cls:`wait-`+t.on});for(let t of[`A`,`B`]){let n=j.value.poses[t]||[];for(let r=1;r<n.length;r++)n[r-1].p.some((e,t)=>e!==n[r].p[t])&&e.push({lane:Z.indexOf(t),x:Q(n[r-1].t),w:Math.max(1,Q(n[r].t)-Q(n[r-1].t)),cls:`move`})}for(let t of j.value.log)t.k===`alarm`&&e.push({lane:Z.indexOf(t.arm),x:Q(t.t),w:4,cls:`alarm`});return e}),$=u(()=>ce(j.value,M.value).map(e=>e.why)),at=u(()=>j.value.log.filter(e=>e.t<=M.value).slice(-40).map(le).reverse());return(e,l)=>(g(),m(`div`,fe,[p(`h1`,pe,[d(y,{name:`compass`,size:26}),l[6]||=p(`span`,null,`模擬視窗(試做)`,-1)]),l[20]||=p(`p`,{class:`muted`},`OOXX 井字棋機器人的手臂在瀏覽器裡模擬。按「執行」,程式和模擬器一起算完,再照時間播放:看手臂怎麼動、程式在等誰、每一則指令和回覆。`,-1),p(`div`,me,[O.value?(g(),m(`button`,{key:1,class:`btn line`,onClick:$e},[d(y,{name:`square`,size:16}),l[8]||=a(`停止`,-1)])):(g(),m(`button`,{key:0,id:`sim-run`,class:`btn gold`,onClick:Qe},[d(y,{name:`play`,size:16}),l[7]||=a(`執行`,-1)])),O.value?(g(),m(`span`,he,h(n(b)===`ready`?`執行中…`:`第一次要下載 Python,請稍等…`),1)):s(``,!0),I.value?(g(),m(`span`,ge,[d(y,{name:`circle-alert`,size:16}),a(h(I.value),1)])):s(``,!0)]),p(`p`,_e,[p(`span`,null,[l[9]||=a(`Python 載入 `,-1),p(`b`,null,h(F.value.load==null?`–`:F.value.load===0?`已載好`:F.value.load.toFixed(1)+` 秒`),1)]),p(`span`,null,[l[10]||=a(`執行 `,-1),p(`b`,null,h(F.value.run==null?`–`:Math.round(F.value.run)+` ms`),1)]),p(`span`,null,[l[11]||=a(`事件 `,-1),p(`b`,null,h(F.value.events),1)]),p(`span`,null,[l[12]||=a(`模擬時間 `,-1),p(`b`,null,h(j.value.end.toFixed(1))+` 秒`,1)]),p(`span`,null,[l[13]||=a(`播放 `,-1),p(`b`,null,h(F.value.fps==null?`–`:F.value.fps+` fps`),1)]),F.value.heap==null?s(``,!0):(g(),m(`span`,ve,[l[14]||=a(`記憶體 `,-1),p(`b`,null,h(F.value.heap)+` MB`,1)]))]),p(`div`,ye,[p(`section`,be,[p(`div`,xe,[p(`button`,{id:`sim-2d`,class:i([`btn sm`,L.value?`line`:`gold`]),"aria-pressed":!L.value,onClick:l[0]||=e=>L.value=!1},`2D 俯視`,10,Se),p(`button`,{id:`sim-3d`,class:i([`btn sm`,L.value?`gold`:`line`]),"aria-pressed":L.value,onClick:l[1]||=e=>L.value=!0},`3D`,10,Ce)]),L.value?(g(),r(n(x),{key:0,tl:j.value,t:M.value},null,8,[`tl`,`t`])):(g(),m(`svg`,{key:1,id:`sim-svg`,viewBox:`0 0 ${G.x1-G.x0} ${G.y1-G.y0}`,role:`img`,"aria-label":`俯視圖:兩支手臂、棋盤和料疊`},[J.value?(g(),m(f,{key:0},[(g(!0),m(f,null,t(J.value.bases,(e,t)=>(g(),m(`g`,{key:`r`+t,class:`sim-reach`},[p(`circle`,{cx:K(e[0]),cy:q(e[1]),r:J.value.r[1]},null,8,Te),p(`circle`,{cx:K(e[0]),cy:q(e[1]),r:J.value.r[0]},null,8,Ee)]))),128)),(g(!0),m(f,null,t(X.value,e=>(g(),m(`rect`,{key:e.i,class:`sim-cell`,x:e.x,y:e.y,width:e.s,height:e.s},null,8,De))),128)),(g(!0),m(f,null,t(X.value,e=>(g(),m(`text`,{key:`n`+e.i,class:`sim-cellno`,x:e.x+6,y:e.y+16},h(e.i),9,Oe))),128)),(g(!0),m(f,null,t(nt.value,e=>(g(),m(`g`,{key:`p`+e.id,class:i([`sim-piece`,`k`+e.kind,{held:e.by}])},[p(`circle`,{cx:K(e.x),cy:q(e.y),r:`30`},null,8,ke),p(`text`,{x:K(e.x),y:q(e.y)+9},h(e.kind),9,Ae)],2))),128)),(g(!0),m(f,null,t(Y.value,e=>(g(),m(`g`,{key:e.name,class:i([`sim-arm`,{busy:e.busy}])},[p(`polyline`,{points:`${e.bx},${e.by} ${e.ex},${e.ey} ${e.x},${e.y}`},null,8,je),p(`circle`,{class:`base`,cx:e.bx,cy:e.by,r:`26`},null,8,Me),p(`text`,{class:`lbl`,x:e.bx,y:e.by+8},h(e.name),9,Ne),p(`circle`,{class:i([`tcp`,{vac:e.vac}]),cx:e.x,cy:e.y,r:`14`},null,10,Pe)],2))),128))],64)):s(``,!0)],8,we)),p(`div`,Fe,[(g(!0),m(f,null,t(Y.value,e=>(g(),m(`div`,{key:`z`+e.name,class:`sim-zrow`},[p(`b`,null,h(e.name),1),p(`div`,Ie,[p(`i`,{style:c({left:rt(e.z)+`%`}),class:i({vac:e.vac})},null,6)]),p(`span`,null,`Z `+h(e.z.toFixed(0))+` · 真空`+h(e.vac?`開`:`關`),1)]))),128))]),p(`div`,Le,[p(`button`,{class:`icon-btn`,"aria-label":N.value?`暫停`:`播放`,disabled:!j.value.end,onClick:l[2]||=e=>N.value?W():U()},[d(y,{name:N.value?`pause`:`play`,size:18},null,8,[`name`])],8,Re),o(p(`input`,{"onUpdate:modelValue":l[3]||=e=>M.value=e,type:`range`,min:`0`,max:j.value.end||1,step:`0.01`,"aria-label":`時間`,onInput:W},null,40,ze),[[v,M.value,void 0,{number:!0}]]),p(`span`,Be,h(M.value.toFixed(1))+` / `+h(j.value.end.toFixed(1))+` 秒`,1),o(p(`select`,{"onUpdate:modelValue":l[4]||=e=>P.value=e,"aria-label":`播放速度`},[...l[15]||=[p(`option`,{value:1},`1×`,-1),p(`option`,{value:2},`2×`,-1),p(`option`,{value:4},`4×`,-1)]],512),[[te,P.value,void 0,{number:!0}]])]),p(`div`,Ve,[p(`div`,He,[(g(),m(f,null,t(Z,e=>p(`span`,{key:e},h(e),1)),64))]),(g(),m(`svg`,{viewBox:`0 0 ${D} 78`,preserveAspectRatio:`none`},[(g(!0),m(f,null,t(it.value,(e,t)=>(g(),m(`rect`,{key:t,class:i([`band`,e.cls]),x:e.x,y:e.lane*26+5,width:e.w,height:`16`},null,10,We))),128)),p(`line`,{class:`head`,x1:Q(M.value),x2:Q(M.value),y1:`0`,y2:`78`,"vector-effect":`non-scaling-stroke`},null,8,Ge)],8,Ue))]),l[16]||=p(`p`,{class:`sim-legend`},[p(`i`,{class:`lg move`}),a(`手臂在動 `),p(`i`,{class:`lg wait-B`}),a(`程式在等 B `),p(`i`,{class:`lg wait-A`}),a(`程式在等 A`)],-1),p(`p`,Ke,h($.value.length?`現在:程式在`+$.value.join(`、`):`現在:沒有人在等`),1)]),p(`section`,qe,[l[18]||=p(`h4`,null,`訊息紀錄(最新在上面)`,-1),p(`ol`,Je,[(g(!0),m(f,null,t(at.value,(e,t)=>(g(),m(`li`,{key:t},h(e),1))),128))]),l[19]||=p(`h4`,null,`程式輸出`,-1),p(`pre`,Ye,h(k.value.join(`
`)),1),p(`details`,Xe,[l[17]||=p(`summary`,null,`程式(可以改了再執行)`,-1),o(p(`textarea`,{"onUpdate:modelValue":l[5]||=e=>T.value=e,class:`editor`,spellcheck:`false`,"aria-label":`模擬程式`},null,512),[[v,T.value]])])])])]))}};export{O as default,C as n,S as r,T as t};